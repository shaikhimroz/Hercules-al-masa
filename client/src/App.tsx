import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AppLayout } from "@/components/AppLayout";
import NotFound from "@/pages/not-found";
import FacilityOverview from "@/pages/FacilityOverview";
import ProcessFlow from "@/pages/ProcessFlow";
import WaterQuality from "@/pages/WaterQuality";
import EnergyMonitoring from "@/pages/EnergyMonitoring";
import Maintenance from "@/pages/Maintenance";
import ChemicalDosing from "@/pages/ChemicalDosing";

// Hercules SFMS Core System Pages
import { Dashboard as WaterDashboard } from "./pages/hercules-sfms/Dashboard";
import { Admin } from "./pages/hercules-sfms/Admin";
import { PLCReports } from "./pages/hercules-sfms/PLCReports";
import PLCConfiguration from "./pages/hercules-sfms/PLCConfiguration";
import HistoricalCalendar from "./pages/hercules-sfms/HistoricalCalendar";

function Router() {
  return (
    <Switch>
      {/* Hercules SFMS Core System Routes */}
      <Route path="/" component={WaterDashboard} />
      <Route path="/dashboard" component={WaterDashboard} />
      <Route path="/historical-reports" component={PLCReports} />
      <Route path="/historical-calendar" component={HistoricalCalendar} />
      <Route path="/plc-configuration" component={PLCConfiguration} />
      <Route path="/admin" component={Admin} />
      
      {/* Legacy routes redirect to core components */}
      <Route path="/plc-reports" component={() => { window.location.href = '/historical-reports'; return null; }} />
      <Route path="/water-system" component={() => { window.location.href = '/dashboard'; return null; }} />
      <Route path="/water-system/dashboard" component={() => { window.location.href = '/dashboard'; return null; }} />
      <Route path="/water-system/admin" component={() => { window.location.href = '/admin'; return null; }} />
      <Route path="/water-system/plc-reports" component={() => { window.location.href = '/historical-reports'; return null; }} />
      
      {/* Legacy Hercules facility routes - kept for existing facility functionality */}
      <Route path="/facility/:id">
        <AppLayout>
          <Switch>
            <Route path="/facility/:id/overview" component={FacilityOverview} />
            <Route path="/facility/:id/process" component={ProcessFlow} />
            <Route path="/facility/:id/quality" component={WaterQuality} />
            <Route path="/facility/:id/energy" component={EnergyMonitoring} />
            <Route path="/facility/:id/maintenance" component={Maintenance} />
            <Route path="/facility/:id/chemical" component={ChemicalDosing} />
            <Route component={NotFound} />
          </Switch>
        </AppLayout>
      </Route>
      
      {/* Catch all - redirect to dashboard */}
      <Route component={() => { window.location.href = '/dashboard'; return null; }} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
