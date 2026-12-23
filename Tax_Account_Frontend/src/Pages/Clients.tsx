
// import { useState, useEffect } from "react";
// import { useFormik } from "formik";
// import { useNavigate, useParams } from "react-router-dom";

// import {
//   Business as addBusiness,
//   getBusinesses,
// } from "../Services/AuthService";

// import {
//   Button,
//   Drawer,
//   DrawerBody,
//   DrawerHeader,
//   DrawerHeaderTitle,
//   Field,
//   Input,
//   Textarea,
//   Dropdown,
//   Option,
//   Radio,
//   RadioGroup,
// } from "@fluentui/react-components";

// import {
//   AddRegular,
//   DismissRegular,
//   SearchRegular,
//   ArrowClockwiseRegular,
// } from "@fluentui/react-icons";

// import "../styles/Clients.css";

// // TYPES

// type TabType = "Businesses" | "Contacts" | "Users Management";
// type ContactMode = "New" | "Existing";

// type ProfileTab =
//   | "Profile"
//   | "History"
//   | "Billing"
//   | "Approvals"
//   | "Communication"
//   | "Contacts"
//   | "AML"
//   | "Data-link"
//   | "Documents";

// interface Business {
//   id: string;
//   businessName: string;
//   businessType: string;
//   contactPerson: string;
//   contactNumber: string;
//   email: string;
//   notes: string;
//   status?: string;
//   clientReference: string;
// }

// interface PaginatedResponse {
//   data: Business[];
//   pageNumber: number;
//   pageSize: number;
//   totalRecords: number;
//   totalPages: number;
// }

// // BUSINESS TYPES

// const businessTypes = [
//   "Limited",
//   "LLP",
//   "Individual",
//   "Partnership",
//   "Trust",
//   "Limited Partnership",
//   "Charitable Company",
//   "Charitable Incorporated Organisation",
//   "Unincorporated Charity",
//   "Proposed Company",
// ];

// const taxAccountBusinessTypes = [
//   "Individual",
//   "Partnership",
//   "Trust",
// ];

// // PROFILE TABS

// const profileTabs: ProfileTab[] = [
//   "Profile",
//   "History",
//   "Billing",
//   "Approvals",
//   "Communication",
//   "Contacts",
//   "AML",
//   "Data-link",
//   "Documents",
// ];

// const joinerFields = [
//   "Closed/won date",
//   "Occupation/Industry",
//   "IR35 status",
//   "Lead source",
//   "Service commence date",
//   "First DD collection",
//   "Engagement email sent",
//   "T&C sign date",
//   "Onboarding completed on",
//   "Contract info",
//   "Previous accountant",
//   "Agency name",
//   "Sales rep.",
//   "Comm. paid",
//   "End client",
//   "NTU",
//   "NTU reason",
//   "Group company package",
//   "Group company annual fee",
//   "Referred by",
//   "Referrer paid",
// ];

// const assignmentFields = [
//   "First response",
//   "Account manager",
//   "Team",
//   "Mode",
//   "Accountant",
//   "Payroll manager",
// ];

// // INITIAL FORM VALUES

// const initialValues = {
//   businessName: "",
//   businessType: "",
//   contactPerson: "",
//   contactNumber: "",
//   email: "",
//   notes: "",
//   firstName: "",
//   lastName: "",
//   alias: "",
//   designation: "",
//   mode: "",
//   phoneType: "",
//   emailType: "",
//   contactMode: "New" as ContactMode,
//   existingContactId: "",
// };

// // CLIENT PROFILE COMPONENT

// const ClientProfile = ({
//   business,
//   onBack,
//   onTaxReturns,
// }: {
//   business: Business;
//   onBack: () => void;
//   onTaxReturns: () => void;
// }) => {
//   const [activeProfileTab, setActiveProfileTab] =
//     useState<ProfileTab>("Profile");

//   const [extraDetails, setExtraDetails] =
//     useState<Record<string, string>>({});

//   const updateDetail = (field: string, value: string) => {
//     setExtraDetails(previous => ({
//       ...previous,
//       [field]: value,
//     }));
//   };

//   return (
//     <div className="client-profile">
//       <div className="profile-breadcrumb">
//         <button type="button" onClick={onBack}>Home</button>
//         <span>›</span>
//         <button type="button" onClick={onBack}>Clients</button>
//         <span>›</span>
//         <strong>{business.businessName}</strong>
//       </div>

//       <div className="profile-header">
//         <div className="profile-company">
//           <div className="profile-avatar">
//             {business.businessName?.charAt(0).toUpperCase() || "B"}
//           </div>

//           <div>
//             <h2>{business.businessName}</h2>
//             <div className="profile-badges">
//               <span>{business.clientReference || "No reference"}</span>
//               <span>{business.businessType || "Business"}</span>
//             </div>
//           </div>
//         </div>

//         <button
//           className="profile-settings"
//           type="button"
//           title="Settings"
//         >
//           ⚙
//         </button>
//       </div>

//       <div className="profile-actions">
//         {[
//           ["▤", "Document"],
//           ["✉", "Email"],
//           ["£", "Billing"],
//           ["⌕", "Search"],
//           ["▤", "Notes"],
//           ["↗", "Link"],
//           ["▦", "Calendar"],
//           ["▣", "Lock"],
//           ["♙", "User"],
//           ["○", "Other"],
//         ].map(([icon, label]) => (
//           <button
//             type="button"
//             key={label}
//             title={label}
//             onClick={() => {
//               if (label === "Billing") {
//                 setActiveProfileTab("Billing");
//               } else if (label === "Email") {
//                 setActiveProfileTab("Communication");
//               } else if (label === "Document") {
//                 setActiveProfileTab("Documents");
//               }
//             }}
//           >
//             <span>{icon}</span>
//             <small>{label}</small>
//           </button>
//         ))}
//       </div>

//       <div className="profile-tabs">
//         {profileTabs.map(tab => (
//           <button
//             type="button"
//             key={tab}
//             className={activeProfileTab === tab ? "active" : ""}
//             onClick={() => setActiveProfileTab(tab)}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {activeProfileTab === "Profile" ? (
//         <>
//           <section className="profile-section">
//             <h3>Business Information</h3>

//             <div className="profile-grid">
//               <div>
//                 <label>Business Name</label>
//                 <Input value={business.businessName || ""} readOnly />
//               </div>

//               <div>
//                 <label>Business Type</label>
//                 <Input value={business.businessType || ""} readOnly />
//               </div>

//               <div>
//                 <label>Client Reference</label>
//                 <Input value={business.clientReference || ""} readOnly />
//               </div>

//               <div>
//                 <label>Contact Person</label>
//                 <Input value={business.contactPerson || ""} readOnly />
//               </div>

//               <div>
//                 <label>Phone Number</label>
//                 <Input value={business.contactNumber || ""} readOnly />
//               </div>

//               <div>
//                 <label>Email</label>
//                 <Input value={business.email || ""} readOnly />
//               </div>
//             </div>
//           </section>

//           <section className="profile-section">
//             <h3>Joiner Information</h3>

//             <div className="profile-grid">
//               {joinerFields.map(field => (
//                 <div key={field}>
//                   <label>{field}</label>
//                   <Input
//                     placeholder="Add value..."
//                     value={extraDetails[field] || ""}
//                     onChange={(_, data) =>
//                       updateDetail(field, data.value)
//                     }
//                   />
//                 </div>
//               ))}
//             </div>

