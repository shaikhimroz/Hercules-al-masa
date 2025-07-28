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

// Water System Pages
import { Dashboard as WaterDashboard } from "./pages/water-system/Dashboard";
import { Material } from "./pages/water-system/Material";
import { Microdosing } from "./pages/water-system/Microdosing";
import { Storage } from "./pages/water-system/Storage";
import { Production } from "./pages/water-system/Production";
import { Orders } from "./pages/water-system/Orders";
import { RFID } from "./pages/water-system/RFID";
import { Weighbridge } from "./pages/water-system/Weighbridge";
import { Alarms } from "./pages/water-system/Alarms";
import { Admin } from "./pages/water-system/Admin";
import { Engineering } from "./pages/water-system/Engineering";
import { PLCReports } from "./pages/water-system/PLCReports";

function Router() {
  return (
    <Switch>
      {/* Redirect root to Fakieh water system */}
      <Route path="/" component={() => { window.location.href = '/water-system/dashboard'; return null; }} />
      
      {/* Water System Routes - Full-screen layouts without AppLayout */}
      <Route path="/water-system" component={WaterDashboard} />
      <Route path="/water-system/dashboard" component={WaterDashboard} />
      <Route path="/water-system/material" component={Material} />
      <Route path="/water-system/microdosing" component={Microdosing} />
      <Route path="/water-system/storage" component={Storage} />
      <Route path="/water-system/production" component={Production} />
      <Route path="/water-system/orders" component={Orders} />
      <Route path="/water-system/rfid" component={RFID} />
      <Route path="/water-system/weighbridge" component={Weighbridge} />
      <Route path="/water-system/alarms" component={Alarms} />
      <Route path="/water-system/admin" component={Admin} />
      <Route path="/water-system/engineering" component={Engineering} />
      <Route path="/water-system/plc-reports" component={PLCReports} />
      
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
      
      {/* Catch all - redirect to Fakieh */}
      <Route component={() => { window.location.href = '/water-system/dashboard'; return null; }} />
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
