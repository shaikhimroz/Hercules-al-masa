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
import Material from "./pages/water-system/Material";
import { Microdosing } from "./pages/water-system/Microdosing";
import Storage from "./pages/water-system/Storage";
import Production from "./pages/water-system/Production";
import { Recipes } from "./pages/water-system/Recipes";
import RFID from "./pages/water-system/RFID";
import { Weighbridge } from "./pages/water-system/Weighbridge";
import { TruckManagement } from "./pages/water-system/TruckManagement";
import { Alarms } from "./pages/water-system/Alarms";
import { Admin } from "./pages/water-system/Admin";
import { Engineering } from "./pages/water-system/Engineering";
import { PLCReports } from "./pages/water-system/PLCReports";
import PredictiveMaintenance from "./pages/water-system/PredictiveMaintenance";

function Router() {
  return (
    <Switch>
      {/* Main FSmart Factory Management System Routes */}
      <Route path="/" component={WaterDashboard} />
      <Route path="/dashboard" component={WaterDashboard} />
      <Route path="/material" component={Material} />
      <Route path="/microdosing" component={Microdosing} />
      <Route path="/storage" component={Storage} />
      <Route path="/production" component={Production} />
      <Route path="/recipes" component={Recipes} />
      <Route path="/rfid" component={RFID} />
      <Route path="/weighbridge" component={Weighbridge} />
      <Route path="/truck-management" component={TruckManagement} />
      <Route path="/alarms" component={Alarms} />
      <Route path="/admin" component={Admin} />
      <Route path="/engineering" component={Engineering} />
      <Route path="/plc-reports" component={PLCReports} />
      <Route path="/predictive-maintenance" component={PredictiveMaintenance} />
      
      {/* Legacy water-system routes redirect to clean URLs */}
      <Route path="/water-system" component={() => { window.location.href = '/dashboard'; return null; }} />
      <Route path="/water-system/dashboard" component={() => { window.location.href = '/dashboard'; return null; }} />
      <Route path="/water-system/material" component={() => { window.location.href = '/material'; return null; }} />
      <Route path="/water-system/microdosing" component={() => { window.location.href = '/microdosing'; return null; }} />
      <Route path="/water-system/storage" component={() => { window.location.href = '/storage'; return null; }} />
      <Route path="/water-system/production" component={() => { window.location.href = '/production'; return null; }} />
      <Route path="/water-system/orders" component={() => { window.location.href = '/recipes'; return null; }} />
      <Route path="/orders" component={() => { window.location.href = '/recipes'; return null; }} />
      <Route path="/water-system/rfid" component={() => { window.location.href = '/rfid'; return null; }} />
      <Route path="/water-system/weighbridge" component={() => { window.location.href = '/weighbridge'; return null; }} />
      <Route path="/water-system/alarms" component={() => { window.location.href = '/alarms'; return null; }} />
      <Route path="/water-system/admin" component={() => { window.location.href = '/admin'; return null; }} />
      <Route path="/water-system/engineering" component={() => { window.location.href = '/engineering'; return null; }} />
      <Route path="/water-system/plc-reports" component={() => { window.location.href = '/plc-reports'; return null; }} />
      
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