//             <div className="profile-notes">
//               <label>Other notes</label>
//               <Textarea
//                 placeholder="Enter other notes..."
//                 value={extraDetails["Other notes"] || ""}
//                 onChange={(_, data) =>
//                   updateDetail("Other notes", data.value)
//                 }
//                 resize="vertical"
//               />
//             </div>
//           </section>

//           <section className="profile-section">
//             <h3>Assignment</h3>

//             <div className="profile-grid">
//               {assignmentFields.map(field => (
//                 <div key={field}>
//                   <label>{field}</label>
//                   <Input
//                     placeholder="Assign..."
//                     value={extraDetails[field] || ""}
//                     onChange={(_, data) =>
//                       updateDetail(field, data.value)
//                     }
//                   />
//                 </div>
//               ))}
//             </div>
//           </section>

//           <div className="profile-footer">
//             <Button appearance="primary" onClick={onTaxReturns}>
//               View Tax Returns
//             </Button>
//           </div>
//         </>
//       ) : (
//         <section className="profile-section">
//           <h3>{activeProfileTab}</h3>
//           <p className="empty-message">
//             {activeProfileTab} information will be added later.
//           </p>
//         </section>
//       )}
//     </div>
//   );
// };

// // MAIN CLIENTS COMPONENT

// const Clients = ({
//   openProfileOnClick = true,
// }: {
//   openProfileOnClick?: boolean;
// }) => {
//   const navigate = useNavigate();
//   const { clientId } = useParams<{ clientId: string }>();

//   const [activeTab, setActiveTab] =
//     useState<TabType>("Businesses");

//   const [isBusinessDrawerOpen, setIsBusinessDrawerOpen] =
//     useState(false);

//   const [isContactSectionOpen, setIsContactSectionOpen] =
//     useState(false);

//   const [businesses, setBusinesses] = useState<Business[]>([]);

//   const [pageNumber, setPageNumber] = useState(1);
//   const [pageSize, setPageSize] = useState(5);
//   const [totalRecords, setTotalRecords] = useState(0);
//   const [totalPages, setTotalPages] = useState(0);

//   const [isLoading, setIsLoading] = useState(false);
//   const [fetchError, setFetchError] = useState("");
//   const [refreshKey, setRefreshKey] = useState(0);

//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] =
//     useState("All Status");

//   // BUSINESS CLICK

//   const handleBusinessClick = (businessId: string) => {
//     if (!openProfileOnClick) {
//       navigate(`/Dashboard/TaxandAccount/${businessId}`);
//       return;
//     }

//     navigate(`/Dashboard/Clients/business/${businessId}`);
//   };

//   // FETCH BUSINESSES

//   useEffect(() => {
//     if (!openProfileOnClick) return;

//     let cancelled = false;

//     const fetchBusinesses = async () => {
//       try {
//         setIsLoading(true);
//         setFetchError("");

//         if (clientId) {
//           const firstResponse: PaginatedResponse =
//             await getBusinesses(1, 10);

//           const remainingPages = await Promise.all(
//             Array.from(
//               { length: Math.max(0, firstResponse.totalPages - 1) },
//               (_, index) => getBusinesses(index + 2, 10)
//             )
//           );

//           if (cancelled) return;

//           const allBusinesses = [
//             ...firstResponse.data,
//             ...remainingPages.flatMap(
//               (response: PaginatedResponse) => response.data
//             ),
//           ];

//           setBusinesses(allBusinesses);
//           setTotalRecords(firstResponse.totalRecords);
//           setTotalPages(firstResponse.totalPages);
//         } else {
//           const response: PaginatedResponse =
//             await getBusinesses(pageNumber, pageSize);

//           if (cancelled) return;

//           setBusinesses(response.data);
//           setTotalRecords(response.totalRecords);
//           setTotalPages(response.totalPages);
//         }
//       } catch (error) {
//         if (cancelled) return;

//         console.error("Error fetching businesses:", error);
//         setFetchError("Failed to load businesses.");
//         setBusinesses([]);
//         setTotalRecords(0);
//         setTotalPages(0);
//       } finally {
//         if (!cancelled) setIsLoading(false);
//       }
//     };

//     void fetchBusinesses();

//     return () => {
//       cancelled = true;
//     };
//   }, [pageNumber, pageSize, refreshKey, openProfileOnClick, clientId]);

//   // FETCH ALL BUSINESSES FOR TAX & ACCOUNTS

//   useEffect(() => {
//     if (openProfileOnClick) return;

//     let cancelled = false;

//     const fetchAllBusinesses = async () => {
//       try {
//         setIsLoading(true);
//         setFetchError("");

//         const firstResponse: PaginatedResponse =
//           await getBusinesses(1, 10);

//         const remainingPages = await Promise.all(
//           Array.from(
//             { length: Math.max(0, firstResponse.totalPages - 1) },
//             (_, index) => getBusinesses(index + 2, 10)
//           )
//         );

//         if (cancelled) return;

//         const allBusinesses = [
//           ...firstResponse.data,
//           ...remainingPages.flatMap(
//             (response: PaginatedResponse) => response.data
//           ),
//         ];

//         setBusinesses(allBusinesses);
//       } catch (error) {
//         if (cancelled) return;

//         console.error("Error fetching all businesses:", error);
//         setFetchError("Failed to load businesses.");
//         setBusinesses([]);
//       } finally {
//         if (!cancelled) setIsLoading(false);
//       }
//     };

//     void fetchAllBusinesses();

//     return () => {
//       cancelled = true;
//     };
//   }, [refreshKey, openProfileOnClick]);

//   // GET SELECTED BUSINESS FROM URL

//   const selectedBusiness = clientId
//     ? businesses.find(business => business.id === clientId) ?? null
//     : null;

//   // FORMIK

//   const formik = useFormik({
//     initialValues,

//     onSubmit: async (values, { resetForm }) => {
//       try {
//         const payload = {
//           ...values,
//           contactPerson:
//             values.contactMode === "New"
//               ? `${values.firstName} ${values.lastName}`.trim()
//               : values.contactPerson,
//         };

//         await addBusiness(payload);

//         setPageNumber(1);
//         setRefreshKey(previous => previous + 1);

//         resetForm();
//         setIsContactSectionOpen(false);
//         setIsBusinessDrawerOpen(false);
//       } catch (error) {
//         console.error("Business registration error:", error);

//         alert(
//           error instanceof Error
//             ? error.message
//             : "Something went wrong."
//         );
//       }
//     },
//   });

//   // DRAWER HANDLERS

//   const handleOpenDrawer = () => {
//     formik.resetForm();
//     setIsContactSectionOpen(false);
//     setIsBusinessDrawerOpen(true);
//   };

//   const handleCloseDrawer = () => {
//     formik.resetForm();
//     setIsContactSectionOpen(false);
//     setIsBusinessDrawerOpen(false);
//   };

//   const handleRefresh = () => {
//     setRefreshKey(previous => previous + 1);
//   };

//   // FILTER BUSINESSES

//   const filteredBusinesses = businesses.filter(business => {
//     const search = searchTerm.toLowerCase().trim();

