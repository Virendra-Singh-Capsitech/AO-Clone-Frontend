
// // import { BrowserRouter, Routes, Route, Navigate, Outlet, useParams } from "react-router-dom";
// // import { FluentProvider, webLightTheme } from "@fluentui/react-components";

// // import Dashboard from "./Pages/Dashboard";
// // import Login from "./Pages/Login";
// // import Registration from "./Pages/Registration";
// // import SA100MainForm from "./Pages/SA100MainForm";

// // import { getLoggedInUser } from "./Services/AuthService";
// // import { SA100ReturnContextProvider } from "./Context/SA100ReturnContext";

// // interface ProtectedRouteProps {
// //   allowedRoles?: string[];
// // }

// // const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
// //   const user = getLoggedInUser();

// //   if (!user) return <Navigate to="/login" replace />;

// //   if (allowedRoles && !allowedRoles.includes(user.role)) {
// //     return <Navigate to="/Dashboard" replace />;
// //   }

// //   return <Outlet />;
// // };

// // const SA100Route = () => {
// //   const { businessId, returnId } = useParams();

// //   if (!businessId || !returnId) {
// //     return <Navigate to="/Dashboard" replace />;
// //   }

// //   return (
// //     <SA100ReturnContextProvider clientId={businessId} returnId={returnId}>
// //       <SA100MainForm />
// //     </SA100ReturnContextProvider>
// //   );
// // };

// // const App = () => {
// //   return (
// //     <FluentProvider theme={webLightTheme}>
// //       <BrowserRouter>
// //         <Routes>
// //           {/* PUBLIC ROUTES */}
// //           <Route path="/" element={<Login />} />
// //           <Route path="/login" element={<Login />} />
// //           <Route path="/Register" element={<Registration />} />

// //           {/* PROTECTED ROUTES */}
// //           <Route element={<ProtectedRoute />}>
// //             <Route path="/Dashboard" element={<Dashboard />}>
// //               {/* SA100 INSIDE DASHBOARD LAYOUT */}
// //               <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
// //                 <Route
// //                   path="TaxandAccount/:businessId/return/:returnId/sa100"
// //                   element={<SA100Route />}
// //                 />
// //               </Route>
// //             </Route>

// //             <Route path="/Dashboard/TaxandAccount" element={<Dashboard />} />
// //             <Route path="/Dashboard/:businessId" element={<Dashboard />} />
// //             <Route path="/Dashboard/BusinessClients" element={<Dashboard />} />
// //             <Route path="/Dashboard/TaxandAccount/:businessId" element={<Dashboard />} />
// //           </Route>
// //         </Routes>
// //       </BrowserRouter>
// //     </FluentProvider>
// //   );
// // };

// // export default App;



// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Navigate,
//   Outlet,
//   useParams,
// } from "react-router-dom";
// import { FluentProvider, webLightTheme } from "@fluentui/react-components";

// import Dashboard from "./Pages/Dashboard";
// import Login from "./Pages/Login";
// import Registration from "./Pages/Registration";
// import SA100MainForm from "./Pages/SA100MainForm";

// import { getLoggedInUser } from "./Services/AuthService";
// import { SA100ReturnContextProvider } from "./Context/SA100ReturnContext";

// interface ProtectedRouteProps {
//   allowedRoles?: string[];
// }

// const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
//   const user = getLoggedInUser();

//   if (!user) return <Navigate to="/login" replace />;

//   if (allowedRoles && !allowedRoles.includes(user.role)) {
//     return <Navigate to="/Dashboard" replace />;
//   }

//   return <Outlet />;
// };

// const SA100Route = () => {
//   const { businessId, returnId } = useParams();

//   if (!businessId || !returnId) {
//     return <Navigate to="/Dashboard" replace />;
//   }

//   return (
//     <SA100ReturnContextProvider
//       clientId={businessId}
//       returnId={returnId}
//     >
//       <SA100MainForm />
//     </SA100ReturnContextProvider>
//   );
// };

