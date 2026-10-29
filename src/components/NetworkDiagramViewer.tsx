/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DuctSection, PipeSection, SystemMedium, UnitSystem, ProjectSettings } from '../types/hvac';
import { exportNetworkDiagramPdf, downloadNetworkDxf } from '../utils/exportNetworkDiagram';
import {
  FileDown,
  FileCode,
  Eye,
  Sliders,
  Wind,
  Droplets,
  Layers,
  CheckSquare,
  Square,
  ZoomIn,
  ZoomOut,
  Maximize2,
  AlertCircle,
} from 'lucide-react';

interface NetworkDiagramViewerProps {
  sections: (DuctSection | PipeSection)[];
  medium: SystemMedium;
  unitSystem: UnitSystem;
  settings: ProjectSettings;
  selectedSectionId: string | null;
  onSelectSection: (id: string | null) => void;
}

export const NetworkDiagramViewer: React.FC<NetworkDiagramViewerProps> = ({
  sections,
  medium,
  unitSystem,
  settings,
  selectedSectionId,
  onSelectSection,
}) => {
  const isAir = medium === 'air';

  // Display toggles
  const [showVelocity, setShowVelocity] = useState(true);
  const [showLossPerM, setShowLossPerM] = useState(true);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showFlowRate, setShowFlowRate] = useState(true);
  const [showFittings, setShowFittings] = useState(true);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleExportPdf = () => {
    exportNetworkDiagramPdf(sections, medium, unitSystem, settings, {
      showVelocity,
      showPressureLossPerM: showLossPerM,
      showDimensions,
      showFlowRate,
      showFittings,
    });
  };

  const handleExportDxf = () => {
    downloadNetworkDxf(sections, medium, unitSystem, settings, {
      showVelocity,
      showPressureLossPerM: showLossPerM,
      showDimensions,
      showFlowRate,
      showFittings,
    });
  };

  if (sections.length === 0) {
    return null;
  }

  // Diagram geometry parameters
  const stepX = 260;
  const paddingX = 80;
  const totalSvgWidth = paddingX * 2 + sections.length * stepX;
  const totalSvgHeight = 360;
  const centerY = 190;
  const nodeRadius = 18;

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
      {/* Header & Export Actions Toolbar */}
      <div className="p-4 bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-slate-800 text-blue-400 border border-slate-700">
            {isAir ? <Wind className="w-5 h-5" /> : <Droplets className="w-5 h-5 text-cyan-400" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-bold tracking-tight">
                {isAir ? 'HVAC Air Ductwork Network Diagram' : 'Hydronic Piping Network Diagram'}
              </h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                {isAir ? 'ASHRAE Equal Friction' : 'Darcy-Weisbach 0-100°C'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Interactive schematic showing nodes, conduits, fluid velocity (m/s), and pressure loss (
              <strong className="text-blue-300 font-semibold">{isAir ? 'Pa/m' : 'kPa/m'}</strong>)
            </p>
          </div>
        </div>

        {/* Primary Export Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom controls */}
          <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700 text-slate-300">
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.15))}
              className="p-1.5 hover:text-white rounded hover:bg-slate-700 cursor-pointer"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono px-1.5 text-slate-400">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoomLevel((z) => Math.min(1.5, z + 0.15))}
              className="p-1.5 hover:text-white rounded hover:bg-slate-700 cursor-pointer"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              className="p-1.5 hover:text-white rounded hover:bg-slate-700 cursor-pointer text-[10px]"
              title="Reset Zoom"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Export CAD (.DXF) Button */}
          <button
            type="button"
            onClick={handleExportDxf}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg transition-colors whitespace-nowrap shadow-xs cursor-pointer"
            title="Download AutoCAD DXF format for AutoCAD, Revit, SolidWorks, and LibreCAD"
          >
            <FileCode className="w-3.5 h-3.5 text-emerald-400" />
            <span>Export CAD (.DXF)</span>
          </button>

          {/* Export PDF Button */}
          <button
            type="button"
            onClick={handleExportPdf}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shadow-sm cursor-pointer"
            title="Download high-resolution vector PDF schematic diagram with engineering calculations"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>Export Diagram PDF</span>
          </button>
        </div>
      </div>

      {/* Visibility Filters & Criteria Strip */}
      <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-700">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="font-semibold text-slate-800 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-slate-500" />
            <span>Show Callouts:</span>
          </span>

          <label className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900 select-none">
            <input
              type="checkbox"
              checked={showLossPerM}
              onChange={(e) => setShowLossPerM(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span className="font-semibold text-blue-700">
              Loss / m ({isAir ? 'Pa/m' : 'kPa/m'})
            </span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900 select-none">
            <input
              type="checkbox"
              checked={showVelocity}
              onChange={(e) => setShowVelocity(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span>Velocity (m/s)</span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900 select-none">
            <input
              type="checkbox"
              checked={showDimensions}
              onChange={(e) => setShowDimensions(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span>Dimensions</span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900 select-none">
            <input
              type="checkbox"
              checked={showFlowRate}
              onChange={(e) => setShowFlowRate(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span>Flow &amp; Length</span>
          </label>

          <label className="inline-flex items-center gap-1.5 cursor-pointer hover:text-slate-900 select-none">
            <input
              type="checkbox"
              checked={showFittings}
              onChange={(e) => setShowFittings(e.target.checked)}
              className="rounded text-blue-600 focus:ring-blue-500"
            />
            <span>Fittings</span>
          </label>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-500 font-mono">
          <span>Click any section or node to inspect details</span>
        </div>
      </div>

      {/* Diagram Canvas with Horizontal Scroll */}
      <div className="p-4 bg-slate-950 overflow-x-auto relative min-h-[380px] flex items-center justify-start scroll-smooth">
        <div
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'left center',
            transition: 'transform 0.15s ease-out',
          }}
        >
          <svg
            width={totalSvgWidth}
            height={totalSvgHeight}
            className="select-none font-sans"
            style={{ minWidth: totalSvgWidth }}
          >
            {/* Grid Pattern Background */}
            <defs>
              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#1e293b" strokeWidth="0.5" />
              </pattern>
              {/* Gradient for air conduits */}
              <linearGradient id="airGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#60a5fa" />
              </linearGradient>
              {/* Gradient for water conduits */}
              <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>

            <rect width={totalSvgWidth} height={totalSvgHeight} fill="url(#grid)" />

            {/* Source Node (Node 0) */}
            <g
              transform={`translate(${paddingX}, ${centerY})`}
              className="cursor-pointer"
              onClick={() => onSelectSection(null)}
            >
              {/* Pulse glow */}
              <circle r={nodeRadius + 4} fill="#1e293b" opacity="0.6" />
              <circle
                r={nodeRadius}
                fill="#0f172a"
                stroke="#64748b"
                strokeWidth="2.5"
                className="hover:stroke-blue-400 transition-colors"
              />
              <text
                textAnchor="middle"
                dy="5"
                fill="#ffffff"
                fontSize="11"
                fontWeight="bold"
                className="font-mono"
              >
                N0
              </text>
              {/* Source label */}
              <text
                textAnchor="middle"
                y="-28"
                fill="#94a3b8"
                fontSize="10"
                fontWeight="600"
              >
                {isAir ? 'AHU / Supply' : 'Chiller / Plant'}
              </text>
              <text
                textAnchor="middle"
                y="34"
                fill="#38bdf8"
                fontSize="10"
                fontWeight="bold"
                className="font-mono"
              >
                0.0 Pa
              </text>
            </g>

            {/* Render sections & downstream nodes */}
            {sections.map((sec, idx) => {
              const startX = paddingX + idx * stepX;
              const endX = startX + stepX;
              const midX = (startX + endX) / 2;
              const nodeNum = idx + 1;
              const isSelected = selectedSectionId === sec.id;
              const ductSec = sec as DuctSection;
              const pipeSec = sec as PipeSection;

              // Values
              const vel = sec.velocityMs;
              const unitLossAirPaM = isAir ? ductSec.unitFrictionRatePaM : 0;
              const unitLossWaterKpaM = !isAir ? pipeSec.unitPressureDropPaM / 1000 : 0;

              const cumLossStr = isAir
                ? `${(ductSec.cumulativePressureDropPa || 0).toFixed(0)} Pa`
                : `${(((pipeSec.cumulativeHeadLossM || 0) * 9.80665)).toFixed(1)} kPa`;

              const boxW = 180;
              const boxH = 100;
              const boxX = midX - boxW / 2;
              const boxY = centerY - boxH - 24;

              return (
                <g key={sec.id} className="transition-all">
                  {/* Conduit Line */}
                  <line
                    x1={startX + nodeRadius}
                    y1={centerY}
                    x2={endX - nodeRadius}
                    y2={centerY}
                    stroke={isSelected ? '#38bdf8' : isAir ? '#2563eb' : '#0284c7'}
                    strokeWidth={isSelected ? '6' : '4'}
                    strokeLinecap="round"
                    className="cursor-pointer hover:stroke-cyan-400 transition-all"
                    onClick={() => onSelectSection(sec.id)}
                  />

                  {/* Flow Arrow in center */}
                  <polygon
                    points={`${midX + 7},${centerY} ${midX - 7},${centerY - 5} ${midX - 7},${centerY + 5}`}
                    fill={isSelected ? '#38bdf8' : '#ffffff'}
                    className="cursor-pointer"
                    onClick={() => onSelectSection(sec.id)}
                  />

                  {/* Leader line from box to conduit */}
                  <line
                    x1={midX}
                    y1={boxY + boxH}
                    x2={midX}
                    y2={centerY - 6}
                    stroke="#475569"
                    strokeWidth="1.2"
                    strokeDasharray="2 2"
                  />

                  {/* Callout Card */}
                  <g
                    transform={`translate(${boxX}, ${boxY})`}
                    className="cursor-pointer"
                    onClick={() => onSelectSection(sec.id)}
                  >
                    {/* Background rectangle */}
                    <rect
                      width={boxW}
                      height={boxH}
                      rx="8"
                      fill="#0f172a"
                      stroke={isSelected ? '#38bdf8' : '#334155'}
                      strokeWidth={isSelected ? '2' : '1'}
                      className="hover:stroke-blue-400 transition-colors"
                      filter="drop-shadow(0 4px 6px rgba(0, 0, 0, 0.5))"
                    />

                    {/* Card Header Strip */}
                    <rect
                      width={boxW}
                      height="24"
                      rx="8"
                      fill={isSelected ? '#0369a1' : '#1e293b'}
                    />
                    {/* Square bottom corners for header */}
                    <rect
                      y="14"
                      width={boxW}
                      height="10"
                      fill={isSelected ? '#0369a1' : '#1e293b'}
                    />

                    {/* Section Number & Name */}
                    <text
                      x="10"
                      y="16"
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="bold"
                    >
                      {isAir ? `Duct #${nodeNum}` : `Pipe #${nodeNum}`}
                    </text>
                    <text
                      x={boxW - 10}
                      y="16"
                      textAnchor="end"
                      fill="#94a3b8"
                      fontSize="10"
                      className="font-mono"
                    >
                      {sec.lengthM}m
                    </text>

                    {/* Dimensions */}
                    {showDimensions && (
                      <text x="10" y="38" fill="#e2e8f0" fontSize="10" fontWeight="600">
                        {isAir
                          ? ductSec.shape === 'round'
                            ? `Ø${ductSec.diameterMm} mm (Round)`
                            : `${ductSec.widthMm} × ${ductSec.heightMm} mm`
                          : pipeSec.nominalSize}
                      </text>
                    )}

                    {/* Fluid Velocity in m/s */}
                    {showVelocity && (
                      <g transform="translate(10, 52)">
                        <text fill="#cbd5e1" fontSize="10">
                          Fluid Vel:
                        </text>
                        <text
                          x="55"
                          fill="#38bdf8"
                          fontSize="10.5"
                          fontWeight="bold"
                          className="font-mono"
                        >
                          {vel.toFixed(2)} m/s
                        </text>
                      </g>
                    )}

                    {/* Pressure Loss per meter: Pa/m for air, kPa/m for water */}
                    {showLossPerM && (
                      <g transform="translate(10, 68)">
                        <text fill="#cbd5e1" fontSize="10">
                          Loss / m:
                        </text>
                        <text
                          x="55"
                          fill="#4ade80"
                          fontSize="10.5"
                          fontWeight="bold"
                          className="font-mono"
                        >
                          {isAir
                            ? `${unitLossAirPaM.toFixed(2)} Pa/m`
                            : `${unitLossWaterKpaM.toFixed(3)} kPa/m`}
                        </text>
                      </g>
                    )}

                    {/* Flow Rate */}
                    {showFlowRate && (
                      <text x="10" y="85" fill="#94a3b8" fontSize="9.5">
                        {isAir
                          ? `Flow: ${ductSec.airflowM3h.toLocaleString()} m³/h (${Math.round(ductSec.airflowM3h / 3.6)} L/s)`
                          : `Flow: ${pipeSec.flowRateM3h.toFixed(1)} m³/h (${(pipeSec.flowRateM3h / 3.6).toFixed(1)} L/s)`}
                      </text>
                    )}
                  </g>

                  {/* Attached Fittings Badge below line */}
                  {showFittings && sec.fittings && sec.fittings.length > 0 && (
                    <g
                      transform={`translate(${midX}, ${centerY + 24})`}
                      className="cursor-pointer"
                      onClick={() => onSelectSection(sec.id)}
                    >
                      <rect
                        x="-70"
                        y="0"
                        width="140"
                        height="20"
                        rx="4"
                        fill="#1e293b"
                        stroke="#334155"
                        strokeWidth="0.8"
                      />
                      <text
                        textAnchor="middle"
                        y="13"
                        fill="#cbd5e1"
                        fontSize="9"
                        fontWeight="500"
                      >
                        {sec.fittings.length} fitting{sec.fittings.length > 1 ? 's' : ''} (
                        {sec.fittings
                          .slice(0, 1)
                          .map((f) => `${f.quantity}× ${f.name.slice(0, 10)}`)
                          .join('')}
                        ...)
                      </text>
                    </g>
                  )}

                  {/* Downstream Node Circle */}
                  <g
                    transform={`translate(${endX}, ${centerY})`}
                    className="cursor-pointer"
                    onClick={() => onSelectSection(sec.id)}
                  >
                    <circle
                      r={nodeRadius}
                      fill="#0f172a"
                      stroke={isSelected ? '#38bdf8' : '#3b82f6'}
                      strokeWidth="2.5"
                      className="hover:stroke-cyan-400 transition-colors"
                    />
                    <text
                      textAnchor="middle"
                      dy="5"
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="bold"
                      className="font-mono"
                    >
                      N{nodeNum}
                    </text>

                    {/* Section Name / Location above node */}
                    <text
                      textAnchor="middle"
                      y="-28"
                      fill="#94a3b8"
                      fontSize="9.5"
                      fontWeight="500"
                    >
                      {sec.name.slice(0, 16)}
                      {sec.name.length > 16 ? '...' : ''}
                    </text>

                    {/* Cumulative Pressure Drop below node */}
                    <text
                      textAnchor="middle"
                      y={showFittings && sec.fittings && sec.fittings.length > 0 ? '54' : '34'}
                      fill="#38bdf8"
                      fontSize="10"
                      fontWeight="bold"
                      className="font-mono"
                    >
                      {cumLossStr}
                    </text>
                  </g>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Diagram Footer with Engineering Legend */}
      <div className="p-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
            <span className="text-slate-300">Nodes (N0, N1, N2...)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-4 h-1 bg-cyan-400 inline-block rounded" />
            <span className="text-slate-300">Conduit Run</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-emerald-400 font-bold font-mono">
              {isAir ? 'Pa/m' : 'kPa/m'}
            </span>
            <span className="text-slate-300">Friction Loss per Meter</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-blue-400 font-bold font-mono">m/s</span>
            <span className="text-slate-300">Fluid Velocity</span>
          </div>
        </div>

        <div className="text-[11px] text-slate-500">
          Export available in vector PDF and AutoCAD DXF formats
        </div>
      </div>
    </div>
  );
};
