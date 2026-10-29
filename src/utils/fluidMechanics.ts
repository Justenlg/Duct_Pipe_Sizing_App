/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AirProperties, WaterProperties } from '../types/hvac';

export const G_ACCELERATION = 9.80665; // m/s^2

/**
 * Standard Air Properties at specified temperature (°C) and 1 atm (101.325 kPa)
 */
export function getAirProperties(tempC: number = 20): AirProperties {
  const tKelvin = tempC + 273.15;
  const pAtm = 101325; // Pa
  const R_specific = 287.058; // J/(kg·K) for dry air

  // Ideal gas law for density
  const density = pAtm / (R_specific * tKelvin);

  // Sutherland's formula for dynamic viscosity of air
  // mu0 = 1.716e-5, T0 = 273.15, S = 110.4
  const mu0 = 1.716e-5;
  const T0 = 273.15;
  const S = 110.4;
  const dynamicViscosity = mu0 * Math.pow(tKelvin / T0, 1.5) * ((T0 + S) / (tKelvin + S));
  const kinematicViscosity = dynamicViscosity / density;

  return {
    temperatureC: tempC,
    pressureAtm: 1.0,
    density,
    dynamicViscosity,
    kinematicViscosity,
  };
}

/**
 * Water Properties formulation according to Tanaka et al. (0°C to 100°C)
 * Standard international reference for thermal & hydronic engineering
 */
export function getWaterProperties(tempC: number): WaterProperties {
  const t = Math.max(0, Math.min(100, tempC));

  // Tanaka et al. equation for density (kg/m^3)
  const a1 = -3.983035; // °C
  const a2 = 301.797; // °C
  const a3 = 522528.9; // °C^2
  const a4 = 69.34881; // °C
  const a5 = 999.974950; // kg/m^3

  const density = a5 * (1 - Math.pow(t + a1, 2) * (t + a2) / (a3 * (t + a4)));

  // Vogel-Fulcher-Tammann equation for dynamic viscosity (Pa·s)
  // mu = A * 10^(B / (T - C)) with T in Kelvin
  const tK = t + 273.15;
  const logMu = -3.7188 + 578.919 / (tK - 137.546);
  const dynamicViscosity = Math.pow(10, logMu) / 1000; // in Pa·s

  const kinematicViscosity = dynamicViscosity / density;

  return {
    temperatureC: t,
    density,
    dynamicViscosity,
    kinematicViscosity,
  };
}

/**
 * Colebrook-White / Swamee-Jain Friction Factor
 * For all pipe and duct fluid mechanics
 */
export function calculateFrictionFactor(reynolds: number, roughnessM: number, diameterM: number): number {
  if (reynolds <= 0) return 0.02;

  // Laminar Flow (Re <= 2300)
  if (reynolds < 2300) {
    return 64 / reynolds;
  }

  // Critical / Transition Zone (2300 <= Re <= 4000)
  if (reynolds <= 4000) {
    const f2300 = 64 / 2300; // ~0.0278
    // Swamee-Jain at Re=4000
    const relRough = roughnessM / (3.7 * diameterM);
    const f4000 = 0.25 / Math.pow(Math.log10(relRough + 5.74 / Math.pow(4000, 0.9)), 2);
    // Linear interpolation through critical zone
    const t = (reynolds - 2300) / (4000 - 2300);
    return f2300 + t * (f4000 - f2300);
  }

  // Turbulent Flow (Re > 4000) - Swamee-Jain approximation of Colebrook
  const relRough = roughnessM / (3.7 * diameterM);
  const term = relRough + 5.74 / Math.pow(reynolds, 0.9);
  const f = 0.25 / Math.pow(Math.log10(term), 2);
  return f;
}

/**
 * ASHRAE Equal Friction Duct Sizing
 * Computes exact required circular duct diameter (m) to achieve target friction rate (Pa/m) for given flow (m3/h)
 */
