import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/AppLayout";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import WidgetDashboard from "@/pages/WidgetDashboard";
import { DashboardEditorPage } from "@/pages/DashboardEditorPage";
import { EnhancedDashboardPage } from "@/pages/EnhancedDashboardPage";
import FacilityOverview from "@/pages/FacilityOverview";
import ProcessFlow from "@/pages/ProcessFlow";
import WaterQuality from "@/pages/WaterQuality";
import EnergyMonitoring from "@/pages/EnergyMonitoring";
import Maintenance from "@/pages/Maintenance";
import ChemicalDosing from "@/pages/ChemicalDosing";

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/widgets" component={WidgetDashboard} />
        <Route path="/dashboard-editor" component={DashboardEditorPage} />
        <Route path="/enhanced-dashboard" component={EnhancedDashboardPage} />
        <Route path="/facility/:id/overview" component={FacilityOverview} />
        <Route path="/facility/:id/process" component={ProcessFlow} />
        <Route path="/facility/:id/quality" component={WaterQuality} />
        <Route path="/facility/:id/energy" component={EnergyMonitoring} />
        <Route path="/facility/:id/maintenance" component={Maintenance} />
        <Route path="/facility/:id/chemical" component={ChemicalDosing} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
