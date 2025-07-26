import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AppLayout } from "@/components/AppLayout";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import WidgetDashboard from "@/pages/WidgetDashboard";
import { DashboardEditorPage } from "@/pages/DashboardEditorPage";
import FacilityOverview from "@/pages/FacilityOverview";
import ProcessFlow from "@/pages/ProcessFlow";
import WaterQuality from "@/pages/WaterQuality";
import EnergyMonitoring from "@/pages/EnergyMonitoring";
import Maintenance from "@/pages/Maintenance";
import ChemicalDosing from "@/pages/ChemicalDosing";

// Water System Pages
import { Dashboard as WaterDashboard } from "./pages/water-system/Dashboard";
import { Material } from "./pages/water-system/Material";
import { Storage } from "./pages/water-system/Storage";
import { Production } from "./pages/water-system/Production";
import { Orders } from "./pages/water-system/Orders";
import { RFID } from "./pages/water-system/RFID";
import { Weighbridge } from "./pages/water-system/Weighbridge";
import { Alarms } from "./pages/water-system/Alarms";
import { Reports } from "./pages/water-system/Reports";
import { Engineering } from "./pages/water-system/Engineering";
import { PLCReports } from "./pages/water-system/PLCReports";

function Router() {
  return (
    <Switch>
      {/* Water System Routes - Full-screen layouts without AppLayout */}
      <Route path="/water-system" component={WaterDashboard} />
      <Route path="/water-system/dashboard" component={WaterDashboard} />
      <Route path="/water-system/material" component={Material} />
      <Route path="/water-system/storage" component={Storage} />
      <Route path="/water-system/production" component={Production} />
      <Route path="/water-system/orders" component={Orders} />
      <Route path="/water-system/rfid" component={RFID} />
      <Route path="/water-system/weighbridge" component={Weighbridge} />
      <Route path="/water-system/alarms" component={Alarms} />
      <Route path="/water-system/reports" component={Reports} />
      <Route path="/water-system/engineering" component={Engineering} />
      <Route path="/water-system/plc-reports" component={PLCReports} />
      
      {/* Original Hercules Routes with AppLayout */}
      <Route path="/">
        <AppLayout>
          <Switch>
            <Route path="/" component={Dashboard} />
            <Route path="/widgets" component={WidgetDashboard} />
            <Route path="/dashboard-editor" component={DashboardEditorPage} />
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
