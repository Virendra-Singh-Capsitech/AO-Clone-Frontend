
// import { useLocation, useNavigate, useParams, Outlet } from "react-router-dom";
// import {
//   Breadcrumb,
//   BreadcrumbButton,
//   BreadcrumbDivider,
//   BreadcrumbItem,
// } from "@fluentui/react-components";

// import TaxReturnsDashboard from "../Components/Dashboard/TaxReturnsDashboard";
// import Navbar from "../Components/Dashboard/Navbar";
// import Sidebar from "../Components/Dashboard/Sidebar";
// import Clients from "./Clients";

// import { getLoggedInUser } from "../Services/AuthService";
// import "../styles/Dashboard.css";

// const ROUTES: Record<string, string> = {
//   Dashboard: "/Dashboard",
//   Clients: "/Dashboard/BusinessClients",
//   "Tax & Account": "/Dashboard/TaxandAccount",
// };

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const { pathname } = useLocation();

//   const { businessId, returnId, clientId } = useParams<{
//     businessId: string;
//     returnId: string;
//     clientId: string;
//   }>();

//   const currentPath = pathname.toLowerCase();

//   const isDashboardPage = currentPath === "/dashboard";
//   const isTaxAccountPage = currentPath === "/dashboard/taxandaccount";
//   const isBusinessClientsPage = currentPath === "/dashboard/businessclients";
//   const isClientProfilePage = currentPath.startsWith(
//     "/dashboard/clients/business/"
//   );
//   const isClientDetailsPage = Boolean(businessId);

//   const user = getLoggedInUser();
//   const userName = user?.fullName || "User";
//   const role = user?.role || "Client";
//   const isAdmin = role === "Admin";

//   const activeItem =
//     isBusinessClientsPage || isClientProfilePage
//       ? "Clients"
//       : "Dashboard";

//   const handleNavigate = (item: string) => {
//     const route = ROUTES[item];
//     if (route) navigate(route);
//   };

//   const handleAppChange = (app: string) => {
//     if (app === "Tax & Account" || app === "Tax & Accounts") {
//       navigate(ROUTES["Tax & Account"]);
//       return;
//     }

//     handleNavigate(app);
//   };

//   const getBreadcrumbItems = () => {
//     const items = [{ label: "Home", path: ROUTES.Dashboard }];

//     if (isBusinessClientsPage || isClientProfilePage) {
//       items.push({
//         label: "Clients",
//         path: ROUTES.Clients,
//       });

//       if (isClientProfilePage) {
//         items.push({
//           label: "Client Profile",
//           path: pathname,
//         });
//       }
//     } else if (isTaxAccountPage || isClientDetailsPage) {
//       items.push({
//         label: "Tax & Accounts",
//         path: ROUTES["Tax & Account"],
//       });

//       if (isClientDetailsPage) {
//         items.push({
//           label: "Tax Returns",
//           path: pathname,
//         });
//       }
//     }

//     return items;
//   };

//   const breadcrumbItems = getBreadcrumbItems();

//   return (
//     <div className="dashboard-layout">
//       <Navbar
//         userName={userName}
//         onAppChange={handleAppChange}
//       />

//       <div className="dashboard-body">
//         <Sidebar
//           activeItem={activeItem}
//           onNavigate={handleNavigate}
//           role={role}
//         />

//         <main className="dashboard-content">
//           <Breadcrumb aria-label="Breadcrumb navigation">
//             {breadcrumbItems.map((item, index) => {
//               const isLast = index === breadcrumbItems.length - 1;

//               return (
//                 <BreadcrumbItem key={`${item.path}-${index}`}>
//                   {index > 0 && <BreadcrumbDivider />}

//                   <BreadcrumbButton
//                     current={isLast}
//                     onClick={() => !isLast && navigate(item.path)}
//                   >
//                     {item.label}
//                   </BreadcrumbButton>
//                 </BreadcrumbItem>
//               );
//             })}
//           </Breadcrumb>

//           {returnId ? (
//             <Outlet />
//           ) : clientId ? (
//             <Clients />
//           ) : isClientDetailsPage ? (
//             <TaxReturnsDashboard />
//           ) : isAdmin && isBusinessClientsPage ? (
//             <Clients />
//           ) : isAdmin && isTaxAccountPage ? (
//             <Clients openProfileOnClick={false} />
//           ) : isDashboardPage ? (
//             <h2>Welcome, {userName}</h2>
//           ) : (
//             <h2>Welcome, {userName}</h2>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

// import {
//   useLocation,
//   useNavigate,
//   useParams,
//   Outlet,
// } from "react-router-dom";

