/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DuctFittingType, DuctMaterialType, PipeFittingType, PipeMaterialType, InstallationType } from '../types/hvac';

export interface PipeDimensionEntry {
  nominalSize: string; // "DN15 (1/2\")"
  outerDiameterMm: number;
  innerDiameterMm: number;
  wallThicknessMm: number;
  weightPerMEmptyKg: number;
  defaultCostPerM: number;
}

export const PIPE_DIMENSIONS: Record<PipeMaterialType, PipeDimensionEntry[]> = {
  carbon_steel_sch40: [
    { nominalSize: 'DN15 (1/2")', outerDiameterMm: 21.3, innerDiameterMm: 15.8, wallThicknessMm: 2.77, weightPerMEmptyKg: 1.27, defaultCostPerM: 8.5 },
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 26.7, innerDiameterMm: 20.9, wallThicknessMm: 2.87, weightPerMEmptyKg: 1.69, defaultCostPerM: 10.5 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 33.4, innerDiameterMm: 26.6, wallThicknessMm: 3.38, weightPerMEmptyKg: 2.50, defaultCostPerM: 13.5 },
    { nominalSize: 'DN32 (1-1/4")', outerDiameterMm: 42.2, innerDiameterMm: 35.1, wallThicknessMm: 3.56, weightPerMEmptyKg: 3.39, defaultCostPerM: 17.0 },
    { nominalSize: 'DN40 (1-1/2")', outerDiameterMm: 48.3, innerDiameterMm: 40.9, wallThicknessMm: 3.68, weightPerMEmptyKg: 4.05, defaultCostPerM: 20.0 },
    { nominalSize: 'DN50 (2")', outerDiameterMm: 60.3, innerDiameterMm: 52.5, wallThicknessMm: 3.91, weightPerMEmptyKg: 5.44, defaultCostPerM: 26.0 },
    { nominalSize: 'DN65 (2-1/2")', outerDiameterMm: 73.0, innerDiameterMm: 62.7, wallThicknessMm: 5.16, weightPerMEmptyKg: 8.63, defaultCostPerM: 38.0 },
    { nominalSize: 'DN80 (3")', outerDiameterMm: 88.9, innerDiameterMm: 77.9, wallThicknessMm: 5.49, weightPerMEmptyKg: 11.29, defaultCostPerM: 48.0 },
    { nominalSize: 'DN100 (4")', outerDiameterMm: 114.3, innerDiameterMm: 102.3, wallThicknessMm: 6.02, weightPerMEmptyKg: 16.07, defaultCostPerM: 68.0 },
    { nominalSize: 'DN125 (5")', outerDiameterMm: 141.3, innerDiameterMm: 128.2, wallThicknessMm: 6.55, weightPerMEmptyKg: 21.77, defaultCostPerM: 92.0 },
    { nominalSize: 'DN150 (6")', outerDiameterMm: 168.3, innerDiameterMm: 154.1, wallThicknessMm: 7.11, weightPerMEmptyKg: 28.26, defaultCostPerM: 125.0 },
    { nominalSize: 'DN200 (8")', outerDiameterMm: 219.1, innerDiameterMm: 202.7, wallThicknessMm: 8.18, weightPerMEmptyKg: 42.55, defaultCostPerM: 185.0 },
    { nominalSize: 'DN250 (10")', outerDiameterMm: 273.0, innerDiameterMm: 254.5, wallThicknessMm: 9.27, weightPerMEmptyKg: 60.29, defaultCostPerM: 260.0 },
    { nominalSize: 'DN300 (12")', outerDiameterMm: 323.8, innerDiameterMm: 304.8, wallThicknessMm: 9.53, weightPerMEmptyKg: 73.84, defaultCostPerM: 340.0 },
  ],
  carbon_steel_sch80: [
    { nominalSize: 'DN15 (1/2")', outerDiameterMm: 21.3, innerDiameterMm: 13.9, wallThicknessMm: 3.73, weightPerMEmptyKg: 1.62, defaultCostPerM: 12.0 },
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 26.7, innerDiameterMm: 18.8, wallThicknessMm: 3.91, weightPerMEmptyKg: 2.20, defaultCostPerM: 15.0 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 33.4, innerDiameterMm: 24.3, wallThicknessMm: 4.55, weightPerMEmptyKg: 3.24, defaultCostPerM: 19.5 },
    { nominalSize: 'DN40 (1-1/2")', outerDiameterMm: 48.3, innerDiameterMm: 38.1, wallThicknessMm: 5.08, weightPerMEmptyKg: 5.41, defaultCostPerM: 29.0 },
    { nominalSize: 'DN50 (2")', outerDiameterMm: 60.3, innerDiameterMm: 49.3, wallThicknessMm: 5.54, weightPerMEmptyKg: 7.48, defaultCostPerM: 39.0 },
    { nominalSize: 'DN80 (3")', outerDiameterMm: 88.9, innerDiameterMm: 73.7, wallThicknessMm: 7.62, weightPerMEmptyKg: 15.27, defaultCostPerM: 72.0 },
    { nominalSize: 'DN100 (4")', outerDiameterMm: 114.3, innerDiameterMm: 97.2, wallThicknessMm: 8.56, weightPerMEmptyKg: 22.32, defaultCostPerM: 105.0 },
  ],
  copper_type_l: [
    { nominalSize: 'DN15 (1/2")', outerDiameterMm: 15.9, innerDiameterMm: 13.8, wallThicknessMm: 1.02, weightPerMEmptyKg: 0.43, defaultCostPerM: 14.0 },
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 22.2, innerDiameterMm: 19.9, wallThicknessMm: 1.14, weightPerMEmptyKg: 0.67, defaultCostPerM: 21.0 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 28.6, innerDiameterMm: 26.0, wallThicknessMm: 1.27, weightPerMEmptyKg: 0.97, defaultCostPerM: 31.0 },
    { nominalSize: 'DN32 (1-1/4")', outerDiameterMm: 34.9, innerDiameterMm: 32.1, wallThicknessMm: 1.40, weightPerMEmptyKg: 1.31, defaultCostPerM: 42.0 },
    { nominalSize: 'DN40 (1-1/2")', outerDiameterMm: 41.3, innerDiameterMm: 38.2, wallThicknessMm: 1.52, weightPerMEmptyKg: 1.70, defaultCostPerM: 54.0 },
    { nominalSize: 'DN50 (2")', outerDiameterMm: 54.0, innerDiameterMm: 50.4, wallThicknessMm: 1.78, weightPerMEmptyKg: 2.61, defaultCostPerM: 82.0 },
    { nominalSize: 'DN65 (2-1/2")', outerDiameterMm: 66.7, innerDiameterMm: 62.6, wallThicknessMm: 2.03, weightPerMEmptyKg: 3.68, defaultCostPerM: 118.0 },
    { nominalSize: 'DN80 (3")', outerDiameterMm: 79.4, innerDiameterMm: 74.8, wallThicknessMm: 2.29, weightPerMEmptyKg: 4.95, defaultCostPerM: 160.0 },
    { nominalSize: 'DN100 (4")', outerDiameterMm: 104.8, innerDiameterMm: 99.2, wallThicknessMm: 2.79, weightPerMEmptyKg: 7.97, defaultCostPerM: 250.0 },
  ],
  copper_type_k: [
    { nominalSize: 'DN15 (1/2")', outerDiameterMm: 15.9, innerDiameterMm: 13.4, wallThicknessMm: 1.24, weightPerMEmptyKg: 0.51, defaultCostPerM: 17.0 },
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 22.2, innerDiameterMm: 18.9, wallThicknessMm: 1.65, weightPerMEmptyKg: 0.95, defaultCostPerM: 27.0 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 28.6, innerDiameterMm: 25.3, wallThicknessMm: 1.65, weightPerMEmptyKg: 1.25, defaultCostPerM: 39.0 },
    { nominalSize: 'DN50 (2")', outerDiameterMm: 54.0, innerDiameterMm: 49.3, wallThicknessMm: 2.36, weightPerMEmptyKg: 3.41, defaultCostPerM: 105.0 },
  ],
  stainless_304: [
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 26.9, innerDiameterMm: 22.7, wallThicknessMm: 2.11, weightPerMEmptyKg: 1.31, defaultCostPerM: 24.0 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 33.7, innerDiameterMm: 28.2, wallThicknessMm: 2.77, weightPerMEmptyKg: 2.14, defaultCostPerM: 36.0 },
    { nominalSize: 'DN40 (1-1/2")', outerDiameterMm: 48.3, innerDiameterMm: 42.8, wallThicknessMm: 2.77, weightPerMEmptyKg: 3.16, defaultCostPerM: 52.0 },
    { nominalSize: 'DN50 (2")', outerDiameterMm: 60.3, innerDiameterMm: 54.8, wallThicknessMm: 2.77, weightPerMEmptyKg: 3.99, defaultCostPerM: 68.0 },
    { nominalSize: 'DN80 (3")', outerDiameterMm: 88.9, innerDiameterMm: 82.8, wallThicknessMm: 3.05, weightPerMEmptyKg: 6.56, defaultCostPerM: 110.0 },
    { nominalSize: 'DN100 (4")', outerDiameterMm: 114.3, innerDiameterMm: 108.2, wallThicknessMm: 3.05, weightPerMEmptyKg: 8.50, defaultCostPerM: 145.0 },
  ],
  pvc_sch40: [
    { nominalSize: 'DN15 (1/2")', outerDiameterMm: 21.3, innerDiameterMm: 15.8, wallThicknessMm: 2.77, weightPerMEmptyKg: 0.23, defaultCostPerM: 3.5 },
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 26.7, innerDiameterMm: 20.9, wallThicknessMm: 2.87, weightPerMEmptyKg: 0.31, defaultCostPerM: 4.5 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 33.4, innerDiameterMm: 26.6, wallThicknessMm: 3.38, weightPerMEmptyKg: 0.46, defaultCostPerM: 6.0 },
    { nominalSize: 'DN40 (1-1/2")', outerDiameterMm: 48.3, innerDiameterMm: 40.9, wallThicknessMm: 3.68, weightPerMEmptyKg: 0.74, defaultCostPerM: 9.0 },
    { nominalSize: 'DN50 (2")', outerDiameterMm: 60.3, innerDiameterMm: 52.5, wallThicknessMm: 3.91, weightPerMEmptyKg: 0.99, defaultCostPerM: 12.0 },
    { nominalSize: 'DN80 (3")', outerDiameterMm: 88.9, innerDiameterMm: 77.9, wallThicknessMm: 5.49, weightPerMEmptyKg: 2.05, defaultCostPerM: 22.0 },
    { nominalSize: 'DN100 (4")', outerDiameterMm: 114.3, innerDiameterMm: 102.3, wallThicknessMm: 6.02, weightPerMEmptyKg: 2.92, defaultCostPerM: 32.0 },
  ],
  ppr_pn20: [
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 20.0, innerDiameterMm: 13.2, wallThicknessMm: 3.4, weightPerMEmptyKg: 0.17, defaultCostPerM: 4.0 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 25.0, innerDiameterMm: 16.6, wallThicknessMm: 4.2, weightPerMEmptyKg: 0.27, defaultCostPerM: 5.5 },
    { nominalSize: 'DN32 (1-1/4")', outerDiameterMm: 32.0, innerDiameterMm: 21.2, wallThicknessMm: 5.4, weightPerMEmptyKg: 0.43, defaultCostPerM: 8.0 },
    { nominalSize: 'DN40 (1-1/2")', outerDiameterMm: 40.0, innerDiameterMm: 26.6, wallThicknessMm: 6.7, weightPerMEmptyKg: 0.67, defaultCostPerM: 11.5 },
    { nominalSize: 'DN50 (2")', outerDiameterMm: 50.0, innerDiameterMm: 33.4, wallThicknessMm: 8.3, weightPerMEmptyKg: 1.04, defaultCostPerM: 16.5 },
  ],
  pex: [
    { nominalSize: 'DN15 (1/2")', outerDiameterMm: 16.0, innerDiameterMm: 12.0, wallThicknessMm: 2.0, weightPerMEmptyKg: 0.09, defaultCostPerM: 3.0 },
    { nominalSize: 'DN20 (3/4")', outerDiameterMm: 20.0, innerDiameterMm: 15.0, wallThicknessMm: 2.5, weightPerMEmptyKg: 0.14, defaultCostPerM: 4.5 },
    { nominalSize: 'DN25 (1")', outerDiameterMm: 25.0, innerDiameterMm: 19.0, wallThicknessMm: 3.0, weightPerMEmptyKg: 0.22, defaultCostPerM: 6.5 },
  ],
};

