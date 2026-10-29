/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DuctSection, PipeSection, SystemMedium, UnitSystem, ProjectSettings } from '../types/hvac';

export interface DiagramExportOptions {
  showVelocity?: boolean;
  showPressureLossPerM?: boolean;
  showDimensions?: boolean;
  showFlowRate?: boolean;
  showFittings?: boolean;
}

/**
 * Generates an AutoCAD ASCII DXF (Drawing Exchange Format) file string
 * Compatible with AutoCAD, Revit, SolidWorks, LibreCAD, FreeCAD, and all major CAD viewers.
 */
export function generateNetworkDxf(
  sections: (DuctSection | PipeSection)[],
  medium: SystemMedium,
  unitSystem: UnitSystem,
  settings: ProjectSettings,
  options: DiagramExportOptions = {}
): string {
  const isAir = medium === 'air';
  const showVelocity = options.showVelocity !== false;
  const showLossPerM = options.showPressureLossPerM !== false;
  const showDims = options.showDimensions !== false;
  const showFlow = options.showFlowRate !== false;
  const showFittings = options.showFittings !== false;

  let dxf = '';

  // 1. DXF HEADER SECTION
  dxf += '0\nSECTION\n2\nHEADER\n';
  dxf += '9\n$ACADVER\n1\nAC1015\n'; // AutoCAD 2000 DXF format (maximum compatibility)
  dxf += '9\n$INSUNITS\n70\n4\n'; // Millimeters
  dxf += '9\n$MEASUREMENT\n70\n1\n'; // Metric
  dxf += '0\nENDSEC\n';

  // 2. DXF TABLES & LAYERS SECTION
  dxf += '0\nSECTION\n2\nTABLES\n';
  dxf += '0\nTABLE\n2\nLAYER\n70\n6\n';

  // Layer: NODES (Red)
  dxf += '0\nLAYER\n2\nNODES\n70\n0\n62\n1\n6\nCONTINUOUS\n';
  // Layer: CONDUITS (Cyan for air, Blue for water)
  dxf += `0\nLAYER\n2\nCONDUITS\n70\n0\n62\n${isAir ? '4' : '5'}\n6\nCONTINUOUS\n`;
  // Layer: FLOW_ARROWS (Yellow)
  dxf += '0\nLAYER\n2\nFLOW_ARROWS\n70\n0\n62\n2\n6\nCONTINUOUS\n';
  // Layer: CALLOUTS (White/Black)
  dxf += '0\nLAYER\n2\nCALLOUTS\n70\n0\n62\n7\n6\nCONTINUOUS\n';
  // Layer: FITTINGS (Magenta)
  dxf += '0\nLAYER\n2\nFITTINGS\n70\n0\n62\n6\n6\nCONTINUOUS\n';
  // Layer: TITLE_BLOCK (Green)
  dxf += '0\nLAYER\n2\nTITLE_BLOCK\n70\n0\n62\n3\n6\nCONTINUOUS\n';

  dxf += '0\nENDTAB\n';
  dxf += '0\nENDSEC\n';

  // 3. DXF BLOCKS SECTION
  dxf += '0\nSECTION\n2\nBLOCKS\n0\nENDSEC\n';

  // 4. DXF ENTITIES SECTION
  dxf += '0\nSECTION\n2\nENTITIES\n';

  // Helpers to append DXF primitives
  const addLine = (x1: number, y1: number, x2: number, y2: number, layer: string) => {
    dxf += `0\nLINE\n8\n${layer}\n10\n${x1.toFixed(3)}\n20\n${y1.toFixed(3)}\n30\n0.0\n11\n${x2.toFixed(3)}\n21\n${y2.toFixed(3)}\n31\n0.0\n`;
  };

  const addCircle = (cx: number, cy: number, r: number, layer: string) => {
    dxf += `0\nCIRCLE\n8\n${layer}\n10\n${cx.toFixed(3)}\n20\n${cy.toFixed(3)}\n30\n0.0\n40\n${r.toFixed(3)}\n`;
  };

  const addText = (
    text: string,
    x: number,
    y: number,
    height: number,
    layer: string,
    alignCenter = false
  ) => {
    dxf += `0\nTEXT\n8\n${layer}\n10\n${x.toFixed(3)}\n20\n${y.toFixed(3)}\n30\n0.0\n40\n${height.toFixed(3)}\n1\n${text}\n`;
    if (alignCenter) {
      dxf += `72\n1\n11\n${x.toFixed(3)}\n21\n${y.toFixed(3)}\n31\n0.0\n`;
    }
  };

  // Layout parameters for CAD drawing (in mm)
  const startX = 100;
  const startY = 800;
  const sectionSpacingX = 260; // Horizontal step per section
  const nodeRadius = 14;

  // Title Block & Border
  const totalLength = Math.max(sections.length * sectionSpacingX + 250, 1200);
  const borderMargin = 40;
  const bX1 = borderMargin;
  const bY1 = 200;
  const bX2 = totalLength + borderMargin;
  const bY2 = 1100;

  // Border frame
  addLine(bX1, bY1, bX2, bY1, 'TITLE_BLOCK');
  addLine(bX2, bY1, bX2, bY2, 'TITLE_BLOCK');
  addLine(bX2, bY2, bX1, bY2, 'TITLE_BLOCK');
  addLine(bX1, bY2, bX1, bY1, 'TITLE_BLOCK');

  // Title Block Info
  addText(`PROJECT: ${settings.projectName.toUpperCase()}`, bX1 + 20, bY2 - 40, 9, 'TITLE_BLOCK');
  addText(
    `SYSTEM: ${isAir ? 'HVAC AIR DUCTWORK NETWORK SCHEMATIC' : 'HYDRONIC PIPING LOOP SCHEMATIC'}`,
    bX1 + 20,
    bY2 - 60,
    11,
    'TITLE_BLOCK'
  );
  addText(
    `DESIGN STANDARD: ${isAir ? 'ASHRAE EQUAL FRICTION METHOD' : 'DARCY-WEISBACH FORMULATION (0-100 deg C)'}`,
    bX1 + 20,
    bY2 - 80,
    7,
    'TITLE_BLOCK'
  );
  addText(
    `DESIGNER: ${settings.designerName}  |  DATE: ${new Date().toISOString().slice(0, 10)}  |  UNITS: ${unitSystem}`,
    bX1 + 20,
    bY2 - 100,
    6,
    'TITLE_BLOCK'
  );
  addText(
    `SCALE: NTS  |  NOTE: AIR LOSS IN Pa/m, WATER LOSS IN kPa/m, FLUID VELOCITY IN m/s`,
    bX1 + 20,
    bY2 - 118,
    6,
    'TITLE_BLOCK'
  );

  // Draw Source Node (Node 0)
  addCircle(startX, startY, nodeRadius, 'NODES');
  addText('N0', startX, startY - 4, 8, 'NODES', true);
  addText(isAir ? 'AHU / SUPPLY' : 'CHILLER / PLANT', startX, startY + 22, 6, 'CALLOUTS', true);
  addText('0.0 Pa', startX, startY - 26, 6, 'CALLOUTS', true);

  let currentX = startX;
  const currentY = startY;

  sections.forEach((sec, idx) => {
    const nextX = currentX + sectionSpacingX;
    const midX = (currentX + nextX) / 2;
    const nodeNum = idx + 1;

    // Draw conduit centerline
    addLine(currentX + nodeRadius, currentY, nextX - nodeRadius, currentY, 'CONDUITS');

    // Flow directional arrow at midpoint
    const arrowSize = 10;
    addLine(midX - arrowSize, currentY + 4, midX + 2, currentY, 'FLOW_ARROWS');
    addLine(midX - arrowSize, currentY - 4, midX + 2, currentY, 'FLOW_ARROWS');

    // Section callout box
    const boxW = 160;
    const boxH = 95;
    const boxX = midX - boxW / 2;
    const boxY = currentY + 30;

    // Callout box boundary
    addLine(boxX, boxY, boxX + boxW, boxY, 'CALLOUTS');
    addLine(boxX + boxW, boxY, boxX + boxW, boxY + boxH, 'CALLOUTS');
    addLine(boxX + boxW, boxY + boxH, boxX, boxY + boxH, 'CALLOUTS');
    addLine(boxX, boxY + boxH, boxX, boxY, 'CALLOUTS');

    // Leader line from box to conduit
    addLine(midX, boxY, midX, currentY + 8, 'CALLOUTS');

    // Text labels inside callout box
    const ductSec = sec as DuctSection;
    const pipeSec = sec as PipeSection;

    const secLabel = isAir ? `Duct #${nodeNum}` : `Pipe #${nodeNum}`;
    const sizeStr = isAir
      ? ductSec.shape === 'round'
        ? `Dia: %%C${ductSec.diameterMm}mm`
        : `Size: ${ductSec.widthMm}x${ductSec.heightMm}mm`
      : `Size: ${pipeSec.nominalSize}`;

    const velStr = `Velocity V = ${sec.velocityMs.toFixed(2)} m/s`;

    // Pressure loss per meter: Pa/m for air, kPa/m for water
    let lossStr = '';
    if (isAir) {
      lossStr = `Loss/m = ${ductSec.unitFrictionRatePaM.toFixed(2)} Pa/m`;
    } else {
      const kpaPerM = pipeSec.unitPressureDropPaM / 1000;
      lossStr = `Loss/m = ${kpaPerM.toFixed(3)} kPa/m`;
    }

    const flowStr = isAir
      ? `Q = ${ductSec.airflowM3h.toLocaleString()} m3/h`
      : `Q = ${pipeSec.flowRateM3h.toFixed(1)} m3/h`;

    const lenStr = `L = ${sec.lengthM}m`;

    let textY = boxY + boxH - 14;
    addText(secLabel, boxX + 8, textY, 7, 'CALLOUTS');

    if (showDims) {
      textY -= 14;
      addText(sizeStr, boxX + 8, textY, 6, 'CALLOUTS');
    }

    if (showVelocity) {
      textY -= 14;
      addText(velStr, boxX + 8, textY, 6, 'CALLOUTS');
    }

    if (showLossPerM) {
      textY -= 14;
      addText(lossStr, boxX + 8, textY, 6, 'CALLOUTS');
    }

    if (showFlow) {
      textY -= 14;
      addText(`${flowStr} | ${lenStr}`, boxX + 8, textY, 5.5, 'CALLOUTS');
    }

    // Attached fittings below conduit
    if (showFittings && sec.fittings && sec.fittings.length > 0) {
      const fitSummary = sec.fittings
        .slice(0, 2)
        .map((f) => `${f.quantity}x ${f.name.slice(0, 14)}`)
        .join(', ');
      addText(fitSummary, midX, currentY - 20, 5, 'FITTINGS', true);
    }

    // Draw Next Node
    addCircle(nextX, currentY, nodeRadius, 'NODES');
    addText(`N${nodeNum}`, nextX, currentY - 4, 8, 'NODES', true);

    // Cumulative loss at node
    const cumLossStr = isAir
      ? `${(ductSec.cumulativePressureDropPa || 0).toFixed(1)} Pa`
      : `${((pipeSec.cumulativeHeadLossM || 0) * 9.80665).toFixed(1)} kPa`;
    addText(cumLossStr, nextX, currentY - 26, 6, 'CALLOUTS', true);

    currentX = nextX;
  });

  // Schedule Summary Table at bottom
  const tableY = startY - 220;
  const colWidths = [60, 60, 100, 140, 90, 110, 120, 100];
  const tableHeaders = ['SECTION', 'FROM-TO', 'SIZE', 'FLOW RATE', 'VELOCITY', 'UNIT LOSS', 'SECTION LOSS', 'CUMULATIVE'];

  let curTblX = bX1 + 20;
  // Header row
  tableHeaders.forEach((h, i) => {
    addText(h, curTblX + 4, tableY + 8, 5.5, 'TITLE_BLOCK');
    curTblX += colWidths[i];
  });
  addLine(bX1 + 20, tableY + 4, curTblX, tableY + 4, 'TITLE_BLOCK');

  // Rows
  sections.forEach((sec, idx) => {
    const rowY = tableY - 14 * (idx + 1);
    const ductSec = sec as DuctSection;
    const pipeSec = sec as PipeSection;
    const fromTo = `N${idx} -> N${idx + 1}`;

    const size = isAir
      ? ductSec.shape === 'round'
        ? `Dia ${ductSec.diameterMm}mm`
        : `${ductSec.widthMm}x${ductSec.heightMm}mm`
      : pipeSec.nominalSize;

    const flow = isAir
      ? `${ductSec.airflowM3h} m3/h`
      : `${pipeSec.flowRateM3h.toFixed(1)} m3/h`;

    const vel = `${sec.velocityMs.toFixed(2)} m/s`;

    const unitLoss = isAir
      ? `${ductSec.unitFrictionRatePaM.toFixed(2)} Pa/m`
      : `${(pipeSec.unitPressureDropPaM / 1000).toFixed(3)} kPa/m`;

    const secLoss = isAir
      ? `${ductSec.totalPressureDropPa.toFixed(1)} Pa`
      : `${(pipeSec.totalPressureDropPa / 1000).toFixed(2)} kPa`;

    const cumLoss = isAir
      ? `${ductSec.cumulativePressureDropPa.toFixed(1)} Pa`
      : `${(pipeSec.cumulativeHeadLossM * 9.80665).toFixed(2)} kPa`;

    const rowData = [
      isAir ? `Duct #${idx + 1}` : `Pipe #${idx + 1}`,
      fromTo,
      size,
      flow,
      vel,
      unitLoss,
      secLoss,
      cumLoss,
    ];

    let rowX = bX1 + 20;
    rowData.forEach((val, i) => {
      addText(val, rowX + 4, rowY + 2, 5, 'CALLOUTS');
      rowX += colWidths[i];
    });
  });

  // 5. DXF TERMINATION
  dxf += '0\nENDSEC\n0\nEOF\n';
  return dxf;
}