// import {
//   Breadcrumb,
//   BreadcrumbButton,
//   BreadcrumbDivider,
//   BreadcrumbItem,
// } from "@fluentui/react-components";

// import TaxReturnsDashboard from "../Components/Dashboard/TaxReturnsDashboard";
// import ClientTaxReturns from "../Components/Dashboard/ClientTaxReturns";
// import Navbar from "../Components/Dashboard/Navbar";
// import Sidebar from "../Components/Dashboard/Sidebar";
// import Clients from "./Clients";

// import { getLoggedInUser } from "../Services/AuthService";
// import "../styles/Dashboard.css";

// const ROUTES: Record<string, string> = {
//   Dashboard: "/Dashboard",
//   Clients: "/Dashboard/BusinessClients",
//   "Tax & Account": "/Dashboard/TaxandAccount",
// };

// const Dashboard = () => {
//   const navigate = useNavigate();
//   const { pathname } = useLocation();

//   const { businessId, returnId, clientId } = useParams<{
//     businessId: string;
//     returnId: string;
//     clientId: string;
//   }>();

//   const currentPath = pathname.toLowerCase();

//   // PAGE IDENTIFICATION

//   const isDashboardPage =
//     currentPath === "/dashboard";

//   const isTaxAccountPage =
//     currentPath === "/dashboard/taxandaccount";

//   const isBusinessClientsPage =
//     currentPath === "/dashboard/businessclients";

//   // NEW FLOW: CLIENT PROFILE -> TAX RETURNS
//   const isClientTaxReturnsPage =
//     /^\/dashboard\/clients\/business\/[^/]+\/tax-returns\/?$/.test(
//       currentPath
//     ) && Boolean(businessId);

//   // EXISTING CLIENT PROFILE
//   const isClientProfilePage =
//     currentPath.startsWith("/dashboard/clients/business/") &&
//     !isClientTaxReturnsPage;

//   // EXISTING TAX RETURNS DASHBOARD
//   const isExistingTaxReturnsPage =
//     /^\/dashboard\/taxandaccount\/[^/]+\/?$/.test(currentPath) &&
//     Boolean(businessId) &&
//     !returnId;

//   const user = getLoggedInUser();
//   const userName = user?.fullName || "User";
//   const role = user?.role || "Client";
//   const isAdmin = role === "Admin";

//   const activeItem =
//     isBusinessClientsPage ||
//     isClientProfilePage ||
//     isClientTaxReturnsPage
//       ? "Clients"
//       : "Dashboard";

//   // NAVIGATION

//   const handleNavigate = (item: string) => {
//     const route = ROUTES[item];

//     if (route) {
//       navigate(route);
//     }
//   };

//   const handleAppChange = (app: string) => {
//     if (app === "Tax & Account" || app === "Tax & Accounts") {
//       navigate(ROUTES["Tax & Account"]);
//       return;
//     }

//     handleNavigate(app);
//   };

//   // BREADCRUMBS

//   const getBreadcrumbItems = () => {
//     const items = [
//       {
//         label: "Home",
//         path: ROUTES.Dashboard,
//       },
//     ];

//     if (isClientTaxReturnsPage) {
//       items.push({
//         label: "Clients",
//         path: ROUTES.Clients,
//       });

//       items.push({
//         label: "Client Profile",
//         path: `/Dashboard/Clients/business/${businessId}`,
//       });

//       items.push({
//         label: "Tax Returns",
//         path: pathname,
//       });
//     } else if (
//       isBusinessClientsPage ||
//       isClientProfilePage
//     ) {
//       items.push({
//         label: "Clients",
//         path: ROUTES.Clients,
//       });

//       if (isClientProfilePage) {
//         items.push({
//           label: "Client Profile",
//           path: pathname,
//         });
//       }
//     } else if (
//       isTaxAccountPage ||
//       isExistingTaxReturnsPage
//     ) {
//       items.push({
//         label: "Tax & Accounts",
//         path: ROUTES["Tax & Account"],
//       });

//       if (isExistingTaxReturnsPage) {
//         items.push({
//           label: "Tax Returns",
//           path: pathname,
//         });
//       }
//     }

//     return items;
//   };

//   const breadcrumbItems = getBreadcrumbItems();

//   // UI

//   return (
//     <div className="dashboard-layout">
//       {/* EXISTING NAVBAR */}
//       <Navbar
//         userName={userName}
//         onAppChange={handleAppChange}
//       />