export const PIPE_ROUGHNESS: Record<PipeMaterialType, { name: string; roughnessMm: number; maxTempC: number }> = {
  carbon_steel_sch40: { name: 'Carbon Steel (Sch 40, Commercial)', roughnessMm: 0.045, maxTempC: 100 },
  carbon_steel_sch80: { name: 'Carbon Steel (Sch 80, Heavy Duty)', roughnessMm: 0.045, maxTempC: 100 },
  copper_type_l: { name: 'Copper (Type L, Standard Plumbing)', roughnessMm: 0.0015, maxTempC: 100 },
  copper_type_k: { name: 'Copper (Type K, Heavy Wall)', roughnessMm: 0.0015, maxTempC: 100 },
  stainless_304: { name: 'Stainless Steel 304', roughnessMm: 0.015, maxTempC: 100 },
  pvc_sch40: { name: 'PVC (Sch 40 - Chilled Water Only <=60°C)', roughnessMm: 0.0015, maxTempC: 60 },
  ppr_pn20: { name: 'PPR-PN20 (Polypropylene Random)', roughnessMm: 0.007, maxTempC: 95 },
  pex: { name: 'PEX (Cross-linked Polyethylene)', roughnessMm: 0.007, maxTempC: 95 },
};

export const DUCT_ROUGHNESS: Record<DuctMaterialType, { name: string; roughnessMm: number }> = {
  galvanized_steel: { name: 'Galvanized Steel Sheet (Standard SMACNA)', roughnessMm: 0.09 },
  spiral_steel: { name: 'Spiral Wound Galvanized Steel', roughnessMm: 0.09 },
  aluminum: { name: 'Aluminum Smooth Sheet', roughnessMm: 0.05 },
  flexible_aluminum: { name: 'Flexible Duct (Corrugated / Spiral Wire)', roughnessMm: 1.5 },
  fiberglass_board: { name: 'Rigid Fiberglass Duct Board', roughnessMm: 0.90 },
};

