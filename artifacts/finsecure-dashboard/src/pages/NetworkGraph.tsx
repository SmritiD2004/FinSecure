import React, { useState, useEffect, useRef, useCallback } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, Button, Badge } from "@/components/ui";
import { mockUsers } from "@/lib/mock-data";
import { Play, Pause, RefreshCw, Info, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

const VW = 900;
const VH = 560;

const FIXED_POSITIONS: [number, number][] = [
  [450, 280], [220, 160], [660, 170], [300, 420], [130, 340],
  [620, 400], [770, 260], [100, 200], [360, 100], [540, 480],
  [760, 460], [180, 490], [680, 80],  [820, 370], [420, 500],
];

const edges = [
  { source: 0, target: 1 }, { source: 0, target: 2 }, { source: 0, target: 3 },
  { source: 0, target: 5 }, { source: 0, target: 14 },
  { source: 1, target: 4 }, { source: 1, target: 7 }, { source: 1, target: 8 },
  { source: 5, target: 6 }, { source: 5, target: 9 }, { source: 5, target: 13 },
  { source: 9, target: 10 }, { source: 9, target: 14 }, { source: 2, target: 12 },
  { source: 3, target: 11 }, { source: 3, target: 14 }, { source: 7, target: 4 },
];

const nodes = mockUsers.map((u, i) => ({
  ...u,
  x: FIXED_POSITIONS[i][0],
  y: FIXED_POSITIONS[i][1],
  radius: Math.max(18, Math.round(u.riskScore / 2.8)),
}));

const MIN_SCALE = 0.4;
const MAX_SCALE = 4;

export default function NetworkGraph() {
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<typeof nodes[0] | null>(null);

  // Pan & zoom state
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const isDragging = useRef(false);
  const lastMouse = useRef({ x: 0, y: 0 });
  const svgContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (playing) {
      interval = setInterval(() => {
        setDay(prev => { if (prev >= 30) { setPlaying(false); return prev; } return prev + 1; });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [playing]);

  const getNodeColor = (intent: string, currentDay: number) => {
    if (intent === "Normal") return "#27AE60";
    if (intent === "Suspicious") return currentDay > 15 ? "#E67E22" : "#27AE60";
    if (intent === "Malicious") {
      if (currentDay > 22) return "#C0392B";
      if (currentDay > 10) return "#E67E22";
      return "#27AE60";
    }
    return "#95A5A6";
  };

  // --- Zoom helpers ---
  const clampScale = (s: number) => Math.min(MAX_SCALE, Math.max(MIN_SCALE, s));

  const zoomAtPoint = useCallback((delta: number, cx: number, cy: number) => {
    setTransform(prev => {
      const newScale = clampScale(prev.scale * (1 + delta));
      const ratio = newScale / prev.scale;
      return {
        scale: newScale,
        x: cx - ratio * (cx - prev.x),
        y: cy - ratio * (cy - prev.y),
      };
    });
  }, []);

  const resetView = () => setTransform({ x: 0, y: 0, scale: 1 });

  // --- Mouse wheel zoom ---
  useEffect(() => {
    const el = svgContainerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      zoomAtPoint(delta, cx, cy);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAtPoint]);

  // --- Drag to pan ---
  const onMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    isDragging.current = true;
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastMouse.current.x;
    const dy = e.clientY - lastMouse.current.y;
    lastMouse.current = { x: e.clientX, y: e.clientY };
    setTransform(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
  };

  const onMouseUp = () => { isDragging.current = false; };

  // Tooltip positioning (in SVG coords)
  const getTooltipPos = (node: typeof nodes[0]) => {
    const tipW = 200;
    const tipH = 90;
    let tx = node.x + node.radius + 12;
    let ty = node.y - tipH / 2;
    if (tx + tipW > VW - 10) tx = node.x - node.radius - tipW - 12;
    if (ty < 10) ty = 10;
    if (ty + tipH > VH - 10) ty = VH - tipH - 10;
    return { tx, ty };
  };

  return (
    <AppLayout>
      <div className="flex flex-col gap-4" style={{ height: "calc(100vh - 9rem)" }}>
        <div className="shrink-0">
          <h1 className="text-3xl font-bold text-foreground">Network Graph</h1>
          <p className="text-muted-foreground mt-1">
            Visualize relationship evolution and lateral movement over time
          </p>
        </div>

        <Card className="flex-1 flex flex-col overflow-hidden border-border/50 min-h-0">
          {/* Graph canvas */}
          <div
            ref={svgContainerRef}
            className="flex-1 relative min-h-0 overflow-hidden select-none"
            style={{
              background: "radial-gradient(ellipse at center, hsl(var(--secondary)/40%) 0%, hsl(var(--background)) 70%)",
              cursor: isDragging.current ? "grabbing" : "grab",
            }}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onMouseLeave={onMouseUp}
          >
            {/* Legend */}
            <div className="absolute top-4 left-4 z-10 bg-card/95 backdrop-blur border border-border/50 p-3 rounded-xl shadow-sm text-xs pointer-events-none">
              <p className="font-semibold mb-2 text-foreground text-sm">Legend</p>
              {[
                { color: "#27AE60", label: "Normal Behavior" },
                { color: "#E67E22", label: "Suspicious Activity" },
                { color: "#C0392B", label: "Malicious Threat" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2 mb-1.5">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ background: color }} />
                  <span className="text-muted-foreground">{label}</span>
                </div>
              ))}
              <div className="mt-2 pt-2 border-t border-border/50 text-muted-foreground flex items-center gap-1">
                <Info className="w-3 h-3 shrink-0" /> Node size = Risk Score
              </div>
            </div>

            {/* Zoom controls */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-1.5 pointer-events-auto">
              <button
                onClick={() => zoomAtPoint(0.2, (svgContainerRef.current?.clientWidth ?? 400) / 2, (svgContainerRef.current?.clientHeight ?? 300) / 2)}
                className="w-8 h-8 rounded-lg bg-card border border-border/50 shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                title="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => zoomAtPoint(-0.2, (svgContainerRef.current?.clientWidth ?? 400) / 2, (svgContainerRef.current?.clientHeight ?? 300) / 2)}
                className="w-8 h-8 rounded-lg bg-card border border-border/50 shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                title="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={resetView}
                className="w-8 h-8 rounded-lg bg-card border border-border/50 shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                title="Reset view"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Zoom hint */}
            <div className="absolute bottom-3 right-4 z-10 text-[11px] text-muted-foreground/60 pointer-events-none">
              Scroll to zoom · Drag to pan
            </div>

            <svg
              width="100%"
              height="100%"
              viewBox={`0 0 ${VW} ${VH}`}
              preserveAspectRatio="xMidYMid meet"
              className="block w-full h-full"
            >
              <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.scale})`}>
                {/* Edges */}
                {edges.map((edge, i) => {
                  const s = nodes[edge.source];
                  const t = nodes[edge.target];
                  const bothHot = (s.intent === "Malicious" || t.intent === "Malicious") && day > 20;
                  return (
                    <line
                      key={`e-${i}`}
                      x1={s.x} y1={s.y} x2={t.x} y2={t.y}
                      stroke={bothHot ? "#C0392B" : "hsl(var(--border))"}
                      strokeWidth={bothHot ? 2.5 : 1.2}
                      strokeOpacity={bothHot ? 0.55 : 0.45}
                      style={{ transition: "all 0.8s" }}
                    />
                  );
                })}

                {/* Nodes */}
                {nodes.map((node) => {
                  const color = getNodeColor(node.intent, day);
                  const isHovered = hoveredNode?.id === node.id;
                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x}, ${node.y})`}
                      onMouseEnter={(e) => { e.stopPropagation(); setHoveredNode(node); }}
                      onMouseLeave={(e) => { e.stopPropagation(); setHoveredNode(null); }}
                      style={{ cursor: "pointer" }}
                    >
                      {/* Glow ring */}
                      <circle
                        r={node.radius + (isHovered ? 9 : 5)}
                        fill={color}
                        fillOpacity={isHovered ? 0.22 : 0.13}
                        stroke={color}
                        strokeWidth={isHovered ? 2 : 1}
                        strokeOpacity={0.5}
                        style={{ transition: "all 0.5s" }}
                      />
                      {/* Solid core */}
                      <circle
                        r={node.radius - 4}
                        fill={color}
                        style={{ transition: "all 0.5s" }}
                      />
                      {/* Initials */}
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="white"
                        fontSize={Math.max(8, node.radius - 8)}
                        fontWeight="700"
                        style={{ pointerEvents: "none", userSelect: "none" }}
                      >
                        {node.avatar}
                      </text>
                    </g>
                  );
                })}

                {/* Hover tooltip inside SVG */}
                {hoveredNode && (() => {
                  const { tx, ty } = getTooltipPos(hoveredNode);
                  return (
                    <foreignObject x={tx} y={ty} width="215" height="100" style={{ overflow: "visible" }}>
                      <div
                        style={{
                          background: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "10px",
                          padding: "10px 12px",
                          boxShadow: "0 8px 24px rgba(0,0,0,0.14)",
                          fontSize: "12px",
                          pointerEvents: "none",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                          <strong style={{ color: "hsl(var(--foreground))", fontSize: 13 }}>{hoveredNode.name}</strong>
                          <span style={{ background: "hsl(var(--secondary))", borderRadius: "9999px", padding: "1px 8px", fontWeight: 700, fontSize: 11, color: "hsl(var(--foreground))" }}>
                            {hoveredNode.riskScore}
                          </span>
                        </div>
                        <div style={{ color: "hsl(var(--muted-foreground))", marginBottom: 6 }}>{hoveredNode.role} · {hoveredNode.department}</div>
                        <span style={{
                          background: hoveredNode.intent === "Malicious" ? "#C0392B" : hoveredNode.intent === "Suspicious" ? "#E67E22" : "#27AE60",
                          color: "white", borderRadius: "9999px", padding: "2px 10px", fontSize: 11, fontWeight: 600,
                        }}>
                          {hoveredNode.intent}
                        </span>
                      </div>
                    </foreignObject>
                  );
                })()}
              </g>
            </svg>
          </div>

          {/* Timeline controls */}
          <div className="shrink-0 px-6 py-4 border-t border-border/50 bg-card flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant={playing ? "secondary" : "default"}
                size="icon"
                className="rounded-full w-10 h-10"
                onClick={() => setPlaying(!playing)}
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 pl-0.5" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => { setDay(1); setPlaying(false); }}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 w-full">
              <div className="flex justify-between text-xs font-medium text-muted-foreground mb-1.5">
                <span>Day 1</span>
                <span className="text-primary font-bold bg-primary/10 px-3 py-0.5 rounded-full">Day {day}</span>
                <span>Day 30</span>
              </div>
              <input
                type="range" min="1" max="30" value={day}
                onChange={(e) => { setDay(parseInt(e.target.value)); setPlaying(false); }}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-primary bg-secondary"
              />
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