//       <div className="dashboard-body">
//         {/* EXISTING SIDEBAR */}
//         <Sidebar
//           activeItem={activeItem}
//           onNavigate={handleNavigate}
//           role={role}
//         />

//         <main className="dashboard-content">
//           {/* BREADCRUMBS */}
//           <Breadcrumb aria-label="Breadcrumb navigation">
//             {breadcrumbItems.map((item, index) => {
//               const isLast =
//                 index === breadcrumbItems.length - 1;

//               return (
//                 <BreadcrumbItem
//                   key={`${item.path}-${index}`}
//                 >
//                   {index > 0 && <BreadcrumbDivider />}

//                   <BreadcrumbButton
//                     current={isLast}
//                     onClick={() =>
//                       !isLast && navigate(item.path)
//                     }
//                   >
//                     {item.label}
//                   </BreadcrumbButton>
//                 </BreadcrumbItem>
//               );
//             })}
//           </Breadcrumb>

//           {/* PAGE CONTENT */}

//           {returnId ? (
//             // EXISTING SA100 RETURN
//             <Outlet />
//           ) : isClientTaxReturnsPage ? (
//             // NEW FLOW: BUSINESS PROFILE -> TAX RETURNS
//             <ClientTaxReturns />
//           ) : clientId ? (
//             // EXISTING CLIENT PROFILE
//             <Clients />
//           ) : isExistingTaxReturnsPage ? (
//             // EXISTING TAX & ACCOUNT FLOW
//             <TaxReturnsDashboard />
//           ) : isAdmin && isBusinessClientsPage ? (
//             // EXISTING CLIENTS LIST
//             <Clients />
//           ) : isAdmin && isTaxAccountPage ? (
//             // EXISTING TAX & ACCOUNT CLIENT LIST
//             <Clients openProfileOnClick={false} />
//           ) : isDashboardPage ? (
//             <h2>Welcome, {userName}</h2>
//           ) : (
//             <h2>Welcome, {userName}</h2>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;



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

import { getLoggedInUser } from "../Services/AuthService";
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

  // PAGE IDENTIFICATION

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

  // ORIGINAL TAX & ACCOUNT BUSINESS FLOW
  const isTaxAccountClientFlow =
    currentPath.startsWith("/dashboard/taxandaccount/") &&
    Boolean(businessId);

  const isExistingTaxReturnsPage =
    isTaxAccountClientFlow && !returnId;

  // USER INFORMATION

  const user = getLoggedInUser();
  const userName = user?.fullName || "User";
  const role = user?.role || "Client";
  const isAdmin = role === "Admin";

  // SIDEBAR ACTIVE ITEM

  const activeItem = isTaxAccountClientFlow
    ? "Tax Returns (Active)"
    : isBusinessClientsPage ||
        isClientProfilePage ||
        isClientTaxReturnsPage
      ? "Clients"
      : "Dashboard";

  // SIDEBAR MODE

  const sidebarMode =
    isTaxAccountClientFlow
      ? "tax-account-client"
      : isTaxAccountPage || isClientTaxReturnsPage
        ? "tax-account"
        : "general";

  // NAVIGATION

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

  if (route) navigate(route);
};


  const handleAppChange = (app: string) => {
    if (app === "Tax & Account" || app === "Tax & Accounts") {
      if (clientId && (isClientProfilePage || isClientTaxReturnsPage)) {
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

  // BREADCRUMBS

  const getBreadcrumbItems = () => {
    const items = [{ label: "Home", path: ROUTES.Dashboard }];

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
    } else if (isBusinessClientsPage || isClientProfilePage) {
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
          <Breadcrumb aria-label="Breadcrumb navigation">
            {breadcrumbItems.map((item, index) => {
              const isLast = index === breadcrumbItems.length - 1;

              return (
                <BreadcrumbItem key={`${item.path}-${index}`}>
                  {index > 0 && <BreadcrumbDivider />}

                  <BreadcrumbButton
                    current={isLast}
                    onClick={() => !isLast && navigate(item.path)}
                  >
                    {item.label}
                  </BreadcrumbButton>
                </BreadcrumbItem>
              );
            })}
          </Breadcrumb>

          {/* PAGE CONTENT */}

          {returnId ? (
            <Outlet />
          ) : isClientTaxReturnsPage ? (
            <ClientTaxReturns />
          ) : clientId ? (
            <Clients />
          ) : isExistingTaxReturnsPage ? (
            <TaxReturnsDashboard />
          ) : isAdmin && isBusinessClientsPage ? (
            <Clients />
          ) : isAdmin && isTaxAccountPage ? (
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
