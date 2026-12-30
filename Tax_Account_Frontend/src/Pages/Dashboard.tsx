import { Fragment } from "react";
import { useLocation, useNavigate, useParams, Outlet } from "react-router-dom";

import {
  Breadcrumb,
  BreadcrumbButton,
  BreadcrumbDivider,
  BreadcrumbItem,
} from "@fluentui/react-components";

import TaxReturnsDashboard from "../Components/Dashboard/TaxReturnsDashboard";
import ClientTaxReturns from "../Components/Dashboard/ClientTaxReturns";
import Navbar from "../Components/Dashboard/Navbar";
import Sidebar from "../Components/Dashboard/Sidebar";
import Clients from "./Clients";

import { getLoggedInUser } from "../Services/SA100/AuthService";
import "../styles/Dashboard.css";

const ROUTES: Record<string, string> = {
  Dashboard: "/Dashboard",
  Clients: "/Dashboard/BusinessClients",
  "Tax & Account": "/Dashboard/TaxandAccount",
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const { businessId, returnId, clientId } = useParams<{
    businessId: string;
    returnId: string;
    clientId: string;
  }>();

  const currentPath = pathname.toLowerCase();

  // Identify the current page
  const isDashboardPage = currentPath === "/dashboard";

  const isTaxAccountPage =
    currentPath === "/dashboard/taxandaccount";

  const isBusinessClientsPage =
    currentPath === "/dashboard/businessclients";

  const isClientTaxReturnsPage =
    currentPath.startsWith("/dashboard/clients/business/") &&
    currentPath.endsWith("/tax-returns") &&
    Boolean(clientId);

  const isClientProfilePage =
    currentPath.startsWith("/dashboard/clients/business/") &&
    !isClientTaxReturnsPage;

  // Check the Tax & Account client flow
  const isTaxAccountClientFlow =
    currentPath.startsWith("/dashboard/taxandaccount/") &&
    Boolean(businessId);

  const isExistingTaxReturnsPage =
    isTaxAccountClientFlow && !returnId;

  // Get the logged-in user's details
  const user = getLoggedInUser();

  const userName = user?.fullName || "User";

  const role = user?.role || "";

  // Check user access
  const hasClientAccess =
    role === "Admin" || role === "Client";

  // Set the active sidebar item
  const activeItem = isTaxAccountClientFlow
    ? "Tax Returns (Active)"
    : isBusinessClientsPage ||
        isClientProfilePage ||
        isClientTaxReturnsPage
      ? "Clients"
      : "Dashboard";

  // Set the sidebar mode
  const sidebarMode = isTaxAccountClientFlow
    ? "tax-account-client"
    : isTaxAccountPage || isClientTaxReturnsPage
      ? "tax-account"
      : "general";

  // Handle sidebar navigation
  const handleNavigate = (item: string) => {
    if (isTaxAccountClientFlow) {
      if (item === "Tax Returns" && businessId) {
        navigate(`/Dashboard/TaxandAccount/${businessId}`);
        return;
      }

      if (item === "Clients") {
        navigate(ROUTES["Tax & Account"]);
        return;
      }

      if (item === "Dashboard") {
        navigate(ROUTES.Dashboard);
        return;
      }
    }

    const route = ROUTES[item];

    if (route) {
      navigate(route);
    }
  };

  // Handle app switching
  const handleAppChange = (app: string) => {
    if (
      app === "Tax & Account" ||
      app === "Tax & Accounts"
    ) {
      if (
        clientId &&
        (isClientProfilePage || isClientTaxReturnsPage)
      ) {
        navigate(
          `/Dashboard/Clients/business/${clientId}/tax-returns`
        );
        return;
      }

      navigate(ROUTES["Tax & Account"]);
      return;
    }

    handleNavigate(app);
  };

  // Build breadcrumb items
  const getBreadcrumbItems = () => {
    const items = [
      {
        label: "Home",
        path: ROUTES.Dashboard,
      },
    ];

    if (isClientTaxReturnsPage) {
      items.push({
        label: "Clients",
        path: ROUTES.Clients,
      });

      items.push({
        label: "Client Profile",
        path: `/Dashboard/Clients/business/${clientId}`,
      });

      items.push({
        label: "Tax Returns",
        path: pathname,
      });
    } else if (
      isBusinessClientsPage ||
      isClientProfilePage
    ) {
      items.push({
        label: "Clients",
        path: ROUTES.Clients,
      });

      if (isClientProfilePage) {
        items.push({
          label: "Client Profile",
          path: pathname,
        });
      }
    } else if (
      isTaxAccountPage ||
      isTaxAccountClientFlow
    ) {
      items.push({
        label: "Tax & Accounts",
        path: ROUTES["Tax & Account"],
      });

      if (isTaxAccountClientFlow) {
        items.push({
          label: "Tax Returns",
          path: pathname,
        });
      }
    }

    return items;
  };

  const breadcrumbItems = getBreadcrumbItems();

  // Render the dashboard layout
  return (
    <div className="dashboard-layout">
      <Navbar
        userName={userName}
        onAppChange={handleAppChange}
      />

      <div className="dashboard-body">
        <Sidebar
          activeItem={activeItem}
          onNavigate={handleNavigate}
          role={role}
          mode={sidebarMode}
        />

        <main className="dashboard-content">

          {/* Updated Breadcrumb */}
          <Breadcrumb aria-label="Breadcrumb navigation">
            {breadcrumbItems.map((item, index) => {
              const isLast =
                index === breadcrumbItems.length - 1;

              return (
                <Fragment key={`${item.path}-${index}`}>

                  {/* Divider is outside BreadcrumbItem */}
                  {index > 0 && <BreadcrumbDivider />}

                  <BreadcrumbItem>
                    <BreadcrumbButton
                      current={isLast}
                      onClick={() =>
                        !isLast && navigate(item.path)
                      }
                    >
                      {item.label}
                    </BreadcrumbButton>
                  </BreadcrumbItem>

                </Fragment>
              );
            })}
          </Breadcrumb>

          {/* Page content */}
          {returnId ? (
            <Outlet />
          ) : isClientTaxReturnsPage ? (
            <ClientTaxReturns />
          ) : clientId ? (
            <Clients />
          ) : isExistingTaxReturnsPage ? (
            <TaxReturnsDashboard />
          ) : hasClientAccess && isBusinessClientsPage ? (
            <Clients />
          ) : hasClientAccess && isTaxAccountPage ? (
            <Clients openProfileOnClick={false} />
          ) : isDashboardPage ? (
            <h2>Welcome, {userName}</h2>
          ) : (
            <h2>Welcome, {userName}</h2>
          )}

        </main>
      </div>
    </div>
  );
};

export default Dashboard;