//     const matchesSearch =
//       (business.businessName ?? "").toLowerCase().includes(search) ||
//       (business.businessType ?? "").toLowerCase().includes(search) ||
//       (business.contactPerson ?? "").toLowerCase().includes(search) ||
//       (business.email ?? "").toLowerCase().includes(search) ||
//       (business.clientReference ?? "").toLowerCase().includes(search);

//     const matchesBusinessType =
//       openProfileOnClick ||
//       search !== "" ||
//       taxAccountBusinessTypes.some(
//         type =>
//           type.toLowerCase() ===
//           (business.businessType ?? "").toLowerCase()
//       );

//     const currentStatus = business.status ?? "Active";

//     const matchesStatus =
//       statusFilter === "All Status" ||
//       currentStatus.toLowerCase() === statusFilter.toLowerCase();

//     return matchesSearch && matchesBusinessType && matchesStatus;
//   });

//   const displayedBusinesses = openProfileOnClick
//     ? filteredBusinesses
//     : filteredBusinesses.slice(
//         (pageNumber - 1) * pageSize,
//         pageNumber * pageSize
//       );

//   const displayTotalRecords = openProfileOnClick
//     ? totalRecords
//     : filteredBusinesses.length;

//   const displayTotalPages = openProfileOnClick
//     ? totalPages
//     : Math.ceil(filteredBusinesses.length / pageSize);

//   const contacts = businesses.filter(business =>
//     Boolean(
//       business.contactPerson?.trim() ||
//       business.contactNumber?.trim() ||
//       business.email?.trim()
//     )
//   );

//   // PAGINATION

//   const handlePreviousPage = () => {
//     if (pageNumber > 1) {
//       setPageNumber(previous => previous - 1);
//     }
//   };

//   const handleNextPage = () => {
//     if (pageNumber < displayTotalPages) {
//       setPageNumber(previous => previous + 1);
//     }
//   };

//   const handlePageChange = (page: number) => {
//     if (page >= 1 && page <= displayTotalPages) {
//       setPageNumber(page);
//     }
//   };

//   const startRecord =
//     displayTotalRecords === 0
//       ? 0
//       : (pageNumber - 1) * pageSize + 1;

//   const endRecord = Math.min(
//     pageNumber * pageSize,
//     displayTotalRecords
//   );

//   // PROFILE DISPLAY

//   if (clientId && isLoading && !selectedBusiness) {
//     return <p className="empty-message">Loading client profile...</p>;
//   }

//   if (clientId && fetchError) {
//     return (
//       <p className="empty-message" role="alert">
//         {fetchError}
//       </p>
//     );
//   }

//   if (clientId && !isLoading && !selectedBusiness) {
//     return <p className="empty-message">Client not found.</p>;
//   }

//   if (selectedBusiness && clientId) {
//     return (
//       <ClientProfile
//         business={selectedBusiness}
//         onBack={() => navigate("/Dashboard/BusinessClients")}
//         onTaxReturns={() =>
//           navigate(`/Dashboard/TaxandAccount/${selectedBusiness.id}`)
//         }
//       />
//     );
//   }

//   return (
//     <div className="clients-page">
//       {/* TABS */}

//       <div className="clients-tabs">
//         {(
//           [
//             "Businesses",
//             "Contacts",
//             "Users Management",
//           ] as TabType[]
//         ).map(tab => (
//           <button
//             type="button"
//             key={tab}
//             className={`clients-tab ${
//               activeTab === tab ? "active" : ""
//             }`}
//             onClick={() => setActiveTab(tab)}
//           >
//             {tab}
//           </button>
//         ))}
//       </div>

//       {/* BUSINESSES TAB */}

//       {activeTab === "Businesses" && (
//         <>
//           <div className="business-toolbar">
//             <div className="business-toolbar-left">
//               <Button
//                 appearance="subtle"
//                 icon={<AddRegular />}
//                 onClick={handleOpenDrawer}
//               >
//                 Add business
//               </Button>

//               <Button
//                 appearance="subtle"
//                 icon={<ArrowClockwiseRegular />}
//                 onClick={handleRefresh}
//                 disabled={isLoading}
//               >
//                 Refresh
//               </Button>
//             </div>

//             <div className="business-filters">
//               <Input
//                 className="business-search"
//                 placeholder="Search..."
//                 contentBefore={<SearchRegular />}
//                 value={searchTerm}
//                 onChange={(_, data) => {
//                   setSearchTerm(data.value);
//                   setPageNumber(1);
//                 }}
//               />

//               <Dropdown
//                 className="business-status-filter"
//                 value={statusFilter}
//                 selectedOptions={[statusFilter]}
//                 onOptionSelect={(_, data) => {
//                   setStatusFilter(data.optionValue ?? "All Status");
//                   setPageNumber(1);
//                 }}
//               >
//                 <Option value="All Status">All Status</Option>
//                 <Option value="Active">Active</Option>
//                 <Option value="Inactive">Inactive</Option>
//               </Dropdown>
//             </div>
//           </div>

//           {isLoading && (
//             <p className="empty-message">Loading businesses...</p>
//           )}

//           {fetchError && (
//             <p className="empty-message" role="alert">
//               {fetchError}
//             </p>
//           )}

//           {!isLoading && !fetchError && (
//             displayedBusinesses.length === 0 ? (
//               <p className="empty-message">No businesses found.</p>
//             ) : (
//               <div className="business-table-wrapper">
//                 <table className="business-table">
//                   <thead>
//                     <tr>
//                       <th>Client Id</th>
//                       <th>Business Name</th>
//                       <th>Business Type</th>
//                       <th>Contact Person</th>
//                       <th>Phone Number</th>
//                       <th>Email</th>
//                       <th>Status</th>
//                       <th>Notes</th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {displayedBusinesses.map(business => (
//                       <tr key={business.id}>
//                         <td>{business.clientReference || "-"}</td>

//                         <td>
//                           <button
//                             type="button"
//                             className="business-name-link"
//                             onClick={() => handleBusinessClick(business.id)}
//                             style={{
//                               border: "none",
//                               background: "transparent",
//                               padding: 0,
//                               font: "inherit",
//                               textDecoration: "underline",
//                               cursor: "pointer",
//                             }}
//                           >
//                             {business.businessName}
//                           </button>
//                         </td>

//                         <td>{business.businessType}</td>
//                         <td>{business.contactPerson || "-"}</td>
//                         <td>{business.contactNumber || "-"}</td>
//                         <td>{business.email || "-"}</td>

//                         <td>
//                           <span
//                             className={`business-status ${(
//                               business.status ?? "Active"
//                             ).toLowerCase()}`}
//                           >
//                             {business.status ?? "Active"}
//                           </span>
//                         </td>

//                         <td>{business.notes || "-"}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             )
//           )}

//           {/* PAGINATION */}

//           {!isLoading && !fetchError && displayTotalPages > 0 && (
//             <div className="business-pagination">
//               <div className="pagination-info">
//                 Showing {startRecord} - {endRecord} of{" "}
//                 {displayTotalRecords} businesses
//               </div>

//               <div className="pagination-buttons">
//                 <Button
//                   appearance="secondary"
//                   disabled={pageNumber === 1}
//                   onClick={handlePreviousPage}
//                 >
//                   Previous
//                 </Button>

