import { Toaster } from "@/components/ui/sonner";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { FloatingWhatsApp } from "./components/layout/FloatingWhatsApp";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { AccessoriesPage } from "./pages/AccessoriesPage";
import { AudioPage } from "./pages/AudioPage";
import { DashboardPage } from "./pages/DashboardPage";
import { HomePage } from "./pages/HomePage";
import { IPhonePage } from "./pages/IPhonePage";
import { LoginPage } from "./pages/LoginPage";
import { PartnerPage } from "./pages/PartnerPage";
import { SmartphonesPage } from "./pages/SmartphonesPage";
import { StudioPage } from "./pages/StudioPage";
import { SupportPage } from "./pages/SupportPage";

// Re-export for use in other components
export { Link, useNavigate, useLocation };

// Layout wrapper component
function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-obsidian">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
      <FloatingWhatsApp />
      <Toaster position="top-center" richColors />
    </div>
  );
}

// Route tree
const rootRoute = createRootRoute({ component: RootLayout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const iphonesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/iphones",
  component: IPhonePage,
});

const smartphonesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/smartphones",
  component: SmartphonesPage,
});

const audioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/audio",
  component: AudioPage,
});

const accessoriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/accessories",
  component: AccessoriesPage,
});

const studioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/studio",
  component: StudioPage,
});

const partnerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/partner",
  component: PartnerPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: LoginPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const supportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/support",
  component: SupportPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  iphonesRoute,
  smartphonesRoute,
  audioRoute,
  accessoriesRoute,
  studioRoute,
  partnerRoute,
  loginRoute,
  dashboardRoute,
  supportRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