export interface DuctFittingDefinition {
  type: DuctFittingType;
  name: string;
  category: 'elbow' | 'branch' | 'transition' | 'damper' | 'louvre' | 'filter' | 'silencer' | 'terminal' | 'coil' | 'flex';
  description: string;
  defaultCo: number; // ASHRAE local loss coefficient Co (dimensionless)
  defaultCost: number; // approximate unit cost
  hasDamperAngle?: boolean;
  hasFlexParameters?: boolean;
}

export const DUCT_FITTINGS_CATALOG: DuctFittingDefinition[] = [
  // 1. ELBOWS
  {
    type: 'elbow_90_smooth_r15',
    name: '90° Smooth Radius Elbow (r/D = 1.5)',
    category: 'elbow',
    description: 'ASHRAE standard long radius round bend with low aerodynamic disturbance.',
    defaultCo: 0.15,
    defaultCost: 28,
  },
  {
    type: 'elbow_90_smooth_r10',
    name: '90° Smooth Radius Elbow (r/D = 1.0)',
    category: 'elbow',
    description: 'Standard round elbow for tight ceiling plenums.',
    defaultCo: 0.22,
    defaultCost: 24,
  },
  {
    type: 'elbow_45_smooth',
    name: '45° Smooth Elbow',
    category: 'elbow',
    description: '45-degree offset elbow for round duct runs.',
    defaultCo: 0.12,
    defaultCost: 20,
  },
  {
    type: 'rect_elbow_90_vanes',
    name: 'Rectangular 90° Elbow w/ Turning Vanes',
    category: 'elbow',
    description: 'Mitered rectangular bend with SMACNA aerodynamic turning vanes.',
    defaultCo: 0.20,
    defaultCost: 45,
  },
  {
    type: 'rect_elbow_90_radius',
    name: 'Rectangular 90° Radius Bend (r/W = 1.5)',
    category: 'elbow',
    description: 'Full radius curved rectangular elbow without turning vanes.',
    defaultCo: 0.17,
    defaultCost: 52,
  },
  {
    type: 'rect_elbow_90_mitered',
    name: 'Rectangular 90° Mitered (NO Vanes)',
    category: 'elbow',
    description: 'Sharp 90-degree square corner without vanes. High eddy losses.',
    defaultCo: 1.20,
    defaultCost: 22,
  },
  {
    type: 'rect_elbow_45',
    name: 'Rectangular 45° Elbow',
    category: 'elbow',
    description: 'Gradual rectangular direction change.',
    defaultCo: 0.14,
    defaultCost: 35,
  },

  // 2. BRANCHES & JUNCTIONS
  {
    type: 'tee_90_branch',
    name: '90° Tee Junction (Branch Flow)',
    category: 'branch',
    description: 'Right-angle take-off branch from main duct header.',
    defaultCo: 0.90,
    defaultCost: 38,
  },
  {
    type: 'tee_90_straight',
    name: '90° Tee Junction (Through Run)',
    category: 'branch',
    description: 'Straight-through flow through the main body of a tee.',
    defaultCo: 0.10,
    defaultCost: 38,
  },
  {
    type: 'wye_45_branch',
    name: '45° Wye Branch (Diverging)',
    category: 'branch',
    description: 'Aerodynamic 45-degree diverging branch take-off.',
    defaultCo: 0.40,
    defaultCost: 55,
  },
  {
    type: 'wye_45_straight',
    name: '45° Wye (Straight Run)',
    category: 'branch',
    description: 'Straight passage through 45-degree wye connector.',
    defaultCo: 0.08,
    defaultCost: 55,
  },

  // 3. DAMPERS & AIR CONTROL
  {
    type: 'vcd_opposed_blade',
    name: 'VCD - Opposed Blade Volume Control Damper',
    category: 'damper',
    description: 'Manual / motorized opposed blade damper for air volume balancing.',
    defaultCo: 0.18,
    defaultCost: 85,
    hasDamperAngle: true,
  },
  {
    type: 'vcd_parallel_blade',
    name: 'VCD - Parallel Blade Volume Control Damper',
    category: 'damper',
    description: 'Parallel blade damper (used typically for two-position open/close).',
    defaultCo: 0.25,
    defaultCost: 75,
    hasDamperAngle: true,
  },
  {
    type: 'backdraft_damper',
    name: 'Backdraft / Non-Return Shutter Damper',
    category: 'damper',
    description: 'Gravity or spring-assisted backdraft shutter preventing reverse airflow.',
    defaultCo: 0.65,
    defaultCost: 65,
  },
  {
    type: 'cav_constant_air_regulator',
    name: 'Constant Air Volume (CAV) Regulator',
    category: 'damper',
    description: 'Self-balancing mechanical constant volume control cartridge.',
    defaultCo: 1.10,
    defaultCost: 95,
  },
  {
    type: 'vav_terminal_box',
    name: 'Variable Air Volume (VAV) Terminal Box',
    category: 'damper',
    description: 'Modulating VAV damper assembly with cross-flow sensor ring.',
    defaultCo: 1.50,
    defaultCost: 260,
  },
  {
    type: 'fire_damper_curtain_a',
    name: 'Fire Damper - Curtain Type A (Blades in Airstream)',
    category: 'damper',
    description: 'UL 555 classified curtain fire damper with folded blades inside airflow passage.',
    defaultCo: 0.45,
    defaultCost: 95,
  },
  {
    type: 'fire_damper_curtain_b',
    name: 'Fire Damper - Curtain Type B (Blades Out of Airstream)',
    category: 'damper',
    description: 'UL 555 low-pressure drop curtain damper; blades are housed outside duct lumen.',
    defaultCo: 0.12,
    defaultCost: 120,
  },
  {
    type: 'fire_damper_multiblade',
    name: 'Fire / Smoke Damper - Aerofoil Dynamic Multi-blade',
    category: 'damper',
    description: 'Aerodynamic dynamic rated motorized fire & smoke damper with low drag.',
    defaultCo: 0.28,
    defaultCost: 180,
  },
  {
    type: 'fire_damper_round',
    name: 'Round Dynamic Fire Damper',
    category: 'damper',
    description: 'Circular dynamic fire damper with spring-loaded steel blade.',
    defaultCo: 0.15,
    defaultCost: 88,
  },

  // 4. WEATHER LOUVRES
  {
    type: 'weather_louvre_intake',
    name: 'Fresh Air Intake Weather Louvre (w/ Bird Mesh)',
    category: 'louvre',
    description: 'External wall rain-defense intake louvre with 50% free area and bird screen.',
    defaultCo: 2.40,
    defaultCost: 140,
  },
  {
    type: 'weather_louvre_exhaust',
    name: 'Exhaust Discharge Weather Louvre (w/ Insect Screen)',
    category: 'louvre',
    description: 'Heavy duty architectural extruded aluminum exhaust weather louvre.',
    defaultCo: 2.80,
    defaultCost: 130,
  },
  {
    type: 'sand_trap_louvre',
    name: 'Sand Trap Louvre (Self-Emptying)',
    category: 'louvre',
    description: 'Inertial sand-separation louvre for arid, dusty or industrial plant environments.',
    defaultCo: 4.50,
    defaultCost: 280,
  },

  // 5. AIR FILTERS
  {
    type: 'filter_pre_g4',
    name: 'Pre-Filter Panel (G4 / MERV 8)',
    category: 'filter',
    description: 'Pleated synthetic panel pre-filter for coarse dust and lint protection.',
    defaultCo: 2.20,
    defaultCost: 35,
  },
  {
    type: 'filter_bag_f7',
    name: 'Secondary Bag / Pocket Filter (F7 / MERV 13)',
    category: 'filter',
    description: 'Deep-pocket fine dust filter for ASHRAE 62.1 indoor comfort air quality.',
    defaultCo: 4.40,
    defaultCost: 80,
  },
  {
    type: 'filter_hepa_h14',
    name: 'Absolute HEPA Filter Cell (H14 - 99.995%)',
    category: 'filter',
    description: 'High efficiency particulate air filter for cleanrooms and hospital surgical suites.',
    defaultCo: 8.50,
    defaultCost: 310,
  },

  // 6. SILENCERS & SOUND ATTENUATORS
  {
    type: 'silencer_baffle_900',
    name: 'Rectangular Baffle Silencer (L = 900mm)',
    category: 'silencer',
    description: 'Acoustic splitter silencer with perforated steel and glass-fiber acoustic infill.',
    defaultCo: 0.95,
    defaultCost: 190,
  },
  {
    type: 'silencer_high_perf_1500',
    name: 'High-Performance Silencer (L = 1500mm)',
    category: 'silencer',
    description: 'Extended acoustic attenuator for high noise fans and quiet hospital spaces.',
    defaultCo: 1.60,
    defaultCost: 320,
  },
  {
    type: 'silencer_circular_pod',
    name: 'Circular Pod Silencer (w/ Core Acoustic Bullet)',
    category: 'silencer',
    description: 'In-line round duct sound attenuator with central aerodynamic acoustic core pod.',
    defaultCo: 0.85,
    defaultCost: 160,
  },

  // 7. DIFFUSERS & AIR TERMINALS
  {
    type: 'diffuser_4way_ceiling',
    name: '4-Way Square Ceiling Supply Diffuser',
    category: 'terminal',
    description: 'Standard 600x600mm ceiling lay-in 4-way pattern comfort air diffuser.',
    defaultCo: 1.90,
    defaultCost: 48,
  },
  {
    type: 'diffuser_swirl',
    name: 'Swirl Ceiling Diffuser (High Induction)',
    category: 'terminal',
    description: 'Radial vane swirl diffuser with rapid thermal mixing and low room draft.',
    defaultCo: 2.40,
    defaultCost: 65,
  },
  {
    type: 'diffuser_linear_slot',
    name: 'Linear Slot Diffuser (2 to 4 Slots)',
    category: 'terminal',
    description: 'Architectural perimeter linear slot diffuser with directional air deflectors.',
    defaultCo: 2.60,
    defaultCost: 85,
  },
  {
    type: 'diffuser_jet_nozzle',
    name: 'High-Throw Jet Nozzle Diffuser',
    category: 'terminal',
    description: 'Long-throw eyeball jet nozzle for airport concourses, halls, and atriums.',
    defaultCo: 1.80,
    defaultCost: 115,
  },
  {
    type: 'grille_return_perforated',
    name: 'Perforated Ceiling Return / Exhaust Grille',
    category: 'terminal',
    description: 'Perforated plate return air face with 50% free acoustic area.',
    defaultCo: 1.35,
    defaultCost: 38,
  },
  {
    type: 'grille_return_eggcrate',
    name: 'Eggcrate Return / Exhaust Grille (90% Free Area)',
    category: 'terminal',
    description: 'Low resistance 13x13mm aluminum core eggcrate return grille.',
    defaultCo: 0.85,
    defaultCost: 32,
  },

  // 8. DUCT COILS & IN-DUCT HEATERS
  {
    type: 'coil_cooling_chilled_water',
    name: 'Chilled Water In-Duct Cooling Coil (4-Row)',
    category: 'coil',
    description: 'Finned tube cooling coil wet surface aerodynamic pressure loss.',
    defaultCo: 3.80,
    defaultCost: 450,
  },
  {
    type: 'coil_heating_hot_water',
    name: 'Hot Water In-Duct Reheat Coil (2-Row)',
    category: 'coil',
    description: 'Hydronic reheat coil for terminal VAV boxes and zone reheating.',
    defaultCo: 1.80,
    defaultCost: 280,
  },
  {
    type: 'heater_electric_duct',
    name: 'Electric In-Duct Duct Heater (Finned Element)',
    category: 'coil',
    description: 'Electric resistance staging duct heater with built-in thermal cutouts.',
    defaultCo: 1.10,
    defaultCost: 220,
  },

  // 9. FLEXIBLE DUCTS
  {
    type: 'flex_duct_run',
    name: 'Flexible Air Duct Run (Insulated)',
    category: 'flex',
    description: 'Flexible acoustic/thermal duct run to ceiling diffuser. Includes compression sag factor.',
    defaultCo: 0.90,
    defaultCost: 18,
    hasFlexParameters: true,
  },
  {
    type: 'flex_bend_90',
    name: 'Flexible Duct 90° Bend',
    category: 'flex',
    description: '90-degree bend formed in flexible ducting at diffuser connection.',
    defaultCo: 0.75,
    defaultCost: 10,
  },

  // 10. TRANSITIONS & LEGACY
  {
    type: 'transition_expansion',
    name: 'Gradual Expansion / Diffuser Transition',
    category: 'transition',
    description: 'Gradual expansion angle <= 15 degrees.',
    defaultCo: 0.15,
    defaultCost: 32,
  },
  {
    type: 'transition_contraction',
    name: 'Gradual Contraction / Reducer',
    category: 'transition',
    description: 'Gradual tapered reducer angle <= 30 degrees.',
    defaultCo: 0.05,
    defaultCost: 30,
  },
  {
    type: 'grille_diffuser',
    name: 'Generic Air Terminal Grille',
    category: 'terminal',
    description: 'Standard terminal grille loss.',
    defaultCo: 1.50,
    defaultCost: 45,
  },
  {
    type: 'sound_attenuator',
    name: 'Generic Sound Attenuator Splitter',
    category: 'silencer',
    description: 'Standard acoustic baffle silencer.',
    defaultCo: 0.85,
    defaultCost: 220,
  },
];

