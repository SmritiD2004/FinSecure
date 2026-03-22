import React, { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Badge, Button, Dialog } from "@/components/ui";
import { getRiskColor, getStatusColor, UserData, mockUsers } from "@/lib/mock-data";
import { FileSearch, MoreHorizontal, Calendar, Clock, AlertCircle } from "lucide-react";

interface Case {
  id: string;
  status: "Open" | "In Progress" | "Confirmed" | "Dismissed";
  date: string;
  reason: string;
  user: UserData;
}

const generateCases = (): Case[] => {
  return [
    { id: "CASE-2024-001", status: "Open", date: "Oct 24", reason: "Anomalous download behavior", user: mockUsers[0] },
    { id: "CASE-2024-002", status: "Open", date: "Oct 25", reason: "Multiple system access off-hours", user: mockUsers[1] },
    { id: "CASE-2024-003", status: "In Progress", date: "Oct 22", reason: "Privilege escalation attempt", user: mockUsers[5] },
    { id: "CASE-2024-004", status: "In Progress", date: "Oct 21", reason: "Data exfiltration pattern", user: mockUsers[9] },
    { id: "CASE-2024-005", status: "Confirmed", date: "Oct 15", reason: "Confirmed insider threat (Data Selling)", user: mockUsers[13] },
    { id: "CASE-2024-006", status: "Dismissed", date: "Oct 10", reason: "Approved bulk download", user: mockUsers[4] },
  ];
};

export default function Investigations() {
  const [cases] = useState<Case[]>(generateCases());
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);

  const columns = [
    { id: "Open", label: "Open", color: "bg-blue-500", cases: cases.filter(c => c.status === "Open") },
    { id: "In Progress", label: "In Progress", color: "bg-warning", cases: cases.filter(c => c.status === "In Progress") },
    { id: "Confirmed", label: "Confirmed", color: "bg-destructive", cases: cases.filter(c => c.status === "Confirmed") },
    { id: "Dismissed", label: "Dismissed", color: "bg-muted-foreground", cases: cases.filter(c => c.status === "Dismissed") },
  ];

  return (
    <AppLayout>
      <div className="flex flex-col h-full gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
              Investigations
              <Badge className="bg-primary/10 text-primary border-primary/20 text-sm">{cases.length} Active</Badge>
            </h1>
            <p className="text-muted-foreground mt-1">Manage and track active security incidents</p>
          </div>
          <Button>Create New Case</Button>
        </div>

        <div className="flex-1 overflow-x-auto pb-4">
          <div className="flex gap-6 min-w-max h-full">
            {columns.map((col) => (
              <div key={col.id} className="w-80 flex flex-col bg-secondary/30 rounded-2xl border border-border/50">
                <div className="p-4 flex items-center justify-between border-b border-border/50">
                  <h3 className="font-semibold text-foreground flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${col.color}`}></span>
                    {col.label}
                  </h3>
                  <Badge variant="outline" className="bg-background">{col.cases.length}</Badge>
                </div>
                
                <div className="flex-1 p-3 overflow-y-auto space-y-3">
                  {col.cases.map(c => (
                    <div 
                      key={c.id} 
                      className="bg-card border border-border rounded-xl p-4 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group"
                      onClick={() => setSelectedCase(c)}
                    >
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-mono font-medium text-muted-foreground">{c.id}</span>
                        <button className="text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-foreground">
                          {c.user.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate text-foreground">{c.user.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{c.user.department}</p>
                        </div>
                        <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold ${getRiskColor(c.user.riskScore)}`}>
                          {c.user.riskScore}
                        </div>
                      </div>
                      
                      <p className="text-sm text-foreground mb-4 line-clamp-2">{c.reason}</p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/50 pt-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" /> {c.date}
                        </div>
                        <Badge className={`${getStatusColor(c.user.intent)} text-[10px] px-1.5 py-0`}>
                          {c.user.intent}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Dialog open={!!selectedCase} onOpenChange={(open) => !open && setSelectedCase(null)}>
        {selectedCase && (
          <div className="space-y-6">
            <div className="border-b border-border/50 pb-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono mb-2">
                <FileSearch className="w-4 h-4" /> {selectedCase.id}
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-4">{selectedCase.reason}</h2>
              
              <div className="flex items-center justify-between bg-secondary/50 p-4 rounded-xl border border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {selectedCase.user.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{selectedCase.user.name}</p>
                    <p className="text-xs text-muted-foreground">{selectedCase.user.role} • {selectedCase.user.department}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full border font-bold ${getRiskColor(selectedCase.user.riskScore)}`}>
                  Risk: {selectedCase.user.riskScore}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Event Timeline</h3>
              <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {[
                  { day: "Day 1", time: "09:00", text: "Normal login pattern observed" },
                  { day: "Day 5", time: "23:45", text: "First anomalous login outside working hours" },
                  { day: "Day 6", time: "02:14", text: "Extensive lateral movement (14 internal systems accessed)" },
                  { day: "Day 6", time: "02:17", text: "4.2GB data download initiated from Customer DB", alert: true }
                ].map((event, i) => (
                  <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-secondary text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      {event.alert ? <AlertCircle className="w-4 h-4 text-destructive" /> : <Clock className="w-4 h-4" />}
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border/50 bg-card shadow-sm">
                      <div className="flex items-center justify-between space-x-2 mb-1">
                        <div className={`font-bold text-sm ${event.alert ? 'text-destructive' : 'text-foreground'}`}>{event.day}</div>
                        <time className="text-xs text-muted-foreground">{event.time}</time>
                      </div>
                      <div className="text-sm text-muted-foreground">{event.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
              <Button variant="outline">Monitor</Button>
              <Button variant="secondary">Restrict Access</Button>
              <Button variant="destructive">Confirm Fraud</Button>
            </div>
          </div>
        )}
      </Dialog>
    </AppLayout>
  );
}
