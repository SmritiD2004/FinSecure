import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import CommandCenter from "@/pages/CommandCenter";
import UserIntelligence from "@/pages/UserIntelligence";
import Investigations from "@/pages/Investigations";
import NetworkGraph from "@/pages/NetworkGraph";
import AICopilot from "@/pages/AICopilot";
import SARGenerator from "@/pages/SARGenerator";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={CommandCenter} />
      <Route path="/user-intelligence" component={UserIntelligence} />
      <Route path="/investigations" component={Investigations} />
      <Route path="/network-graph" component={NetworkGraph} />
      <Route path="/ai-copilot" component={AICopilot} />
      <Route path="/sar-generator" component={SARGenerator} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