//                 {Array.from(
//                   { length: displayTotalPages },
//                   (_, index) => index + 1
//                 ).map(page => (
//                   <Button
//                     key={page}
//                     appearance={
//                       pageNumber === page ? "primary" : "secondary"
//                     }
//                     onClick={() => handlePageChange(page)}
//                   >
//                     {page}
//                   </Button>
//                 ))}

//                 <Button
//                   appearance="secondary"
//                   disabled={pageNumber >= displayTotalPages}
//                   onClick={handleNextPage}
//                 >
//                   Next
//                 </Button>
//               </div>

//               <div>
//                 <span>Rows per page: </span>

//                 <select
//                   value={pageSize}
//                   onChange={event => {
//                     setPageSize(Number(event.target.value));
//                     setPageNumber(1);
//                   }}
//                 >
//                   <option value={5}>5</option>
//                   <option value={10}>10</option>
//                   <option value={20}>20</option>
//                 </select>
//               </div>
//             </div>
//           )}
//         </>
//       )}

//       {/* CONTACTS TAB */}

//       {activeTab === "Contacts" && (
//         <div className="clients-list">
//           <h3>Contacts</h3>

//           {isLoading ? (
//             <p className="empty-message">Loading contacts...</p>
//           ) : fetchError ? (
//             <p className="empty-message" role="alert">
//               {fetchError}
//             </p>
//           ) : contacts.length === 0 ? (
//             <p className="empty-message">
//               No contacts available yet.
//             </p>
//           ) : (
//             <div className="business-table-wrapper">
//               <table className="business-table">
//                 <thead>
//                   <tr>
//                     <th>Contact Name</th>
//                     <th>Phone Number</th>
//                     <th>Email</th>
//                     <th>Notes</th>
//                     <th>Associated Business</th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {contacts.map(business => (
//                     <tr key={business.id}>
//                       <td>{business.contactPerson || "-"}</td>
//                       <td>{business.contactNumber || "-"}</td>
//                       <td>{business.email || "-"}</td>
//                       <td>{business.notes || "-"}</td>

//                       <td>
//                         <button
//                           type="button"
//                           className="business-name-link"
//                           onClick={() => handleBusinessClick(business.id)}
//                           style={{
//                             border: "none",
//                             background: "transparent",
//                             padding: 0,
//                             font: "inherit",
//                             cursor: "pointer",
//                           }}
//                         >
//                           {business.businessName}
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       )}

//       {/* ADD BUSINESS DRAWER */}

//       <Drawer
//         className="business-drawer"
//         type="overlay"
//         position="end"
//         size="medium"
//         open={isBusinessDrawerOpen}
//         onOpenChange={(_, data) => {
//           if (!data.open) handleCloseDrawer();
//         }}
//       >
//         <DrawerHeader>
//           <DrawerHeaderTitle
//             action={
//               <Button
//                 appearance="subtle"
//                 icon={<DismissRegular />}
//                 onClick={handleCloseDrawer}
//               />
//             }
//           >
//             Add business
//           </DrawerHeaderTitle>
//         </DrawerHeader>

//         <DrawerBody>
//           <form
//             className="business-form"
//             onSubmit={formik.handleSubmit}
//           >
//             <div className="form-row">
//               <Field label="Type" required>
//                 <Dropdown
//                   placeholder="Select Type"
//                   value={formik.values.businessType}
//                   selectedOptions={
//                     formik.values.businessType
//                       ? [formik.values.businessType]
//                       : []
//                   }
//                   onOptionSelect={(_, data) =>
//                     formik.setFieldValue(
//                       "businessType",
//                       data.optionValue ?? ""
//                     )
//                   }
//                 >
//                   {businessTypes.map(type => (
//                     <Option key={type} value={type}>
//                       {type}
//                     </Option>
//                   ))}
//                 </Dropdown>
//               </Field>

//               <Field label="Business name or number" required>
//                 <Input
//                   name="businessName"
//                   value={formik.values.businessName}
//                   onChange={formik.handleChange}
//                   placeholder="Enter business name or number"
//                 />
//               </Field>
//             </div>

//             <div className="contact-section">
//               <button
//                 type="button"
//                 className="contact-section-header"
//                 onClick={() =>
//                   setIsContactSectionOpen(previous => !previous)
//                 }
//                 aria-expanded={isContactSectionOpen}
//               >
//                 <span>
//                   {isContactSectionOpen ? "− Contact" : "+ Contact"}
//                 </span>
//               </button>

//               {isContactSectionOpen && (
//                 <div className="contact-section-body">
//                   <RadioGroup
//                     layout="horizontal"
//                     value={formik.values.contactMode}
//                     onChange={(_, data) =>
//                       formik.setFieldValue("contactMode", data.value)
//                     }
//                   >
//                     <Radio value="New" label="Add new contact" />
//                     <Radio
//                       value="Existing"
//                       label="Link with existing contact"
//                     />
//                   </RadioGroup>

//                   {formik.values.contactMode === "New" ? (
//                     <>
//                       <Field label="Name">
//                         <div className="form-row">
//                           <Input
//                             placeholder="First name"
//                             value={formik.values.firstName}
//                             onChange={(_, data) =>
//                               formik.setFieldValue("firstName", data.value)
//                             }
//                           />

//                           <Input
//                             placeholder="Last name"
//                             value={formik.values.lastName}
//                             onChange={(_, data) =>
//                               formik.setFieldValue("lastName", data.value)
//                             }
//                           />
//                         </div>
//                       </Field>

//                       <Field label="Alias">
//                         <Input
//                           placeholder="Enter alias"
//                           value={formik.values.alias}
//                           onChange={(_, data) =>
//                             formik.setFieldValue("alias", data.value)
//                           }
//                         />
//                       </Field>

//                       <div className="form-row">
//                         <Field label="Designation">
//                           <Input
//                             value={formik.values.designation}
//                             onChange={(_, data) =>
//                               formik.setFieldValue("designation", data.value)
//                             }
//                           />
//                         </Field>

//                         <Field label="Mode">
//                           <Dropdown
//                             placeholder="Select"
//                             value={formik.values.mode}
//                             selectedOptions={
//                               formik.values.mode
//                                 ? [formik.values.mode]
//                                 : []
//                             }
//                             onOptionSelect={(_, data) =>
//                               formik.setFieldValue(
//                                 "mode",
//                                 data.optionValue ?? ""
//                               )
//                             }
//                           >
//                             <Option value="Primary">Primary</Option>
//                             <Option value="Secondary">Secondary</Option>
//                           </Dropdown>
//                         </Field>
//                       </div>

//                       <Field label="Phone number">
//                         <div className="form-row">
//                           <Input
//                             type="tel"
//                             placeholder="Phone number"
//                             value={formik.values.contactNumber}
//                             onChange={(_, data) =>
//                               formik.setFieldValue(
//                                 "contactNumber",
//                                 data.value
//                               )
//                             }
//                           />

//                           <Dropdown
//                             value={formik.values.phoneType}
//                             selectedOptions={
//                               formik.values.phoneType
//                                 ? [formik.values.phoneType]
//                                 : []
//                             }
//                             onOptionSelect={(_, data) =>
//                               formik.setFieldValue(
//                                 "phoneType",
//                                 data.optionValue ?? "Work"
//                               )
//                             }
//                           >
//                             <Option value="Home">Home</Option>
//                             <Option value="Work">Work</Option>
//                             <Option value="Mobile">Mobile</Option>
//                           </Dropdown>
//                         </div>
//                       </Field>