export function sizeDuctEqualFriction(
  airflowM3h: number,
  targetFrictionPaM: number,
  roughnessM: number = 0.00009, // 0.09mm default for galvanized steel
  tempC: number = 20
): { diameterM: number; velocityMs: number; actualFrictionPaM: number; reynolds: number; frictionFactor: number } {
  const air = getAirProperties(tempC);
  const flowM3s = airflowM3h / 3600;

  // Function to evaluate pressure drop per meter for a given diameter
  const evalDp = (d: number) => {
    const area = (Math.PI * d * d) / 4;
    const vel = flowM3s / area;
    const re = (vel * d) / air.kinematicViscosity;
    const f = calculateFrictionFactor(re, roughnessM, d);
    const dpPerM = f * (1 / d) * 0.5 * air.density * vel * vel;
    return { dpPerM, vel, re, f };
  };

  // Binary search bracket for diameter between 0.04m (40mm) and 3.0m (3000mm)
  let low = 0.04;
  let high = 3.0;
  let mid = 0.25;

  for (let i = 0; i < 40; i++) {
    mid = (low + high) / 2;
    const { dpPerM } = evalDp(mid);
    if (dpPerM > targetFrictionPaM) {
      // Too much friction -> duct is too narrow -> increase diameter
      low = mid;
    } else {
      // Friction is lower than target -> duct can be smaller
      high = mid;
    }
  }

  const result = evalDp(mid);
  return {
    diameterM: mid,
    velocityMs: result.vel,
    actualFrictionPaM: result.dpPerM,
    reynolds: result.re,
    frictionFactor: result.f,
  };
}

/**
 * ASHRAE Huebscher equation:
 * Calculates circular equivalent diameter De (m) for rectangular duct with sides a and b (m)
 * De = 1.30 * (a * b)^0.625 / (a + b)^0.25
 */
export function calculateEquivalentDiameter(widthM: number, heightM: number): number {
  if (widthM <= 0 || heightM <= 0) return 0;
  const num = Math.pow(widthM * heightM, 0.625);
  const den = Math.pow(widthM + heightM, 0.25);
  return 1.30 * (num / den);
}

/**
 * Given target equivalent diameter De and one rectangular dimension (e.g., restricted height H due to ceiling void),
 * solve for required width W (m).
 */
export function solveRectangularDimension(targetDeM: number, fixedDimensionM: number): number {
  if (targetDeM <= 0 || fixedDimensionM <= 0) return fixedDimensionM;

  let low = fixedDimensionM * 0.1;
  let high = fixedDimensionM * 15;
  let bestW = fixedDimensionM;

  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    const de = calculateEquivalentDiameter(fixedDimensionM, mid);
    if (de < targetDeM) {
      low = mid;
    } else {
      high = mid;
    }
    bestW = mid;
  }
  return bestW;
}

/**
 * Standard SMACNA Gauge & Sheet Metal Weight Estimation
 * Returns sheet gauge, sheet thickness in mm, surface area m2, and total weight kg
 */
export function calculateDuctSheetWeight(
  shape: 'round' | 'rectangular',
  dim1Mm: number, // diameter or width
  dim2Mm: number, // 0 for round, height for rect
  lengthM: number
): { gauge: number; thicknessMm: number; surfaceAreaM2: number; weightKg: number; insulationAreaM2: number } {
  const maxDim = shape === 'round' ? dim1Mm : Math.max(dim1Mm, dim2Mm);

  // SMACNA HVAC Duct Construction Standards
  let gauge = 26;
  let thicknessMm = 0.55;
  let weightPerM2 = 4.88; // kg/m^2 for galvanized steel

  if (maxDim <= 300) {
    gauge = 26;
    thicknessMm = 0.55;
    weightPerM2 = 4.88;
  } else if (maxDim <= 750) {
    gauge = 24;
    thicknessMm = 0.70;
    weightPerM2 = 6.10;
  } else if (maxDim <= 1350) {
    gauge = 22;
    thicknessMm = 0.85;
    weightPerM2 = 7.32;
  } else if (maxDim <= 2100) {
    gauge = 20;
    thicknessMm = 1.00;
    weightPerM2 = 8.54;
  } else {
    gauge = 18;
    thicknessMm = 1.31;
    weightPerM2 = 11.0;
  }

  let perimeterM = 0;
  if (shape === 'round') {
    perimeterM = Math.PI * (dim1Mm / 1000);
  } else {
    perimeterM = 2 * ((dim1Mm + dim2Mm) / 1000);
  }

  // Bare surface area
  const surfaceAreaM2 = perimeterM * lengthM;
  // 15% allowance for SMACNA seams, drive slips, standing S-cleats, and joint flanges
  const weightKg = surfaceAreaM2 * weightPerM2 * 1.15;
  // External thermal/acoustic insulation surface area with 10% overlap allowance
  const insulationAreaM2 = surfaceAreaM2 * 1.10;

  return {
    gauge,
    thicknessMm,
    surfaceAreaM2,
    weightKg,
    insulationAreaM2,
  };
}

