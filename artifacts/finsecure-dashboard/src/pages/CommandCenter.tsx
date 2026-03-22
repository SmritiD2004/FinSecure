import React from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, Badge } from "@/components/ui";
import { Activity, AlertTriangle, CheckCircle2, Users } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import { riskEvolutionData } from "@/lib/mock-data";
import { motion } from "framer-motion";

const kpis = [
  { title: "Total Users Monitored", value: "2,847", icon: Users, color: "text-primary", bg: "bg-primary/10" },
  { title: "Active Alerts", value: "23", icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
  { title: "High Risk Users", value: "8", icon: Activity, color: "text-warning", bg: "bg-warning/10" },
  { title: "Resolved Cases", value: "156", icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
];

const feed = [
  { id: 1, text: "Rajiv Mehta logged in at 02:14 AM — unusual time", severity: "high", time: "2m ago" },
  { id: 2, text: "Priya Sharma: Data download 4.2GB detected", severity: "medium", time: "15m ago" },
  { id: 3, text: "Sanjay Patel accessed 14 systems in 1 hour", severity: "medium", time: "42m ago" },
  { id: 4, text: "Vikram Singh: Login from unknown IP 103.45.67.89", severity: "low", time: "1h ago" },
  { id: 5, text: "Ananya Roy: Attempted privilege escalation", severity: "high", time: "2h ago" },
  { id: 6, text: "Deepak Gupta: Multiple failed login attempts", severity: "low", time: "3h ago" },
  { id: 7, text: "System baseline models updated successfully", severity: "info", time: "4h ago" },
];

export default function CommandCenter() {
  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Command Center</h1>
          <p className="text-muted-foreground mt-1">Live system overview and global threat posture</p>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, idx) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: idx * 0.1 }}
              key={kpi.title}
            >
              <Card className="card-hover">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{kpi.title}</p>
                    <h3 className="text-3xl font-display font-bold mt-2">{kpi.value}</h3>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${kpi.bg}`}>
                    <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 flex flex-col shadow-sm border-border/50">
            <CardHeader>
              <CardTitle>System Risk Evolution (Last 24 Hours)</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={riskEvolutionData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="risk" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: 'hsl(var(--primary))', stroke: 'white', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="flex flex-col shadow-sm border-border/50">
            <CardHeader className="text-center pb-0">
              <CardTitle>Global Risk Index</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col items-center justify-center relative min-h-[300px]">
              <div className="absolute inset-0 flex items-center justify-center flex-col pt-4">
                <span className="text-5xl font-display font-bold text-foreground">67</span>
                <span className="text-sm font-medium text-warning mt-1">Elevated Risk</span>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart 
                  cx="50%" cy="50%" 
                  innerRadius="70%" outerRadius="100%" 
                  barSize={16} data={[{ name: 'Risk', value: 67, fill: 'hsl(var(--warning))' }]}
                  startAngle={210} endAngle={-30}
                >
                  <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                  <RadialBar background={{ fill: 'hsl(var(--secondary))' }} dataKey="value" cornerRadius={8} />
                </RadialBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Activity Feed */}
        <Card className="shadow-sm border-border/50">
          <CardHeader className="border-b border-border/50">
            <CardTitle>Live Activity Feed</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border/50">
              {feed.map((item) => (
                <div key={item.id} className="p-4 flex items-start gap-4 hover:bg-secondary/30 transition-colors">
                  <div className="mt-1">
                    <span className={`w-3 h-3 rounded-full block ${
                      item.severity === 'high' ? 'bg-destructive shadow-[0_0_8px_rgba(192,57,43,0.6)]' :
                      item.severity === 'medium' ? 'bg-warning shadow-[0_0_8px_rgba(230,126,34,0.6)]' :
                      item.severity === 'low' ? 'bg-success' : 'bg-primary'
                    }`}></span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{item.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.time}</p>
                  </div>
                  <Badge variant={
                    item.severity === 'high' ? 'destructive' :
                    item.severity === 'medium' ? 'warning' :
                    item.severity === 'low' ? 'success' : 'secondary'
                  } className="capitalize">
                    {item.severity}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