//                       <Field label="Email">
//                         <div className="form-row">
//                           <Input
//                             type="email"
//                             placeholder="Email address"
//                             value={formik.values.email}
//                             onChange={(_, data) =>
//                               formik.setFieldValue("email", data.value)
//                             }
//                           />

//                           <Dropdown
//                             value={formik.values.emailType}
//                             selectedOptions={
//                               formik.values.emailType
//                                 ? [formik.values.emailType]
//                                 : []
//                             }
//                             onOptionSelect={(_, data) =>
//                               formik.setFieldValue(
//                                 "emailType",
//                                 data.optionValue ?? "Work"
//                               )
//                             }
//                           >
//                             <Option value="Home">Home</Option>
//                             <Option value="Work">Work</Option>
//                           </Dropdown>
//                         </div>
//                       </Field>

//                       <Field label="Notes">
//                         <Textarea
//                           value={formik.values.notes}
//                           onChange={(_, data) =>
//                             formik.setFieldValue("notes", data.value)
//                           }
//                           resize="vertical"
//                         />
//                       </Field>
//                     </>
//                   ) : (
//                     <Field label="Existing Contact ID">
//                       <Input
//                         placeholder="Enter existing contact ID"
//                         value={formik.values.existingContactId}
//                         onChange={(_, data) =>
//                           formik.setFieldValue(
//                             "existingContactId",
//                             data.value
//                           )
//                         }
//                       />
//                     </Field>
//                   )}
//                 </div>
//               )}
//             </div>

//             <div className="form-actions">
//               <Button
//                 type="button"
//                 appearance="secondary"
//                 onClick={handleCloseDrawer}
//               >
//                 Cancel
//               </Button>

//               <Button
//                 type="submit"
//                 appearance="primary"
//                 disabled={
//                   formik.isSubmitting ||
//                   !formik.values.businessName.trim() ||
//                   !formik.values.businessType.trim() ||
//                   (
//                     isContactSectionOpen &&
//                     formik.values.contactMode === "Existing" &&
//                     !formik.values.existingContactId.trim()
//                   )
//                 }
//               >
//                 {formik.isSubmitting ? "Saving..." : "Save"}
//               </Button>
//             </div>
//           </form>
//         </DrawerBody>
//       </Drawer>
//     </div>
//   );
// };

// export default Clients;



import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";

import {
  Business as addBusiness,
  getBusinesses,
} from "../Services/AuthService";

import {
  Button,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerHeaderTitle,
  Field,
  Input,
  Textarea,
  Dropdown,
  Option,
  Radio,
  RadioGroup,
} from "@fluentui/react-components";

import {
  AddRegular,
  DismissRegular,
  SearchRegular,
  ArrowClockwiseRegular,
} from "@fluentui/react-icons";

import "../styles/Clients.css";

// TYPES

type TabType = "Businesses" | "Contacts" | "Users Management";
type ContactMode = "New" | "Existing";

type ProfileTab =
  | "Profile"
  | "History"
  | "Billing"
  | "Approvals"
  | "Communication"
  | "Contacts"
  | "AML"
  | "Data-link"
  | "Documents";

interface Business {
  id: string;
  businessName: string;
  businessType: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  notes: string;
  status?: string;
  clientReference: string;
}

