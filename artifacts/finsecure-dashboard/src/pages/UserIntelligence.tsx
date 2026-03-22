import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, Badge, Button, Dialog, Input } from "@/components/ui";
import { mockUsers, getRiskColor, getStatusColor, UserData } from "@/lib/mock-data";
import { Search, Filter, ArrowRight, ShieldAlert, Shield, ShieldQuestion } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const radarData = [
  { subject: 'Login Times', A: 95, fullMark: 100 },
  { subject: 'Access Count', A: 88, fullMark: 100 },
  { subject: 'Data Volume', A: 99, fullMark: 100 },
  { subject: 'System Jumps', A: 75, fullMark: 100 },
  { subject: 'Privilege Use', A: 40, fullMark: 100 },
  { subject: 'Time Anomaly', A: 85, fullMark: 100 },
];

const shapData = [
  { name: 'Login at 2AM', impact: 35 },
  { name: 'Data 4.2GB', impact: 28 },
  { name: '14 Systems', impact: 22 },
];

export default function UserIntelligence() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);

  const filteredUsers = mockUsers.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">User Intelligence</h1>
            <p className="text-muted-foreground mt-1">Behavioral cohort analysis and individual risk profiling</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search employees..." 
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" /> Filters
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden border-border/50 shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/50 text-muted-foreground text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Employee</th>
                  <th className="px-6 py-4">Role & Dept</th>
                  <th className="px-6 py-4">Cohort Cluster</th>
                  <th className="px-6 py-4">Risk Score</th>
                  <th className="px-6 py-4">Intent</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filteredUsers.map((user) => (
                  <tr 
                    key={user.id} 
                    className="bg-card hover:bg-secondary/30 transition-colors cursor-pointer group"
                    onClick={() => setSelectedUser(user)}
                  >
                    <td className="px-6 py-4 font-medium flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                        {user.avatar}
                      </div>
                      <span className="group-hover:text-primary transition-colors">{user.name}</span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">
                      <div className="text-foreground">{user.role}</div>
                      <div className="text-xs">{user.department}</div>
                    </td>
                    <td className="px-6 py-4">{user.cohort}</td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-bold border ${getRiskColor(user.riskScore)}`}>
                        {user.riskScore}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={getStatusColor(user.intent)}>{user.intent}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                        View <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <Dialog open={!!selectedUser} onOpenChange={(open) => !open && setSelectedUser(null)}>
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-start justify-between border-b border-border/50 pb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center font-display font-bold text-2xl">
                  {selectedUser.avatar}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{selectedUser.name}</h2>
                  <p className="text-muted-foreground">{selectedUser.role} • {selectedUser.department}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={getStatusColor(selectedUser.intent)}>
                      {selectedUser.intent === 'Malicious' ? <ShieldAlert className="w-3 h-3 mr-1" /> :
                       selectedUser.intent === 'Suspicious' ? <ShieldQuestion className="w-3 h-3 mr-1" /> :
                       <Shield className="w-3 h-3 mr-1" />}
                      {selectedUser.intent} Intent
                    </Badge>
                    <Badge variant="outline" className="text-destructive border-destructive/20 bg-destructive/5">
                      Time-to-Threat: Likely in 3 days
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Risk Score</span>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-display font-bold border-4 ${getRiskColor(selectedUser.riskScore)}`}>
                  {selectedUser.riskScore}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="shadow-none border-border/50">
                <CardContent className="p-4 pt-6 flex flex-col h-full">
                  <h4 className="font-semibold text-sm mb-4">Behavioral Anomaly Radar</h4>
                  <div className="flex-1 min-h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="hsl(var(--border))" />
                        <PolarAngleAxis dataKey="subject" tick={{fontSize: 10, fill: 'hsl(var(--muted-foreground))'}} />
                        <Radar name="Anomaly" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.2} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-none border-border/50">
                <CardContent className="p-4 pt-6 flex flex-col h-full">
                  <h4 className="font-semibold text-sm mb-4">Top Risk Factors (SHAP Values)</h4>
                  <div className="flex-1 min-h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart layout="vertical" data={shapData} margin={{top: 5, right: 20, left: 20, bottom: 5}}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="hsl(var(--border))" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: 'hsl(var(--foreground))'}} width={100} />
                        <Tooltip cursor={{fill: 'hsl(var(--secondary))'}} contentStyle={{borderRadius: '8px'}} />
                        <Bar dataKey="impact" fill="hsl(var(--destructive))" radius={[0, 4, 4, 0]} barSize={20} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-4">
              <h4 className="font-semibold text-destructive flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4" /> Why Flagged?
              </h4>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0"></div>
                  <span><strong>Login at 2AM</strong> — 23x above baseline for peer group (Cluster B).</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0"></div>
                  <span><strong>Accessed 14 systems</strong> — usual baseline is 3 systems per session.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive mt-1.5 flex-shrink-0"></div>
                  <span><strong>Data download 4.2GB</strong> — normal daily average is 180MB.</span>
                </li>
              </ul>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => setSelectedUser(null)}>Monitor</Button>
              <Button variant="secondary">Restrict Access</Button>
              <Button variant="destructive">Escalate to SAR</Button>
            </div>
          </div>
        )}
      </Dialog>
    </AppLayout>
  );
}