export interface PipeFittingDefinition {
  type: PipeFittingType;
  name: string;
  category: 'valve' | 'fitting' | 'specialty';
  description: string;
  defaultK: number; // Minor loss coefficient K
  defaultCost: number; // Base unit cost
}

export const PIPE_FITTINGS_CATALOG: PipeFittingDefinition[] = [
  {
    type: 'gate_valve_open',
    name: 'Gate Valve (Fully Open)',
    category: 'valve',
    description: 'Full-bore isolation valve, zero restriction when fully open.',
    defaultK: 0.17,
    defaultCost: 42,
  },
  {
    type: 'gate_valve_half',
    name: 'Gate Valve (50% Throttled)',
    category: 'valve',
    description: 'Partially closed gate valve creating high turbulence and pressure drop.',
    defaultK: 4.50,
    defaultCost: 42,
  },
  {
    type: 'globe_valve_open',
    name: 'Globe Valve (Straight Pattern, Fully Open)',
    category: 'valve',
    description: 'Throttling and regulating valve with internal S-pattern flow path.',
    defaultK: 6.00,
    defaultCost: 68,
  },
  {
    type: 'ball_valve_full',
    name: 'Ball Valve (Full Port / Full Bore)',
    category: 'valve',
    description: 'Quarter-turn ball valve with internal port equal to pipe ID.',
    defaultK: 0.05,
    defaultCost: 35,
  },
  {
    type: 'ball_valve_reduced',
    name: 'Ball Valve (Standard / Reduced Port)',
    category: 'valve',
    description: 'Quarter-turn ball valve with one size smaller internal orifice.',
    defaultK: 0.15,
    defaultCost: 26,
  },
  {
    type: 'butterfly_valve',
    name: 'Butterfly Valve (Lug / Wafer Type)',
    category: 'valve',
    description: 'Resilient seated butterfly valve with disk in flow path.',
    defaultK: 0.60,
    defaultCost: 85,
  },
  {
    type: 'swing_check_valve',
    name: 'Swing Check Valve',
    category: 'valve',
    description: 'Non-return valve with pivoting flapper.',
    defaultK: 2.00,
    defaultCost: 55,
  },
  {
    type: 'lift_check_valve',
    name: 'Lift Check Valve / Silent Check',
    category: 'valve',
    description: 'Spring-assisted vertical lift plug check valve.',
    defaultK: 6.00,
    defaultCost: 75,
  },
  {
    type: 'balancing_valve',
    name: 'Calibrated Manual Balancing Valve (Circuit Setter)',
    category: 'valve',
    description: 'Variable orifice balancing valve with pressure test PT ports.',
    defaultK: 4.00,
    defaultCost: 110,
  },
  {
    type: 'y_strainer_clean',
    name: 'Y-Strainer (Clean 20-Mesh Basket)',
    category: 'specialty',
    description: 'Protective debris strainer upstream of pumps, coils, and chillers.',
    defaultK: 1.50,
    defaultCost: 65,
  },
  {
    type: 'y_strainer_fouled',
    name: 'Y-Strainer (50% Clogged / Dirty)',
    category: 'specialty',
    description: 'Design condition accounting for particulate accumulation during operation.',
    defaultK: 4.20,
    defaultCost: 65,
  },
  {
    type: 'elbow_90_standard',
    name: '90° Standard Elbow (Short Radius)',
    category: 'fitting',
    description: 'Standard forged steel / copper 90-degree elbow.',
    defaultK: 0.75,
    defaultCost: 12,
  },
  {
    type: 'elbow_90_long_radius',
    name: '90° Long Radius Elbow (r/D = 1.5)',
    category: 'fitting',
    description: 'Long radius bend providing lower resistance and acoustic quietness.',
    defaultK: 0.45,
    defaultCost: 18,
  },
  {
    type: 'elbow_45',
    name: '45° Standard Elbow',
    category: 'fitting',
    description: 'Standard 45-degree directional fitting.',
    defaultK: 0.35,
    defaultCost: 14,
  },
  {
    type: 'tee_straight',
    name: 'Tee Fitting (Through Run)',
    category: 'fitting',
    description: 'Flow passing straight through the main barrel of the tee.',
    defaultK: 0.30,
    defaultCost: 22,
  },
  {
    type: 'tee_branch',
    name: 'Tee Fitting (Branch Flow 90°)',
    category: 'fitting',
    description: 'Flow diverting out of or into the 90-degree tee branch.',
    defaultK: 1.50,
    defaultCost: 22,
  },
  {
    type: 'reducer_gradual',
    name: 'Concentric Reducer (Gradual Taper)',
    category: 'fitting',
    description: 'Gradual cone reducer for pipe transitions.',
    defaultK: 0.15,
    defaultCost: 20,
  },
  {
    type: 'reducer_sudden',
    name: 'Sudden Contraction / Bushing',
    category: 'fitting',
    description: 'Abrupt step diameter change.',
    defaultK: 0.50,
    defaultCost: 15,
  },
  {
    type: 'custom_user_fitting',
    name: 'Custom Hydronic Component / Accessory',
    category: 'specialty',
    description: 'User-defined fitting with custom K-factor or direct loss in Pa / kPa (e.g. coil, heat exchanger, meter).',
    defaultK: 1.00,
    defaultCost: 45,
  },
];

