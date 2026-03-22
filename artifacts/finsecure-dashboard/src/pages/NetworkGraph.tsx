import React, { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, Button, Badge } from "@/components/ui";
import { mockUsers } from "@/lib/mock-data";
import { Play, Pause, RefreshCw, Info } from "lucide-react";

// Pre-calculate positions to ensure a beautiful deterministic layout
const calculateNodePositions = () => {
  const nodes = mockUsers.map(u => ({ ...u, x: 0, y: 0, radius: Math.max(20, u.riskScore / 2) }));
  
  // Hub nodes
  nodes[0].x = 400; nodes[0].y = 300; // Center
  nodes[1].x = 200; nodes[1].y = 150;
  nodes[5].x = 600; nodes[5].y = 450;
  
  // Distribute others around hubs
  for (let i = 2; i < nodes.length; i++) {
    if (i === 5) continue;
    const hub = i % 2 === 0 ? nodes[1] : nodes[5];
    const angle = (i * 137.5) * (Math.PI / 180);
    const distance = 100 + (Math.random() * 150);
    nodes[i].x = hub.x + Math.cos(angle) * distance;
    nodes[i].y = hub.y + Math.sin(angle) * distance;
  }
  return nodes;
};

const initialNodes = calculateNodePositions();
const edges = [
  { source: 0, target: 1 }, { source: 0, target: 2 }, { source: 0, target: 3 },
  { source: 1, target: 4 }, { source: 1, target: 7 }, { source: 1, target: 8 },
  { source: 5, target: 0 }, { source: 5, target: 6 }, { source: 5, target: 9 },
  { source: 9, target: 10 }, { source: 9, target: 11 }, { source: 2, target: 12 },
  { source: 3, target: 13 }, { source: 0, target: 14 }
];

export default function NetworkGraph() {
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<any>(null);

  useEffect(() => {
    let interval: any;
    if (playing) {
      interval = setInterval(() => {
        setDay(prev => {
          if (prev >= 30) {
            setPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [playing]);

  const getNodeColor = (intent: string, currentDay: number) => {
    // Simulate evolution - things get worse over time for certain nodes
    if (intent === 'Normal') return 'hsl(var(--success))';
    if (intent === 'Suspicious') return currentDay > 15 ? 'hsl(var(--warning))' : 'hsl(var(--success))';
    if (intent === 'Malicious') return currentDay > 25 ? 'hsl(var(--destructive))' : (currentDay > 10 ? 'hsl(var(--warning))' : 'hsl(var(--success))');
    return 'hsl(var(--muted))';
  };

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-8rem)] gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Network Graph</h1>
          <p className="text-muted-foreground mt-1">Visualize relationship evolution and lateral movement over time</p>
        </div>

        <Card className="flex-1 relative overflow-hidden border-border/50 bg-background/50 flex flex-col">
          <div className="absolute top-6 left-6 z-10 flex flex-col gap-2">
            <div className="bg-card/90 backdrop-blur border border-border/50 p-4 rounded-xl shadow-sm">
              <h4 className="text-sm font-semibold mb-3">Legend</h4>
              <div className="flex items-center gap-3 text-xs mb-2">
                <span className="w-3 h-3 rounded-full bg-success"></span> Normal Behavior
              </div>
              <div className="flex items-center gap-3 text-xs mb-2">
                <span className="w-3 h-3 rounded-full bg-warning"></span> Suspicious Activity
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="w-3 h-3 rounded-full bg-destructive shadow-[0_0_8px_rgba(192,57,43,0.5)]"></span> Malicious Threat
              </div>
              <div className="mt-4 pt-3 border-t border-border/50 text-xs text-muted-foreground flex items-center gap-1">
                <Info className="w-3 h-3" /> Node size = Risk Score
              </div>
            </div>
          </div>

          <div className="flex-1 relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/40 via-background to-background">
            <svg width="100%" height="100%" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet">
              {/* Draw edges */}
              {edges.map((edge, i) => {
                const source = initialNodes[edge.source];
                const target = initialNodes[edge.target];
                return (
                  <line 
                    key={`edge-${i}`}
                    x1={source.x} y1={source.y}
                    x2={target.x} y2={target.y}
                    stroke="hsl(var(--border))"
                    strokeWidth={day > 20 && (source.intent === 'Malicious' || target.intent === 'Malicious') ? 3 : 1}
                    className="transition-all duration-1000"
                    strokeOpacity={0.6}
                  />
                );
              })}
              
              {/* Draw nodes */}
              {initialNodes.map((node, i) => {
                const color = getNodeColor(node.intent, day);
                const isHovered = hoveredNode?.id === node.id;
                return (
                  <g 
                    key={node.id} 
                    transform={`translate(${node.x}, ${node.y})`}
                    onMouseEnter={() => setHoveredNode(node)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className="cursor-pointer transition-transform duration-300 hover:scale-110 origin-center"
                  >
                    <circle 
                      r={node.radius + (isHovered ? 5 : 0)} 
                      fill={color} 
                      fillOpacity={0.2}
                      stroke={color}
                      strokeWidth={2}
                      className="transition-all duration-1000"
                    />
                    <circle 
                      r={node.radius / 2} 
                      fill={color} 
                      className="transition-all duration-1000"
                    />
                    {isHovered && (
                      <text y={-node.radius - 10} textAnchor="middle" fill="hsl(var(--foreground))" className="text-xs font-bold shadow-sm pointer-events-none">
                        {node.name}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {hoveredNode && (
              <div 
                className="absolute bg-card border border-border/50 p-4 rounded-xl shadow-xl pointer-events-none min-w-[200px] z-20 animate-in fade-in zoom-in-95 duration-200"
                style={{ 
                  left: `calc(50% + ${(hoveredNode.x - 400) * 1.5}px + 20px)`, 
                  top: `calc(50% + ${(hoveredNode.y - 300) * 1.5}px - 20px)` 
                }}
              >
                <div className="flex justify-between items-start">
                  <h4 className="font-bold text-foreground">{hoveredNode.name}</h4>
                  <Badge variant="outline" className="text-[10px]">{hoveredNode.riskScore}</Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{hoveredNode.department}</p>
                <Badge className={`mt-2 ${hoveredNode.intent === 'Malicious' ? 'bg-destructive' : hoveredNode.intent === 'Suspicious' ? 'bg-warning' : 'bg-success'}`}>
                  {hoveredNode.intent}
                </Badge>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-border/50 bg-card z-10 flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center gap-3">
              <Button 
                variant={playing ? "secondary" : "default"} 
                size="icon" 
                className="rounded-full w-12 h-12"
                onClick={() => setPlaying(!playing)}
              >
                {playing ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 pl-1" />}
              </Button>
              <Button variant="ghost" size="icon" onClick={() => { setDay(1); setPlaying(false); }}>
                <RefreshCw className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="flex-1 w-full">
              <div className="flex justify-between text-xs font-semibold text-muted-foreground mb-2">
                <span>Day 1</span>
                <span className="text-primary font-bold text-sm bg-primary/10 px-3 py-1 rounded-full">Day {day}</span>
                <span>Day 30</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="30" 
                value={day} 
                onChange={(e) => { setDay(parseInt(e.target.value)); setPlaying(false); }}
                className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