/**
 * Downloads a DXF file to the client browser
 */
export function downloadNetworkDxf(
  sections: (DuctSection | PipeSection)[],
  medium: SystemMedium,
  unitSystem: UnitSystem,
  settings: ProjectSettings,
  options: DiagramExportOptions = {}
): void {
  const dxfContent = generateNetworkDxf(sections, medium, unitSystem, settings, options);
  const blob = new Blob([dxfContent], { type: 'application/dxf;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const fileName = `EndyFlowCalc_${medium === 'air' ? 'Duct' : 'Hydronic'}_Network_Diagram.dxf`;
  link.setAttribute('download', fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Generates and downloads a high-precision vector engineering schematic PDF
 * Shows Nodes, Duct/Pipe numbers, Velocity in m/s, Unit loss in Pa/m (air) or kPa/m (water), and complete Schedule.
 */
export function exportNetworkDiagramPdf(
  sections: (DuctSection | PipeSection)[],
  medium: SystemMedium,
  unitSystem: UnitSystem,
  settings: ProjectSettings,
  options: DiagramExportOptions = {}
): void {
  const isAir = medium === 'air';
  const showVelocity = options.showVelocity !== false;
  const showLossPerM = options.showPressureLossPerM !== false;
  const showDims = options.showDimensions !== false;
  const showFlow = options.showFlowRate !== false;
  const showFittings = options.showFittings !== false;

  // Create Landscape A4 document
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 297;
  const pageHeight = 210;

  // 1. Engineering Border
  doc.setDrawColor(30, 41, 59);
  doc.setLineWidth(0.6);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  // Inner margin border
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.2);
  doc.rect(9, 9, pageWidth - 18, pageHeight - 18);

  // 2. Title Block Header
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(9, 9, pageWidth - 18, 22, 'F');

  // Title block typography
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text('ENDYFLOWCALC  |  HVAC & HYDRONIC NETWORK SCHEMATIC', 14, 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text(
    `SYSTEM: ${isAir ? 'Air Ductwork Distribution System (ASHRAE Equal Friction Method)' : 'Hydronic Chilled/Heating Water Loop (Darcy-Weisbach 0-100°C)'}`,
    14,
    23
  );
  doc.text(
    `STANDARD: ${isAir ? 'ASHRAE Fundamentals & SMACNA Standards' : 'Darcy-Weisbach Formulation & ASME Standards'}`,
    14,
    27
  );

  // Right-side Title Block metadata
  doc.setFontSize(7.5);
  doc.setTextColor(226, 232, 240);
  doc.text(`PROJECT: ${settings.projectName}`, pageWidth - 95, 15);
  doc.text(`DESIGNER: ${settings.designerName}`, pageWidth - 95, 19);
  doc.text(`DATE: ${new Date().toISOString().slice(0, 10)}  |  UNITS: ${unitSystem}`, pageWidth - 95, 23);
  doc.text(`DWG REF: ENDY-SCH-00${isAir ? '1' : '2'}  |  REV: 0`, pageWidth - 95, 27);

  // 3. System Highlights Strip
  const totalLoss = sections.reduce(
    (acc, s) => acc + (isAir ? (s as DuctSection).totalPressureDropPa : (s as PipeSection).totalPressureDropPa),
    0
  );
  const totalLength = sections.reduce((acc, s) => acc + s.lengthM, 0);

  doc.setFillColor(241, 245, 249); // slate-100
  doc.rect(9, 31, pageWidth - 18, 9, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.line(9, 40, pageWidth - 9, 40);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(
    `NETWORK CRITICAL PATH: ${sections.length} Sections  |  Total Length: ${totalLength.toFixed(1)} m  |  ` +
      `Total Path Loss: ${isAir ? `${totalLoss.toFixed(1)} Pa (${(totalLoss * 0.00401463).toFixed(3)} in.wg)` : `${(totalLoss / 1000).toFixed(2)} kPa (${(totalLoss / 9806.65).toFixed(2)} m head)`}`,
    14,
    37
  );

  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'italic');
  doc.text(
    isAir
      ? 'Criteria: Air friction in Pa/m · Velocity in m/s'
      : 'Criteria: Water friction in kPa/m · Velocity in m/s',
    pageWidth - 85,
    37
  );

  // 4. Schematic Diagram Drawing Area
  const diagramStartY = 75;
  const count = sections.length;
  // Dynamic spacing based on section count (clamp so it fits neatly)
  const availableW = pageWidth - 40;
  const stepX = Math.min(Math.max(availableW / (count + 0.5), 36), 55);
  const startX = 22;
  const nodeRadius = 4.2;

  // Source Node (Node 0)
  doc.setFillColor(15, 23, 42); // slate-900
  doc.circle(startX, diagramStartY, nodeRadius, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.text('N0', startX, diagramStartY + 2.2, { align: 'center' });

  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(isAir ? 'AHU / Supply' : 'Chiller / Plant', startX, diagramStartY + 8.5, { align: 'center' });
  doc.text('0.0 Pa', startX, diagramStartY - 6.5, { align: 'center' });

  let curX = startX;

  sections.forEach((sec, idx) => {
    const nextX = curX + stepX;
    const midX = (curX + nextX) / 2;
    const nodeNum = idx + 1;
    const ductSec = sec as DuctSection;
    const pipeSec = sec as PipeSection;

    // Draw conduit line
    doc.setDrawColor(isAir ? 37 : 2, isAir ? 99 : 132, isAir ? 235 : 199); // Blue / Cyan
    doc.setLineWidth(1.2);
    doc.line(curX + nodeRadius, diagramStartY, nextX - nodeRadius, diagramStartY);

    // Directional Arrowhead
    doc.setFillColor(isAir ? 37 : 2, isAir ? 99 : 132, isAir ? 235 : 199);
    doc.triangle(
      midX + 2.5,
      diagramStartY,
      midX - 2.5,
      diagramStartY - 1.8,
      midX - 2.5,
      diagramStartY + 1.8,
      'F'
    );

    // Upper Callout Box (Section #, Size, Velocity, Pa/m or kPa/m, Flow)
    const boxW = Math.min(stepX - 4, 46);
    const boxH = 26;
    const boxX = midX - boxW / 2;
    const boxY = diagramStartY - boxH - 5;

    // Callout container
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.2);
    doc.roundedRect(boxX, boxY, boxW, boxH, 1.2, 1.2, 'FD');

    // Mini leader line from box to conduit
    doc.setDrawColor(148, 163, 184);
    doc.setLineWidth(0.2);
    doc.line(midX, boxY + boxH, midX, diagramStartY - 1.5);

    // Header strip of callout
    doc.setFillColor(isAir ? 239 : 240, isAir ? 246 : 249, isAir ? 255 : 255);
    doc.roundedRect(boxX, boxY, boxW, 5.5, 1.2, 1.2, 'F');

    // Section title
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    const secTag = isAir ? `Duct #${nodeNum}` : `Pipe #${nodeNum}`;
    doc.text(secTag, boxX + 2, boxY + 3.8);

    // Details inside callout
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(5.8);
    doc.setTextColor(51, 65, 85);

    let lineY = boxY + 8.8;

    // Dimensions
    if (showDims) {
      const dimText = isAir
        ? ductSec.shape === 'round'
          ? `Ø${ductSec.diameterMm} mm`
          : `${ductSec.widthMm} × ${ductSec.heightMm} mm`
        : `${pipeSec.nominalSize}`;
      doc.text(dimText, boxX + 2, lineY);
      lineY += 4.2;
    }

    // Velocity in m/s
    if (showVelocity) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(30, 41, 59);
      doc.text(`V = ${sec.velocityMs.toFixed(2)} m/s`, boxX + 2, lineY);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      lineY += 4.2;
    }

    // Unit Pressure Loss per meter: Pa/m for air, kPa/m for water
    if (showLossPerM) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(isAir ? 29 : 3, isAir ? 78 : 105, isAir ? 216 : 161); // Blue / Cyan
      if (isAir) {
        doc.text(`ΔP/m: ${ductSec.unitFrictionRatePaM.toFixed(2)} Pa/m`, boxX + 2, lineY);
      } else {
        const kpaM = pipeSec.unitPressureDropPaM / 1000;
        doc.text(`ΔP/m: ${kpaM.toFixed(3)} kPa/m`, boxX + 2, lineY);
      }
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      lineY += 4.2;
    }

    // Flow & Length
    if (showFlow) {
      const flowText = isAir
        ? `${ductSec.airflowM3h.toLocaleString()} m³/h · ${sec.lengthM}m`
        : `${pipeSec.flowRateM3h.toFixed(1)} m³/h · ${sec.lengthM}m`;
      doc.text(flowText, boxX + 2, lineY);
    }

    // Lower label: Attached fittings / dampers
    if (showFittings && sec.fittings && sec.fittings.length > 0) {
      doc.setFontSize(5);
      doc.setTextColor(100, 116, 139);
      const fitText = sec.fittings
        .slice(0, 2)
        .map((f) => `${f.quantity}× ${f.name.slice(0, 15)}`)
        .join(', ');
      doc.text(fitText, midX, diagramStartY + 8, { align: 'center' });
    }

    // Downstream Node (Node n)
    doc.setFillColor(15, 23, 42); // slate-900
    doc.circle(nextX, diagramStartY, nodeRadius, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.text(`N${nodeNum}`, nextX, diagramStartY + 2.2, { align: 'center' });

    // Cumulative Pressure annotation below node
    doc.setFontSize(6);
    doc.setTextColor(15, 23, 42);
    const cumStr = isAir
      ? `${(ductSec.cumulativePressureDropPa || 0).toFixed(1)} Pa`
      : `${(((pipeSec.cumulativeHeadLossM || 0) * 9.80665)).toFixed(1)} kPa`;
    doc.text(`Cum: ${cumStr}`, nextX, diagramStartY + 14, { align: 'center' });

    curX = nextX;
  });

  // 5. Engineering Section Schedule Table (Bottom half of PDF)
  const scheduleTableBody = sections.map((sec, idx) => {
    const ductSec = sec as DuctSection;
    const pipeSec = sec as PipeSection;
    const nodeFromTo = `N${idx} → N${idx + 1}`;

    const dim = isAir
      ? ductSec.shape === 'round'
        ? `Ø${ductSec.diameterMm} mm`
        : `${ductSec.widthMm} × ${ductSec.heightMm} mm`
      : `${pipeSec.nominalSize}`;

    const flow = isAir
      ? `${ductSec.airflowM3h.toLocaleString()} m³/h (${Math.round(ductSec.airflowM3h / 3.6)} L/s)`
      : `${pipeSec.flowRateM3h.toFixed(1)} m³/h (${(pipeSec.flowRateM3h / 3.6).toFixed(1)} L/s)`;

    const vel = `${sec.velocityMs.toFixed(2)} m/s`;

    // Pressure loss per meter: Pa/m for air, kPa/m for water
    const unitLoss = isAir
      ? `${ductSec.unitFrictionRatePaM.toFixed(2)} Pa/m`
      : `${(pipeSec.unitPressureDropPaM / 1000).toFixed(3)} kPa/m`;

    const straightLoss = isAir
      ? `${ductSec.straightPressureDropPa.toFixed(1)} Pa`
      : `${(pipeSec.straightPressureDropPa / 1000).toFixed(2)} kPa`;

    const fittingsLoss = isAir
      ? `${ductSec.fittingsPressureDropPa.toFixed(1)} Pa`
      : `${(pipeSec.fittingsPressureDropPa / 1000).toFixed(2)} kPa`;

    const secTotal = isAir
      ? `${ductSec.totalPressureDropPa.toFixed(1)} Pa`
      : `${(pipeSec.totalPressureDropPa / 1000).toFixed(2)} kPa`;

    const cumTotal = isAir
      ? `${(ductSec.cumulativePressureDropPa || 0).toFixed(1)} Pa`
      : `${(((pipeSec.cumulativeHeadLossM || 0) * 9.80665)).toFixed(2)} kPa (${pipeSec.cumulativeHeadLossM.toFixed(2)}m)`;

    return [
      isAir ? `Duct #${idx + 1}` : `Pipe #${idx + 1}`,
      nodeFromTo,
      dim,
      `${sec.lengthM} m`,
      flow,
      vel,
      unitLoss,
      straightLoss,
      fittingsLoss,
      secTotal,
      cumTotal,
    ];
  });

  autoTable(doc, {
    startY: diagramStartY + 20,
    head: [
      [
        'Section',
        'Nodes',
        'Dimensions',
        'Length',
        'Flow Rate',
        'Fluid Vel.',
        isAir ? 'Loss (Pa/m)' : 'Loss (kPa/m)',
        'Straight Loss',
        'Fittings Loss',
        'Section Loss',
        'Cumulative',
      ],
    ],
    body: scheduleTableBody,
    theme: 'grid',
    styles: {
      fontSize: 6.5,
      cellPadding: 1.5,
      lineColor: [226, 232, 240],
      lineWidth: 0.1,
      textColor: [30, 41, 59],
      font: 'helvetica',
    },
    headStyles: {
      fillColor: [30, 41, 59],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center',
    },
    columnStyles: {
      0: { fontStyle: 'bold', halign: 'left' },
      1: { halign: 'center', fontStyle: 'bold' },
      5: { fontStyle: 'bold', halign: 'right' },
      6: { fontStyle: 'bold', textColor: isAir ? [29, 78, 216] : [3, 105, 161], halign: 'right' },
      9: { fontStyle: 'bold', halign: 'right' },
      10: { fontStyle: 'bold', halign: 'right' },
    },
    margin: { left: 9, right: 9 },
  });

  // Footer
  const lastY = pageHeight - 12;
  doc.setFontSize(6);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `EndyFlowCalc Professional Engineering Suite  ·  ASHRAE Duct Fitting Database  ·  Darcy-Weisbach Colebrook-White Hydronic Model  ·  Page 1 of 1`,
    14,
    lastY
  );
  doc.text('AUTOMATED ENGINEERING NETWORK REPORT', pageWidth - 70, lastY);

  // Save PDF
  const filename = `EndyFlowCalc_${isAir ? 'Duct' : 'Hydronic'}_Network_Diagram.pdf`;
  doc.save(filename);
}