/**
 * Darcy-Weisbach Hydronic Pipe Calculation
 * Given water flow rate, pipe geometry, roughness, and water temperature (0°C to 100°C)
 */
export function calculateDarcyWeisbachPipe(
  flowRateM3h: number,
  innerDiameterMm: number,
  lengthM: number,
  roughnessMm: number,
  waterTempC: number
): {
  velocityMs: number;
  velocityHeadM: number;
  reynolds: number;
  frictionFactor: number;
  headLossM: number;
  pressureDropPa: number;
  unitHeadLossMM: number; // m/m
  unitPressureDropPaM: number; // Pa/m
} {
  const water = getWaterProperties(waterTempC);
  const flowM3s = flowRateM3h / 3600;
  const dM = innerDiameterMm / 1000;
  const areaM2 = (Math.PI * dM * dM) / 4;

  const velocityMs = areaM2 > 0 ? flowM3s / areaM2 : 0;
  const velocityHeadM = (velocityMs * velocityMs) / (2 * G_ACCELERATION);

  const reynolds = water.kinematicViscosity > 0 ? (velocityMs * dM) / water.kinematicViscosity : 0;
  const roughnessM = roughnessMm / 1000;
  const frictionFactor = calculateFrictionFactor(reynolds, roughnessM, dM);

  // Darcy-Weisbach head loss: h_f = f * (L/D) * (v^2 / 2g)
  const unitHeadLossMM = dM > 0 ? frictionFactor * (1 / dM) * velocityHeadM : 0;
  const headLossM = unitHeadLossMM * lengthM;

  // Pressure drop: deltaP = rho * g * h_f
  const unitPressureDropPaM = unitHeadLossMM * water.density * G_ACCELERATION;
  const pressureDropPa = headLossM * water.density * G_ACCELERATION;

  return {
    velocityMs,
    velocityHeadM,
    reynolds,
    frictionFactor,
    headLossM,
    pressureDropPa,
    unitHeadLossMM,
    unitPressureDropPaM,
  };
}

/**
 * Unit conversion helpers
 */
export const Units = {
  // Airflow
  m3hToCfm: (m3h: number) => m3h * 0.588578,
  cfmToM3h: (cfm: number) => cfm / 0.588578,
  m3hToLs: (m3h: number) => m3h / 3.6,
  lsToM3h: (ls: number) => ls * 3.6,

  // Water flow
  m3hToGpm: (m3h: number) => m3h * 4.40287,
  gpmToM3h: (gpm: number) => gpm / 4.40287,

  // Length & dimensions
  mmToInch: (mm: number) => mm / 25.4,
  inchToMm: (inch: number) => inch * 25.4,
  mToFt: (m: number) => m * 3.28084,
  ftToM: (ft: number) => ft / 3.28084,

  // Pressure
  paToInWg: (pa: number) => pa * 0.00401865,
  inWgToPa: (inWg: number) => inWg / 0.00401865,
  paToKpa: (pa: number) => pa / 1000,
  kpaToBar: (kpa: number) => kpa / 100,
  paToPsi: (pa: number) => pa * 0.000145038,
  mHeadToFtHead: (m: number) => m * 3.28084,

  // Velocity
  msToFpm: (ms: number) => ms * 196.85,
  fpmToMs: (fpm: number) => fpm / 196.85,
  msToFps: (ms: number) => ms * 3.28084,

  // Friction gradient
  paMToInWg100ft: (paM: number) => paM * 0.122309,
  inWg100ftToPaM: (inWg: number) => inWg / 0.122309,

  // Temperature
  cToF: (c: number) => (c * 9) / 5 + 32,
  fToC: (f: number) => ((f - 32) * 5) / 9,

  // Mass
  kgToLb: (kg: number) => kg * 2.20462,
  lbToKg: (lb: number) => lb / 2.20462,
};
