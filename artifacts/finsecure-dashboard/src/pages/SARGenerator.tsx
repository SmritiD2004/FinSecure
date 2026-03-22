import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from "@/components/ui";
import { mockUsers, getRiskColor } from "@/lib/mock-data";
import { FileDown, RefreshCw, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function SARGenerator() {
  const { toast } = useToast();
  const [selectedUserId, setSelectedUserId] = useState<string>("USR-001");
  const [isGenerating, setIsGenerating] = useState(false);
  
  const user = mockUsers.find(u => u.id === selectedUserId) || mockUsers[0];

  const handleRegenerate = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 1500);
  };

  const handleDownload = () => {
    toast({
      title: "SAR Report Exported",
      description: `Report for ${user.name} downloaded successfully as PDF.`,
      action: <CheckCircle2 className="text-success w-5 h-5" />
    });
  };

  return (
    <AppLayout>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold text-foreground">SAR Generator</h1>
          <p className="text-muted-foreground mt-1">Automated Suspicious Activity Report compilation</p>
        </div>

        <Card className="border-border/50 shadow-sm overflow-hidden">
          <div className="bg-secondary/50 p-6 border-b border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex-1">
              <label className="text-sm font-semibold text-muted-foreground mb-2 block">Select Case to Report</label>
              <select 
                className="w-full max-w-md h-10 px-3 rounded-lg border border-input bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
              >
                {mockUsers.filter(u => u.intent !== "Normal").map(u => (
                  <option key={u.id} value={u.id}>
                    CASE-2024-{u.id.split('-')[1]} • {u.name} ({u.intent})
                  </option>
                ))}
              </select>
            </div>
            <Button onClick={handleDownload} size="lg" className="shrink-0 gap-2 font-semibold">
              <FileDown className="w-5 h-5" /> Download SAR (PDF)
            </Button>
          </div>

          <div className="p-8 bg-card flex flex-col gap-8">
            <div className="text-center pb-6 border-b border-border/50">
              <h2 className="text-2xl font-display font-bold uppercase tracking-widest text-foreground">Suspicious Activity Report</h2>
              <p className="text-muted-foreground mt-2 font-mono text-sm">Ref: FS-SAR-2024-{Math.floor(Math.random()*10000)} • Date: {new Date().toLocaleDateString()}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-border/50 pb-2">
                  <span className="w-6 h-6 rounded bg-primary text-primary-foreground text-xs flex items-center justify-center">1</span> 
                  Subject Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="grid grid-cols-3"><span className="text-muted-foreground">Name:</span> <span className="col-span-2 font-medium">{user.name}</span></div>
                  <div className="grid grid-cols-3"><span className="text-muted-foreground">Employee ID:</span> <span className="col-span-2 font-mono">{user.id}</span></div>
                  <div className="grid grid-cols-3"><span className="text-muted-foreground">Department:</span> <span className="col-span-2">{user.department}</span></div>
                  <div className="grid grid-cols-3"><span className="text-muted-foreground">Role:</span> <span className="col-span-2">{user.role}</span></div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-border/50 pb-2">
                  <span className="w-6 h-6 rounded bg-primary text-primary-foreground text-xs flex items-center justify-center">2</span> 
                  Risk Assessment
                </h3>
                <div className="flex items-center gap-6">
                  <div className={`w-20 h-20 rounded-full flex flex-col items-center justify-center border-4 ${getRiskColor(user.riskScore)}`}>
                    <span className="text-2xl font-bold font-display">{user.riskScore}</span>
                  </div>
                  <div>
                    <Badge className={user.intent === 'Malicious' ? 'bg-destructive' : 'bg-warning'}>{user.intent} Threat</Badge>
                    <p className="text-sm text-muted-foreground mt-2">Confidence Model: <span className="font-semibold text-foreground">94%</span></p>
                    <p className="text-sm text-muted-foreground">Primary Vector: Data Exfiltration</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2 border-b border-border/50 pb-2">
                <span className="w-6 h-6 rounded bg-primary text-primary-foreground text-xs flex items-center justify-center">3</span> 
                Event Timeline
              </h3>
              <table className="w-full text-sm">
                <thead className="bg-secondary/50 text-left">
                  <tr>
                    <th className="px-4 py-2 font-semibold text-muted-foreground rounded-l-lg">Time</th>
                    <th className="px-4 py-2 font-semibold text-muted-foreground">Activity Description</th>
                    <th className="px-4 py-2 font-semibold text-muted-foreground rounded-r-lg">Risk Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  <tr>
                    <td className="px-4 py-3 font-mono text-muted-foreground">09:00 AM</td>
                    <td className="px-4 py-3">Standard badge swipe & login</td>
                    <td className="px-4 py-3"><Badge variant="outline" className="text-success border-success/30">Low</Badge></td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-muted-foreground">02:14 AM</td>
                    <td className="px-4 py-3 font-medium">Off-hours remote VPN login established</td>
                    <td className="px-4 py-3"><Badge variant="outline" className="text-warning border-warning/30">High</Badge></td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-mono text-muted-foreground">02:17 AM</td>
                    <td className="px-4 py-3 font-medium text-destructive">Initiated 4.2GB bulk download from PII DB</td>
                    <td className="px-4 py-3"><Badge className="bg-destructive text-white">Critical</Badge></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 border-b border-border/50 pb-2">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <span className="w-6 h-6 rounded bg-primary text-primary-foreground text-xs flex items-center justify-center">4</span> 
                  AI Generated Narrative
                </h3>
                <Button variant="ghost" size="sm" onClick={handleRegenerate} disabled={isGenerating} className="text-muted-foreground hover:text-primary">
                  <RefreshCw className={`w-4 h-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                  Regenerate
                </Button>
              </div>
              <div className="bg-accent/30 border border-accent rounded-xl p-6 relative">
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center py-8 gap-4 text-muted-foreground">
                    <RefreshCw className="w-8 h-8 animate-spin" />
                    <p className="text-sm font-medium animate-pulse">Compiling forensic evidence...</p>
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                    This Suspicious Activity Report is filed concerning {user.name}, {user.role} in {user.department}. On {new Date().toLocaleDateString()}, the FinSecure Intelligence Platform detected significant behavioral anomalies generating a critical Risk Score of {user.riskScore}. 
                    <br/><br/>
                    The subject accessed the network via VPN at 02:14 AM, outside of established operational hours (baseline: 09:00-18:00). Subsequently, the subject navigated through 14 disparate internal systems within 47 minutes, indicative of network reconnaissance. At 02:17 AM, a bulk data transfer of 4.2GB was initiated from the Customer PII database. This data volume represents a 23-fold increase over the subject's 90-day daily average of 180MB. 
                    <br/><br/>
                    Given the combination of off-hours access, lateral movement, and substantial data exfiltration matching known malicious patterns, immediate restrictive action and further forensic investigation are advised.
                  </p>
                )}
              </div>
            </div>

          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