interface PaginatedResponse {
  data: Business[];
  pageNumber: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

// BUSINESS TYPES

const businessTypes = [
  "Limited",
  "LLP",
  "Individual",
  "Partnership",
  "Trust",
  "Limited Partnership",
  "Charitable Company",
  "Charitable Incorporated Organisation",
  "Unincorporated Charity",
  "Proposed Company",
];

const taxAccountBusinessTypes = [
  "Individual",
  "Partnership",
  "Trust",
];

// PROFILE TABS

const profileTabs: ProfileTab[] = [
  "Profile",
  "History",
  "Billing",
  "Approvals",
  "Communication",
  "Contacts",
  "AML",
  "Data-link",
  "Documents",
];

const joinerFields = [
  "Closed/won date",
  "Occupation/Industry",
  "IR35 status",
  "Lead source",
  "Service commence date",
  "First DD collection",
  "Engagement email sent",
  "T&C sign date",
  "Onboarding completed on",
  "Contract info",
  "Previous accountant",
  "Agency name",
  "Sales rep.",
  "Comm. paid",
  "End client",
  "NTU",
  "NTU reason",
  "Group company package",
  "Group company annual fee",
  "Referred by",
  "Referrer paid",
];

const assignmentFields = [
  "First response",
  "Account manager",
  "Team",
  "Mode",
  "Accountant",
  "Payroll manager",
];

// INITIAL FORM VALUES

const initialValues = {
  businessName: "",
  businessType: "",
  contactPerson: "",
  contactNumber: "",
  email: "",
  notes: "",
  firstName: "",
  lastName: "",
  alias: "",
  designation: "",
  mode: "",
  phoneType: "",
  emailType: "",
  contactMode: "New" as ContactMode,
  existingContactId: "",
};

// CLIENT PROFILE COMPONENT

const ClientProfile = ({
  business,
  onBack,
  onTaxReturns,
}: {
  business: Business;
  onBack: () => void;
  onTaxReturns: () => void;
}) => {
  const [activeProfileTab, setActiveProfileTab] =
    useState<ProfileTab>("Profile");

  const [extraDetails, setExtraDetails] =
    useState<Record<string, string>>({});

  const updateDetail = (field: string, value: string) => {
    setExtraDetails(previous => ({
      ...previous,
      [field]: value,
    }));
  };

  return (
    <div className="client-profile">
      <div className="profile-breadcrumb">
        <button type="button" onClick={onBack}>Home</button>
        <span>›</span>
        <button type="button" onClick={onBack}>Clients</button>
        <span>›</span>
        <strong>{business.businessName}</strong>
      </div>

      <div className="profile-header">
        <div className="profile-company">
          <div className="profile-avatar">
            {business.businessName?.charAt(0).toUpperCase() || "B"}
          </div>

          <div>
            <h2>{business.businessName}</h2>
            <div className="profile-badges">
              <span>{business.clientReference || "No reference"}</span>
              <span>{business.businessType || "Business"}</span>
            </div>
          </div>
        </div>

        <button
          className="profile-settings"
          type="button"
          title="Settings"
        >
          ⚙
        </button>
      </div>

      <div className="profile-actions">
        {[
          ["▤", "Document"],
          ["✉", "Email"],
          ["£", "Billing"],
          ["⌕", "Search"],
          ["▤", "Notes"],
          ["↗", "Link"],
          ["▦", "Calendar"],
          ["▣", "Lock"],
          ["♙", "User"],
          ["○", "Other"],
        ].map(([icon, label]) => (
          <button
            type="button"
            key={label}
            title={label}
            onClick={() => {
              if (label === "Billing") {
                setActiveProfileTab("Billing");
              } else if (label === "Email") {
                setActiveProfileTab("Communication");
              } else if (label === "Document") {
                setActiveProfileTab("Documents");
              }
            }}
          >
            <span>{icon}</span>
            <small>{label}</small>
          </button>
        ))}
      </div>

      <div className="profile-tabs">
        {profileTabs.map(tab => (
          <button
            type="button"
            key={tab}
            className={activeProfileTab === tab ? "active" : ""}
            onClick={() => setActiveProfileTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeProfileTab === "Profile" ? (
        <>
          <section className="profile-section">
            <h3>Business Information</h3>

            <div className="profile-grid">
              <div>
                <label>Business Name</label>
                <Input value={business.businessName || ""} readOnly />
              </div>

              <div>
                <label>Business Type</label>
                <Input value={business.businessType || ""} readOnly />
              </div>

              <div>
                <label>Client Reference</label>
                <Input value={business.clientReference || ""} readOnly />
              </div>

              <div>
                <label>Contact Person</label>
                <Input value={business.contactPerson || ""} readOnly />
              </div>

              <div>
                <label>Phone Number</label>
                <Input value={business.contactNumber || ""} readOnly />
              </div>

              <div>
                <label>Email</label>
                <Input value={business.email || ""} readOnly />
              </div>
            </div>
          </section>

          <section className="profile-section">
            <h3>Joiner Information</h3>

            <div className="profile-grid">
              {joinerFields.map(field => (
                <div key={field}>
                  <label>{field}</label>
                  <Input
                    placeholder="Add value..."
                    value={extraDetails[field] || ""}
                    onChange={(_, data) =>
                      updateDetail(field, data.value)
                    }
                  />
                </div>
              ))}
            </div>

            <div className="profile-notes">
              <label>Other notes</label>
              <Textarea
                placeholder="Enter other notes..."
                value={extraDetails["Other notes"] || ""}
                onChange={(_, data) =>
                  updateDetail("Other notes", data.value)
                }
                resize="vertical"
              />
            </div>
          </section>

          <section className="profile-section">
            <h3>Assignment</h3>

            <div className="profile-grid">
              {assignmentFields.map(field => (
                <div key={field}>
                  <label>{field}</label>
                  <Input
                    placeholder="Assign..."
                    value={extraDetails[field] || ""}
                    onChange={(_, data) =>
                      updateDetail(field, data.value)
                    }
                  />
                </div>
              ))}
            </div>
          </section>

          <div className="profile-footer">
            <Button appearance="primary" onClick={onTaxReturns}>
              View Tax Returns
            </Button>
          </div>
        </>
      ) : (
        <section className="profile-section">
          <h3>{activeProfileTab}</h3>
          <p className="empty-message">
            {activeProfileTab} information will be added later.
          </p>
        </section>
      )}
    </div>
  );
};

// MAIN CLIENTS COMPONENT

const Clients = ({
  openProfileOnClick = true,
}: {
  openProfileOnClick?: boolean;
}) => {
  const navigate = useNavigate();
  const { clientId } = useParams<{ clientId: string }>();

  const [activeTab, setActiveTab] =
    useState<TabType>("Businesses");

  const [isBusinessDrawerOpen, setIsBusinessDrawerOpen] =
    useState(false);

  const [isContactSectionOpen, setIsContactSectionOpen] =
    useState(false);

  const [businesses, setBusinesses] = useState<Business[]>([]);

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] =
    useState("All Status");

  // BUSINESS CLICK

  const handleBusinessClick = (businessId: string) => {
    if (!openProfileOnClick) {
      navigate(`/Dashboard/TaxandAccount/${businessId}`);
      return;
    }

    navigate(`/Dashboard/Clients/business/${businessId}`);
  };

  // FETCH BUSINESSES

  useEffect(() => {
    if (!openProfileOnClick) return;

    let cancelled = false;

    const fetchBusinesses = async () => {
      try {
        setIsLoading(true);
        setFetchError("");

        if (clientId) {
          const firstResponse: PaginatedResponse =
            await getBusinesses(1, 10);

          const remainingPages = await Promise.all(
            Array.from(
              { length: Math.max(0, firstResponse.totalPages - 1) },
              (_, index) => getBusinesses(index + 2, 10)
            )
          );

          if (cancelled) return;

          const allBusinesses = [
            ...firstResponse.data,
            ...remainingPages.flatMap(
              (response: PaginatedResponse) => response.data
            ),
          ];

          setBusinesses(allBusinesses);
          setTotalRecords(firstResponse.totalRecords);
          setTotalPages(firstResponse.totalPages);
        } else {
          const response: PaginatedResponse =
            await getBusinesses(pageNumber, pageSize);

          if (cancelled) return;

          setBusinesses(response.data);
          setTotalRecords(response.totalRecords);
          setTotalPages(response.totalPages);
        }
      } catch (error) {
        if (cancelled) return;

        console.error("Error fetching businesses:", error);
        setFetchError("Failed to load businesses.");
        setBusinesses([]);
        setTotalRecords(0);
        setTotalPages(0);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void fetchBusinesses();

    return () => {
      cancelled = true;
    };
  }, [pageNumber, pageSize, refreshKey, openProfileOnClick, clientId]);

  // FETCH ALL BUSINESSES FOR TAX & ACCOUNTS

  useEffect(() => {
    if (openProfileOnClick) return;

    let cancelled = false;

    const fetchAllBusinesses = async () => {
      try {
        setIsLoading(true);
        setFetchError("");

        const firstResponse: PaginatedResponse =
          await getBusinesses(1, 10);

        const remainingPages = await Promise.all(
          Array.from(
            { length: Math.max(0, firstResponse.totalPages - 1) },
            (_, index) => getBusinesses(index + 2, 10)
          )
        );

        if (cancelled) return;

        const allBusinesses = [
          ...firstResponse.data,
          ...remainingPages.flatMap(
            (response: PaginatedResponse) => response.data
          ),
        ];

        setBusinesses(allBusinesses);
      } catch (error) {
        if (cancelled) return;

        console.error("Error fetching all businesses:", error);
        setFetchError("Failed to load businesses.");
        setBusinesses([]);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void fetchAllBusinesses();

    return () => {
      cancelled = true;
    };
  }, [refreshKey, openProfileOnClick]);

  // GET SELECTED BUSINESS FROM URL

  const selectedBusiness = clientId
    ? businesses.find(business => business.id === clientId) ?? null
    : null;

  // FORMIK

  const formik = useFormik({
    initialValues,

    onSubmit: async (values, { resetForm }) => {
      try {
        const payload = {
          ...values,
          contactPerson:
            values.contactMode === "New"
              ? `${values.firstName} ${values.lastName}`.trim()
              : values.contactPerson,
        };

        await addBusiness(payload);

        setPageNumber(1);
        setRefreshKey(previous => previous + 1);

        resetForm();
        setIsContactSectionOpen(false);
        setIsBusinessDrawerOpen(false);
      } catch (error) {
        console.error("Business registration error:", error);

        alert(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      }
    },
  });

  // DRAWER HANDLERS

  const handleOpenDrawer = () => {
    formik.resetForm();
    setIsContactSectionOpen(false);
    setIsBusinessDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    formik.resetForm();
    setIsContactSectionOpen(false);
    setIsBusinessDrawerOpen(false);
  };

  const handleRefresh = () => {
    setRefreshKey(previous => previous + 1);
  };

  // FILTER BUSINESSES

  const filteredBusinesses = businesses.filter(business => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (business.businessName ?? "").toLowerCase().includes(search) ||
      (business.businessType ?? "").toLowerCase().includes(search) ||
      (business.contactPerson ?? "").toLowerCase().includes(search) ||
      (business.email ?? "").toLowerCase().includes(search) ||
      (business.clientReference ?? "").toLowerCase().includes(search);

    const matchesBusinessType =
      openProfileOnClick ||
      search !== "" ||
      taxAccountBusinessTypes.some(
        type =>
          type.toLowerCase() ===
          (business.businessType ?? "").toLowerCase()
      );

    const currentStatus = business.status ?? "Active";

    const matchesStatus =
      statusFilter === "All Status" ||
      currentStatus.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesBusinessType && matchesStatus;
  });

  const displayedBusinesses = openProfileOnClick
    ? filteredBusinesses
    : filteredBusinesses.slice(
        (pageNumber - 1) * pageSize,
        pageNumber * pageSize
      );

  const displayTotalRecords = openProfileOnClick
    ? totalRecords
    : filteredBusinesses.length;

  const displayTotalPages = openProfileOnClick
    ? totalPages
    : Math.ceil(filteredBusinesses.length / pageSize);

  const contacts = businesses.filter(business =>
    Boolean(
      business.contactPerson?.trim() ||
      business.contactNumber?.trim() ||
      business.email?.trim()
    )
  );

  // PAGINATION

  const handlePreviousPage = () => {
    if (pageNumber > 1) {
      setPageNumber(previous => previous - 1);
    }
  };

  const handleNextPage = () => {
    if (pageNumber < displayTotalPages) {
      setPageNumber(previous => previous + 1);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= displayTotalPages) {
      setPageNumber(page);
    }
  };

  const startRecord =
    displayTotalRecords === 0
      ? 0
      : (pageNumber - 1) * pageSize + 1;

  const endRecord = Math.min(
    pageNumber * pageSize,
    displayTotalRecords
  );

  // PROFILE DISPLAY

  if (clientId && isLoading && !selectedBusiness) {
    return <p className="empty-message">Loading client profile...</p>;
  }

  if (clientId && fetchError) {
    return (
      <p className="empty-message" role="alert">
        {fetchError}
      </p>
    );
  }

  if (clientId && !isLoading && !selectedBusiness) {
    return <p className="empty-message">Client not found.</p>;
  }

  if (selectedBusiness && clientId) {
    return (
      <ClientProfile
        business={selectedBusiness}
        onBack={() => navigate("/Dashboard/BusinessClients")}
        onTaxReturns={() =>
          navigate(
            `/Dashboard/Clients/business/${selectedBusiness.id}/tax-returns`
          )
        }
      />
    );
  }

  return (
    <div className="clients-page">
      {/* TABS */}

      <div className="clients-tabs">
        {(
          [
            "Businesses",
            "Contacts",
            "Users Management",
          ] as TabType[]
        ).map(tab => (
          <button
            type="button"
            key={tab}
            className={`clients-tab ${
              activeTab === tab ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* BUSINESSES TAB */}

      {activeTab === "Businesses" && (
        <>
          <div className="business-toolbar">
            <div className="business-toolbar-left">
              <Button
                appearance="subtle"
                icon={<AddRegular />}
                onClick={handleOpenDrawer}
              >
                Add business
              </Button>

              <Button
                appearance="subtle"
                icon={<ArrowClockwiseRegular />}
                onClick={handleRefresh}
                disabled={isLoading}
              >
                Refresh
              </Button>
            </div>

            <div className="business-filters">
              <Input
                className="business-search"
                placeholder="Search..."
                contentBefore={<SearchRegular />}
                value={searchTerm}
                onChange={(_, data) => {
                  setSearchTerm(data.value);
                  setPageNumber(1);
                }}
              />

              <Dropdown
                className="business-status-filter"
                value={statusFilter}
                selectedOptions={[statusFilter]}
                onOptionSelect={(_, data) => {
                  setStatusFilter(data.optionValue ?? "All Status");
                  setPageNumber(1);
                }}
              >
                <Option value="All Status">All Status</Option>
                <Option value="Active">Active</Option>
                <Option value="Inactive">Inactive</Option>
              </Dropdown>
            </div>
          </div>

          {isLoading && (
            <p className="empty-message">Loading businesses...</p>
          )}

          {fetchError && (
            <p className="empty-message" role="alert">
              {fetchError}
            </p>
          )}

          {!isLoading && !fetchError && (
            displayedBusinesses.length === 0 ? (
              <p className="empty-message">No businesses found.</p>
            ) : (
              <div className="business-table-wrapper">
                <table className="business-table">
                  <thead>
                    <tr>
                      <th>Client Id</th>
                      <th>Business Name</th>
                      <th>Business Type</th>
                      <th>Contact Person</th>
                      <th>Phone Number</th>
                      <th>Email</th>
                      <th>Status</th>
                      <th>Notes</th>
                    </tr>
                  </thead>

                  <tbody>
                    {displayedBusinesses.map(business => (
                      <tr key={business.id}>
                        <td>{business.clientReference || "-"}</td>

                        <td>
                          <button
                            type="button"
                            className="business-name-link"
                            onClick={() => handleBusinessClick(business.id)}
                            style={{
                              border: "none",
                              background: "transparent",
                              padding: 0,
                              font: "inherit",
                              textDecoration: "underline",
                              cursor: "pointer",
                            }}
                          >
                            {business.businessName}
                          </button>
                        </td>

                        <td>{business.businessType}</td>
                        <td>{business.contactPerson || "-"}</td>
                        <td>{business.contactNumber || "-"}</td>
                        <td>{business.email || "-"}</td>

                        <td>
                          <span
                            className={`business-status ${(
                              business.status ?? "Active"
                            ).toLowerCase()}`}
                          >
                            {business.status ?? "Active"}
                          </span>
                        </td>

                        <td>{business.notes || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}

          {/* PAGINATION */}

          {!isLoading && !fetchError && displayTotalPages > 0 && (
            <div className="business-pagination">
              <div className="pagination-info">
                Showing {startRecord} - {endRecord} of{" "}
                {displayTotalRecords} businesses
              </div>

              <div className="pagination-buttons">
                <Button
                  appearance="secondary"
                  disabled={pageNumber === 1}
                  onClick={handlePreviousPage}
                >
                  Previous
                </Button>

                {Array.from(
                  { length: displayTotalPages },
                  (_, index) => index + 1
                ).map(page => (
                  <Button
                    key={page}
                    appearance={
                      pageNumber === page ? "primary" : "secondary"
                    }
                    onClick={() => handlePageChange(page)}
                  >
                    {page}
                  </Button>
                ))}

                <Button
                  appearance="secondary"
                  disabled={pageNumber >= displayTotalPages}
                  onClick={handleNextPage}
                >
                  Next
                </Button>
              </div>

              <div>
                <span>Rows per page: </span>

                <select
                  value={pageSize}
                  onChange={event => {
                    setPageSize(Number(event.target.value));
                    setPageNumber(1);
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </div>
            </div>
          )}
        </>
      )}

      {/* CONTACTS TAB */}

      {activeTab === "Contacts" && (
        <div className="clients-list">
          <h3>Contacts</h3>

          {isLoading ? (
            <p className="empty-message">Loading contacts...</p>
          ) : fetchError ? (
            <p className="empty-message" role="alert">
              {fetchError}
            </p>
          ) : contacts.length === 0 ? (
            <p className="empty-message">
              No contacts available yet.
            </p>
          ) : (
            <div className="business-table-wrapper">
              <table className="business-table">
                <thead>
                  <tr>
                    <th>Contact Name</th>
                    <th>Phone Number</th>
                    <th>Email</th>
                    <th>Notes</th>
                    <th>Associated Business</th>
                  </tr>
                </thead>

                <tbody>
                  {contacts.map(business => (
                    <tr key={business.id}>
                      <td>{business.contactPerson || "-"}</td>
                      <td>{business.contactNumber || "-"}</td>
                      <td>{business.email || "-"}</td>
                      <td>{business.notes || "-"}</td>

                      <td>
                        <button
                          type="button"
                          className="business-name-link"
                          onClick={() => handleBusinessClick(business.id)}
                          style={{
                            border: "none",
                            background: "transparent",
                            padding: 0,
                            font: "inherit",
                            cursor: "pointer",
                          }}
                        >
                          {business.businessName}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ADD BUSINESS DRAWER */}

      <Drawer
        className="business-drawer"
        type="overlay"
        position="end"
        size="medium"
        open={isBusinessDrawerOpen}
        onOpenChange={(_, data) => {
          if (!data.open) handleCloseDrawer();
        }}
      >
        <DrawerHeader>
          <DrawerHeaderTitle
            action={
              <Button
                appearance="subtle"
                icon={<DismissRegular />}
                onClick={handleCloseDrawer}
              />
            }
          >
            Add business
          </DrawerHeaderTitle>
        </DrawerHeader>

        <DrawerBody>
          <form
            className="business-form"
            onSubmit={formik.handleSubmit}
          >
            <div className="form-row">
              <Field label="Type" required>
                <Dropdown
                  placeholder="Select Type"
                  value={formik.values.businessType}
                  selectedOptions={
                    formik.values.businessType
                      ? [formik.values.businessType]
                      : []
                  }
                  onOptionSelect={(_, data) =>
                    formik.setFieldValue(
                      "businessType",
                      data.optionValue ?? ""
                    )
                  }
                >
                  {businessTypes.map(type => (
                    <Option key={type} value={type}>
                      {type}
                    </Option>
                  ))}
                </Dropdown>
              </Field>

              <Field label="Business name or number" required>
                <Input
                  name="businessName"
                  value={formik.values.businessName}
                  onChange={formik.handleChange}
                  placeholder="Enter business name or number"
                />
              </Field>
            </div>

            <div className="contact-section">
              <button
                type="button"
                className="contact-section-header"
                onClick={() =>
                  setIsContactSectionOpen(previous => !previous)
                }
                aria-expanded={isContactSectionOpen}
              >
                <span>
                  {isContactSectionOpen ? "− Contact" : "+ Contact"}
                </span>
              </button>

              {isContactSectionOpen && (
                <div className="contact-section-body">
                  <RadioGroup
                    layout="horizontal"
                    value={formik.values.contactMode}
                    onChange={(_, data) =>
                      formik.setFieldValue("contactMode", data.value)
                    }
                  >
                    <Radio value="New" label="Add new contact" />
                    <Radio
                      value="Existing"
                      label="Link with existing contact"
                    />
                  </RadioGroup>

                  {formik.values.contactMode === "New" ? (
                    <>
                      <Field label="Name">
                        <div className="form-row">
                          <Input
                            placeholder="First name"
                            value={formik.values.firstName}
                            onChange={(_, data) =>
                              formik.setFieldValue("firstName", data.value)
                            }
                          />

                          <Input
                            placeholder="Last name"
                            value={formik.values.lastName}
                            onChange={(_, data) =>
                              formik.setFieldValue("lastName", data.value)
                            }
                          />
                        </div>
                      </Field>

                      <Field label="Alias">
                        <Input
                          placeholder="Enter alias"
                          value={formik.values.alias}
                          onChange={(_, data) =>
                            formik.setFieldValue("alias", data.value)
                          }
                        />
                      </Field>

                      <div className="form-row">
                        <Field label="Designation">
                          <Input
                            value={formik.values.designation}
                            onChange={(_, data) =>
                              formik.setFieldValue("designation", data.value)
                            }
                          />
                        </Field>

                        <Field label="Mode">
                          <Dropdown
                            placeholder="Select"
                            value={formik.values.mode}
                            selectedOptions={
                              formik.values.mode
                                ? [formik.values.mode]
                                : []
                            }
                            onOptionSelect={(_, data) =>
                              formik.setFieldValue(
                                "mode",
                                data.optionValue ?? ""
                              )
                            }
                          >
                            <Option value="Primary">Primary</Option>
                            <Option value="Secondary">Secondary</Option>
                          </Dropdown>
                        </Field>
                      </div>

                      <Field label="Phone number">
                        <div className="form-row">
                          <Input
                            type="tel"
                            placeholder="Phone number"
                            value={formik.values.contactNumber}
                            onChange={(_, data) =>
                              formik.setFieldValue(
                                "contactNumber",
                                data.value
                              )
                            }
                          />

                          <Dropdown
                            value={formik.values.phoneType}
                            selectedOptions={
                              formik.values.phoneType
                                ? [formik.values.phoneType]
                                : []
                            }
                            onOptionSelect={(_, data) =>
                              formik.setFieldValue(
                                "phoneType",
                                data.optionValue ?? "Work"
                              )
                            }
                          >
                            <Option value="Home">Home</Option>
                            <Option value="Work">Work</Option>
                            <Option value="Mobile">Mobile</Option>
                          </Dropdown>
                        </div>
                      </Field>

                      <Field label="Email">
                        <div className="form-row">
                          <Input
                            type="email"
                            placeholder="Email address"
                            value={formik.values.email}
                            onChange={(_, data) =>
                              formik.setFieldValue("email", data.value)
                            }
                          />

                          <Dropdown
                            value={formik.values.emailType}
                            selectedOptions={
                              formik.values.emailType
                                ? [formik.values.emailType]
                                : []
                            }
                            onOptionSelect={(_, data) =>
                              formik.setFieldValue(
                                "emailType",
                                data.optionValue ?? "Work"
                              )
                            }
                          >
                            <Option value="Home">Home</Option>
                            <Option value="Work">Work</Option>
                          </Dropdown>
                        </div>
                      </Field>

                      <Field label="Notes">
                        <Textarea
                          value={formik.values.notes}
                          onChange={(_, data) =>
                            formik.setFieldValue("notes", data.value)
                          }
                          resize="vertical"
                        />
                      </Field>
                    </>
                  ) : (
                    <Field label="Existing Contact ID">
                      <Input
                        placeholder="Enter existing contact ID"
                        value={formik.values.existingContactId}
                        onChange={(_, data) =>
                          formik.setFieldValue(
                            "existingContactId",
                            data.value
                          )
                        }
                      />
                    </Field>
                  )}
                </div>
              )}
            </div>

            <div className="form-actions">
              <Button
                type="button"
                appearance="secondary"
                onClick={handleCloseDrawer}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                appearance="primary"
                disabled={
                  formik.isSubmitting ||
                  !formik.values.businessName.trim() ||
                  !formik.values.businessType.trim() ||
                  (
                    isContactSectionOpen &&
                    formik.values.contactMode === "Existing" &&
                    !formik.values.existingContactId.trim()
                  )
                }
              >
                {formik.isSubmitting ? "Saving..." : "Save"}
              </Button>
            </div>
          </form>
        </DrawerBody>
      </Drawer>
    </div>
  );
};

export default Clients;
