import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/layout";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/dashboard";
import Deployments from "@/pages/deployments";
import Incidents from "@/pages/incidents";
import Devices from "@/pages/devices";
import Testers from "@/pages/testers";
import Sessions from "@/pages/sessions";
import Environments from "@/pages/environments";
import Feedback from "@/pages/feedback";
import Readiness from "@/pages/readiness";
import Diagnostics from "@/pages/diagnostics";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/deployments" component={Deployments} />
        <Route path="/incidents" component={Incidents} />
        <Route path="/devices" component={Devices} />
        <Route path="/testers" component={Testers} />
        <Route path="/sessions" component={Sessions} />
        <Route path="/environments" component={Environments} />
        <Route path="/feedback" component={Feedback} />
        <Route path="/readiness" component={Readiness} />
        <Route path="/diagnostics" component={Diagnostics} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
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