/**
 * Recommended design velocity guidelines (ASHRAE / CIBSE Standards)
 */
export const DESIGN_VELOCITY_GUIDELINES: Record<
  InstallationType,
  {
    ductMainMaxMs: number;
    ductBranchMaxMs: number;
    ductDescription: string;
    pipeMainMaxMs: number;
    pipeBranchMaxMs: number;
    pipeDescription: string;
    maxNoiseNC: string;
  }
> = {
  residential: {
    ductMainMaxMs: 4.5, // ~900 FPM
    ductBranchMaxMs: 3.5, // ~700 FPM
    ductDescription: 'Quiet operation strictly required; prevents diffuser air rush & duct rumble.',
    pipeMainMaxMs: 1.2, // ~4 fps
    pipeBranchMaxMs: 0.9, // ~3 fps
    pipeDescription: 'Avoids water velocity noise and pipe vibration through residential studs.',
    maxNoiseNC: 'NC 25 - 30',
  },
  commercial: {
    ductMainMaxMs: 7.5, // ~1500 FPM
    ductBranchMaxMs: 5.5, // ~1100 FPM
    ductDescription: 'ASHRAE comfort air standard for offices, retail, schools, and healthcare.',
    pipeMainMaxMs: 2.1, // ~7 fps
    pipeBranchMaxMs: 1.5, // ~5 fps
    pipeDescription: 'Balances pumping energy efficiency against pipe erosion and acoustics.',
    maxNoiseNC: 'NC 35 - 40',
  },
  industrial: {
    ductMainMaxMs: 12.0, // ~2400 FPM
    ductBranchMaxMs: 9.0, // ~1800 FPM
    ductDescription: 'High-velocity distribution for factories, plants, and large warehouses.',
    pipeMainMaxMs: 3.0, // ~10 fps
    pipeBranchMaxMs: 2.4, // ~8 fps
    pipeDescription: 'Higher velocity permissible; pipe erosion and pump head must be monitored.',
    maxNoiseNC: 'NC 45 - 55',
  },
};