// const App = () => {
//   return (
//     <FluentProvider theme={webLightTheme}>
//       <BrowserRouter>
//         <Routes>
//           {/* PUBLIC ROUTES */}
//           <Route path="/" element={<Login />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/Register" element={<Registration />} />

//           {/* PROTECTED ROUTES */}
//           <Route element={<ProtectedRoute />}>
//             <Route path="/Dashboard" element={<Dashboard />}>
//               <Route
//                 path="TaxandAccount/:businessId/return/:returnId/sa100"
//                 element={
//                   <ProtectedRoute allowedRoles={["Admin"]} />
//                 }
//               >
//                 <Route index element={<SA100Route />} />
//               </Route>
//             </Route>

//             <Route
//               path="/Dashboard/BusinessClients"
//               element={<Dashboard />}
//             />

//             {/* CLIENT PROFILE */}
//             <Route
//               path="/Dashboard/Clients/business/:clientId"
//               element={<Dashboard />}
//             />

//             {/* TAX & ACCOUNTS */}
//             <Route
//               path="/Dashboard/TaxandAccount"
//               element={<Dashboard />}
//             />

//             <Route
//               path="/Dashboard/TaxandAccount/:businessId"
//               element={<Dashboard />}
//             />

//             <Route
//               path="/Dashboard/:businessId"
//               element={<Dashboard />}
//             />
//           </Route>
//         </Routes>
//       </BrowserRouter>
//     </FluentProvider>
//   );
// };

// export default App;




import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useParams,
} from "react-router-dom";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";

import Dashboard from "./Components/Dashboard/Dashboard";
import Login from "./Pages/Login";
import Registration from "./Pages/Registration";
import SA100MainForm from "./Components/TaxAndAccound/SA100/Forms/SA100Main/SA100MainForm";

import { getLoggedInUser } from "./Services/SA100/AuthService";
import { SA100ReturnContextProvider } from "./Components/TaxAndAccound/Context/SA100ReturnContext";

interface ProtectedRouteProps {
  allowedRoles?: string[];
}

const ProtectedRoute = ({ allowedRoles }: ProtectedRouteProps) => {
  const user = getLoggedInUser();

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/Dashboard" replace />;
  }

  return <Outlet />;
};

const SA100Route = () => {
  const { businessId, returnId } = useParams();

  if (!businessId || !returnId) {
    return <Navigate to="/Dashboard" replace />;
  }

  return (
    <SA100ReturnContextProvider
      clientId={businessId}
      returnId={returnId}
    >
      <SA100MainForm />
    </SA100ReturnContextProvider>
  );
};

const App = () => {
  return (
    <FluentProvider theme={webLightTheme}>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Register" element={<Registration />} />

          {/* PROTECTED ROUTES */}
          <Route element={<ProtectedRoute />}>
            <Route path="/Dashboard" element={<Dashboard />}>
              <Route
                path="TaxandAccount/:businessId/return/:returnId/sa100"
                element={
                  <ProtectedRoute allowedRoles={["Admin"]} />
                }
              >
                <Route index element={<SA100Route />} />
              </Route>
            </Route>

            <Route
              path="/Dashboard/BusinessClients"
              element={<Dashboard />}
            />

            {/* CLIENT PROFILE */}
            <Route
              path="/Dashboard/Clients/business/:clientId"
              element={<Dashboard />}
            />

            {/* NEW CLIENT TAX RETURNS ROUTE */}
            <Route
              element={<Dashboard />}
            />

            {/* TAX & ACCOUNTS */}
            <Route
              path="/Dashboard/TaxandAccount"
              element={<Dashboard />}
            />

            <Route
              path="/Dashboard/TaxandAccount/:businessId"
              element={<Dashboard />}
            />

            <Route
              path="/Dashboard/:businessId"
              element={<Dashboard />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </FluentProvider>
  );
};

export default App;
