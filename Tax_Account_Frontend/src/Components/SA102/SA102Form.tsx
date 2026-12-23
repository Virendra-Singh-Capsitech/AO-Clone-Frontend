
// // import { useEffect, useState } from "react";
// // import {
// //   Button,
// //   Checkbox,
// //   Dialog,
// //   DialogSurface,
// //   DialogBody,
// //   DialogTitle,
// //   DialogActions,
// //   Input,
// //   Spinner,
// // } from "@fluentui/react-components";

// // import { useSA102ReturnContext } from "../../Context/SA102ReturnContext";

// // import type { SA102FormData } from "../../Services/AuthService";

// // const numberFields = [
// //   "box1", "box1_1", "box2", "box3", "box3_1", "cl1",
// //   "box7_3", "box7_4",
// //   "box9", "box10", "box11", "box12", "box13",
// //   "box14", "box15", "box16", "box17", "box18", "box19", "box20",
// // ] as const;

// // const textFields = ["box4", "box5", "box7_1", "box7_2"] as const;

// // const checkboxFields = ["box6", "box7", "box8", "box8_1"] as const;

// // const SA102Form = () => {
// //   const {
// //     sa102Return,
// //     employers,
// //     selectedFormId,
// //     isLoading,
// //     addEmployer,
// //     selectEmployer,
// //     setValue,
// //   } = useSA102ReturnContext();

// //   const [values, setValues] = useState<SA102FormData | null>(null);
// //   const [showDialog, setShowDialog] = useState(false);
// //   const [employerName, setEmployerName] = useState("");
// //   const [payeReference, setPayeReference] = useState("");
// //   const [saving, setSaving] = useState(false);

// //   // LOAD SELECTED EMPLOYER DATA
// //   useEffect(() => {
// //     setValues(sa102Return);
// //   }, [sa102Return]);

// //   // ADD EMPLOYER
// //   const handleAddEmployer = async () => {
// //     if (!employerName.trim() || !payeReference.trim()) return;

// //     try {
// //       setSaving(true);
// //       await addEmployer(employerName, payeReference);
// //       setEmployerName("");
// //       setPayeReference("");
// //       setShowDialog(false);
// //     } catch (error) {
// //       console.error("Failed to add employer:", error);
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   // HANDLE FIELD CHANGE
// //   const handleChange = (
// //     field: keyof SA102FormData,
// //     value: string | number | boolean | null
// //   ) => {
// //     setValues((prev) => prev ? { ...prev, [field]: value } : prev);
// //   };

// //   // SAVE FIELD ON BLUR
// //   const handleBlur = async (field: keyof SA102FormData) => {
// //     if (!values) return;

// //     let value = values[field];

// //     if (numberFields.includes(field as typeof numberFields[number])) {
// //       value = value === "" || value == null ? 0 : Number(value);

// //       if (!Number.isFinite(value)) return;
// //     }

// //     try {
// //       await setValue(field, value);
// //     } catch (error) {
// //       console.error(`Failed to save ${field}:`, error);
// //     }
// //   };

// //   if (isLoading) {
// //     return <Spinner label="Loading SA102 form..." />;
// //   }

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <div style={{
// //         display: "flex",
// //         justifyContent: "space-between",
// //         alignItems: "center",
// //         marginBottom: "20px",
// //       }}>
// //         <h2>Employment Details (SA102)</h2>

// //         <Button appearance="primary" onClick={() => setShowDialog(true)}>
// //           Add Employer
// //         </Button>
// //       </div>

// //       {/* EMPLOYER LIST */}
// //       <div style={{
// //         display: "flex",
// //         gap: "10px",
// //         flexWrap: "wrap",
// //         marginBottom: "20px",
// //       }}>
// //         {employers.map((employer) => (
// //           <Button
// //             key={employer.id}
// //             appearance={selectedFormId === employer.id ? "primary" : "outline"}
// //             onClick={() => selectEmployer(employer.id)}
// //           >
// //             {employer.name}
// //           </Button>
// //         ))}
// //       </div>

// //       {/* ADD EMPLOYER DIALOG */}
// //       <Dialog
// //         open={showDialog}
// //         onOpenChange={(_, data) => setShowDialog(data.open)}
// //       >
// //         <DialogSurface>
// //           <DialogBody>
// //             <DialogTitle>Add Employer</DialogTitle>

// //             <Input
// //               placeholder="Employer Name"
// //               value={employerName}
// //               onChange={(_, data) => setEmployerName(data.value)}
// //             />

// //             <Input
// //               placeholder="PAYE Reference"
// //               value={payeReference}
// //               onChange={(_, data) => setPayeReference(data.value)}
// //             />

// //             <DialogActions>
// //               <Button
// //                 appearance="secondary"
// //                 onClick={() => setShowDialog(false)}
// //               >
// //                 Cancel
// //               </Button>

// //               <Button
// //                 appearance="primary"
// //                 disabled={saving || !employerName.trim() || !payeReference.trim()}
// //                 onClick={handleAddEmployer}
// //               >
// //                 {saving ? "Saving..." : "Save"}
// //               </Button>
// //             </DialogActions>
// //           </DialogBody>
// //         </DialogSurface>
// //       </Dialog>

// //       {/* SA102 FORM */}
// //       {!values ? (
// //         <p>Select an employer or add a new employer to open SA102.</p>
// //       ) : (
// //         <div>
// //           <h3>Employer Information</h3>

// //           <div style={{
// //             display: "grid",
// //             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
// //             gap: "15px",
// //             marginBottom: "20px",
// //           }}>
// //             {textFields.map((field) => (
// //               <div key={field}>
// //                 <label>{field.toUpperCase()}</label>
// //                 <Input
// //                   value={String(values[field] ?? "")}
// //                   onChange={(_, data) => handleChange(field, data.value)}
// //                   onBlur={() => handleBlur(field)}
// //                 />
// //               </div>
// //             ))}
// //           </div>

// //           <h3>Employment Details</h3>

// //           <div style={{
// //             display: "grid",
// //             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
// //             gap: "15px",
// //           }}>
// //             {numberFields.map((field) => (
// //               <div key={field}>
// //                 <label>{field.toUpperCase()}</label>
// //                 <Input
// //                   type="number"
// //                   value={String(values[field] ?? "")}
// //                   onChange={(_, data) => handleChange(
// //                     field,
// //                     data.value === "" ? "" : Number(data.value)
// //                   )}
// //                   onBlur={() => handleBlur(field)}
// //                 />
// //               </div>
// //             ))}
// //           </div>

// //           <h3 style={{ marginTop: "20px" }}>Additional Information</h3>

// //           <div style={{
// //             display: "flex",
// //             gap: "20px",
// //             flexWrap: "wrap",
// //           }}>
// //             {checkboxFields.map((field) => (
// //               <Checkbox
// //                 key={field}
// //                 label={field.toUpperCase()}
// //                 checked={Boolean(values[field])}
// //                 onChange={(_, data) => {
// //                   handleChange(field, data.checked);
// //                 }}
// //                 onBlur={() => handleBlur(field)}
// //               />
// //             ))}
// //           </div>

// //           <div style={{
// //             display: "grid",
// //             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
// //             gap: "15px",
// //             marginTop: "20px",
// //           }}>
// //             {(["empCeased", "box6_1"] as const).map((field) => (
// //               <div key={field}>
// //                 <label>{field === "empCeased" ? "Employment ceased" : "Box 6.1"}</label>
// //                 <Input
// //                   type="date"
// //                   value={values[field] ? String(values[field]).slice(0, 10) : ""}
// //                   onChange={(_, data) => handleChange(field, data.value || null)}
// //                   onBlur={() => handleBlur(field)}
// //                 />
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default SA102Form;





// import { useEffect, useState } from "react";
// import {
//   Button,
//   Checkbox,
//   Dialog,
//   DialogSurface,
//   DialogBody,
//   DialogTitle,
//   DialogActions,
//   Input,
//   Spinner,
// } from "@fluentui/react-components";

// import { useSA102ReturnContext } from "../../Context/SA102ReturnContext";
// import type { SA102FormData } from "../../Services/AuthService";


// const numberFields = [
//   "box1", "box1_1", "box2", "box3", "box3_1", "cl1",
//   "box7_3", "box7_4", "box9", "box10", "box11", "box12",
//   "box13", "box14", "box15", "box16", "box17", "box18",
//   "box19", "box20",
// ] as const;

// const textFields = ["box7_1", "box7_2"] as const;

// const checkboxFields = ["box6", "box7", "box8", "box8_1"] as const;

// const SA102Form = () => {
//   const {
//     sa102Return,
//     employers,
//     selectedFormId,
//     isLoading,
//     addEmployer,
//     selectEmployer,
//     setValue,
//   } = useSA102ReturnContext();

//   const [values, setValues] = useState<SA102FormData | null>(null);
//   const [showDialog, setShowDialog] = useState(true);
//   const [employerName, setEmployerName] = useState("");
//   const [payeReference, setPayeReference] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   // LOAD SELECTED EMPLOYER
//   useEffect(() => {
//     setValues(sa102Return);
//   }, [sa102Return]);

//   // ADD EMPLOYER
//   const handleAddEmployer = async () => {
//     if (!employerName.trim() || !payeReference.trim()) {
//       setError("Employer name and PAYE reference are required.");
//       return;
//     }

//     try {
//       setSaving(true);
//       setError("");

//       await addEmployer(employerName.trim(), payeReference.trim());

//       setEmployerName("");
//       setPayeReference("");
//       setShowDialog(false);
//       setShowForm(false);
//     } catch (error) {
//       setError(error instanceof Error ? error.message : "Failed to add employer.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // OPEN EMPLOYER FORM
//   const handleEditEmployer = async (formId: number) => {
//     try {
//       setError("");
//       await selectEmployer(formId);
//       setShowForm(true);
//     } catch (error) {
//       setError(error instanceof Error ? error.message : "Failed to load employer.");
//     }
//   };

//   // CHANGE FIELD VALUE
//   const handleChange = (
//     field: keyof SA102FormData,
//     value: string | number | boolean | null
//   ) => {
//     setValues((prev) => prev ? { ...prev, [field]: value } : prev);
//   };

//   // SAVE FIELD ON BLUR
//   const handleBlur = async (field: keyof SA102FormData) => {
//     if (!values || !selectedFormId) return;

//     try {
//       setError("");
//       await setValue(field, values[field]);
//     } catch (error) {
//       setError(error instanceof Error ? error.message : `Failed to save ${field}.`);
//     }
//   };

//   if (isLoading) {
//     return <Spinner label="Loading SA102 form..." />;
//   }

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: "20px",
//       }}>
//         <h2>Employment (SA102)</h2>

//         {!showForm && (
//           <Button appearance="primary" onClick={() => {
//             setError("");
//             setShowDialog(true);
//           }}>
//             Add Employer
//           </Button>
//         )}
//       </div>

//       {error && (
//         <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>
//       )}

//       {/* EMPLOYER POPUP */}
//       <Dialog
//         open={showDialog}
//         onOpenChange={(_, data) => setShowDialog(data.open)}
//       >
//         <DialogSurface>
//           <DialogBody>
//             <DialogTitle>Add Employer Details</DialogTitle>

//             <div style={{ display: "grid", gap: "15px" }}>
//               <Input
//                 placeholder="Employer Name"
//                 value={employerName}
//                 onChange={(_, data) => setEmployerName(data.value)}
//               />

//               <Input
//                 placeholder="PAYE Reference"
//                 value={payeReference}
//                 onChange={(_, data) => setPayeReference(data.value)}
//               />
//             </div>

//             <DialogActions>
//               <Button
//                 appearance="secondary"
//                 onClick={() => setShowDialog(false)}
//               >
//                 Cancel
//               </Button>

//               <Button
//                 appearance="primary"
//                 disabled={saving}
//                 onClick={handleAddEmployer}
//               >
//                 {saving ? "Saving..." : "Save"}
//               </Button>
//             </DialogActions>
//           </DialogBody>
//         </DialogSurface>
//       </Dialog>

//       {/* EMPLOYER CARDS */}
//       {!showForm && (
//         <div style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
//           gap: "15px",
//         }}>
//           {employers.map((employer) => (
//             <div
//               key={employer.id}
//               style={{
//                 border: "1px solid #ddd",
//                 borderRadius: "8px",
//                 padding: "18px",
//               }}
//             >
//               <h3 style={{ marginTop: 0 }}>{employer.name}</h3>

//               <p style={{ color: "#666" }}>
//                 PAYE Reference: {employer.utr}
//               </p>

//               <Button
//                 appearance="primary"
//                 onClick={() => handleEditEmployer(employer.id)}
//               >
//                 Edit
//               </Button>
//             </div>
//           ))}

//           {employers.length === 0 && (
//             <p>No employer added yet. Click Add Employer to continue.</p>
//           )}
//         </div>
//       )}

//       {/* COMPLETE SA102 FORM */}
//       {showForm && values && (
//         <div>
//           <div style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "20px",
//           }}>
//             <h3>{values.name}</h3>

//             <Button
//               appearance="secondary"
//               onClick={() => setShowForm(false)}
//             >
//               Back to Employers
//             </Button>
//           </div>

//           <h3>Employer Details</h3>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//             marginBottom: "25px",
//           }}>
//             <div>
//               <label>Employer Name (Box 5)</label>
//               <Input
//                 value={values.box5 ?? ""}
//                 onChange={(_, data) => handleChange("box5", data.value)}
//                 onBlur={() => handleBlur("box5")}
//               />
//             </div>

//             <div>
//               <label>PAYE Reference (Box 4)</label>
//               <Input
//                 value={values.box4 ?? ""}
//                 onChange={(_, data) => handleChange("box4", data.value)}
//                 onBlur={() => handleBlur("box4")}
//               />
//             </div>
//           </div>

//           <h3>Employment Income</h3>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//           }}>
//             {numberFields.map((field) => (
//               <div key={field}>
//                 <label>{field.toUpperCase()}</label>
//                 <Input
//                   type="number"
//                   value={String(values[field] ?? "")}
//                   onChange={(_, data) => handleChange(
//                     field,
//                     data.value === "" ? 0 : Number(data.value)
//                   )}
//                   onBlur={() => handleBlur(field)}
//                 />
//               </div>
//             ))}
//           </div>

//           <h3 style={{ marginTop: "25px" }}>Other Information</h3>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//           }}>
//             {textFields.map((field) => (
//               <div key={field}>
//                 <label>{field.toUpperCase()}</label>
//                 <Input
//                   value={String(values[field] ?? "")}
//                   onChange={(_, data) => handleChange(field, data.value)}
//                   onBlur={() => handleBlur(field)}
//                 />
//               </div>
//             ))}
//           </div>

//           <div style={{ marginTop: "20px", display: "grid", gap: "15px" }}>
//             {checkboxFields.map((field) => (
//               <Checkbox
//                 key={field}
//                 label={field.toUpperCase()}
//                 checked={Boolean(values[field])}
//                 onChange={(_, data) => {
//                   const checked = Boolean(data.checked);
//                   handleChange(field, checked);

//                   setValue(field, checked).catch((error) => {
//                     setError(error instanceof Error ? error.message : "Failed to save.");
//                   });
//                 }}
//               />
//             ))}
//           </div>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//             marginTop: "20px",
//           }}>
//             {(["empCeased", "box6_1"] as const).map((field) => (
//               <div key={field}>
//                 <label>{field === "empCeased" ? "Employment ceased" : "Box 6.1"}</label>
//                 <Input
//                   type="date"
//                   value={values[field] ? String(values[field]).slice(0, 10) : ""}
//                   onChange={(_, data) => handleChange(field, data.value || null)}
//                   onBlur={() => handleBlur(field)}
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SA102Form;



// import { useEffect, useState } from "react";
// import {
//   Button,
//   Checkbox,
//   Dialog,
//   DialogSurface,
//   DialogBody,
//   DialogTitle,
//   DialogActions,
//   Input,
//   Spinner,
// } from "@fluentui/react-components";


// import { useSA102ReturnContext } from "../../Context/SA102ReturnContext";
// import type { SA102FormData } from "../../Services/AuthService";

// const numberFields = [
//   "box1", "box1_1", "box2", "box3", "box3_1", "cl1",
//   "box7_3", "box7_4", "box9", "box10", "box11", "box12",
//   "box13", "box14", "box15", "box16", "box17", "box18",
//   "box19", "box20",
// ] as const;

// const textFields = ["box7_1", "box7_2"] as const;
// const checkboxFields = ["box6", "box7", "box8", "box8_1"] as const;

// const SA102Form = () => {
//   const {
//     sa102Return,
//     employers,
//     selectedFormId,
//     isLoading,
//     addEmployer,
//     selectEmployer,
//     setValue,
//   } = useSA102ReturnContext();

//   const [values, setValues] = useState<SA102FormData | null>(null);
//   const [showDialog, setShowDialog] = useState(false);
//   const [employerName, setEmployerName] = useState("");
//   const [payeReference, setPayeReference] = useState("");
//   const [showForm, setShowForm] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     setValues(sa102Return);
//   }, [sa102Return]);

//   const handleAddEmployer = async () => {
//     if (!employerName.trim() || !payeReference.trim()) {
//       setError("Employer name and PAYE reference are required.");
//       return;
//     }

//     try {
//       setSaving(true);
//       setError("");

//       await addEmployer(employerName.trim(), payeReference.trim());

//       setEmployerName("");
//       setPayeReference("");
//       setShowDialog(false);
//       setShowForm(false);
//     } catch (error) {
//       setError(error instanceof Error ? error.message : "Failed to add employer.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleEditEmployer = async (formId: number) => {
//     try {
//       setError("");
//       await selectEmployer(formId);
//       setShowForm(true);
//     } catch (error) {
//       setError(error instanceof Error ? error.message : "Failed to load employer.");
//     }
//   };

//   const handleChange = (
//     field: keyof SA102FormData,
//     value: string | number | boolean | null
//   ) => {
//     setValues((prev) => prev ? { ...prev, [field]: value } : prev);
//   };

//   const handleBlur = async (field: keyof SA102FormData) => {
//     if (!values || selectedFormId === null) return;

//     try {
//       setError("");
//       await setValue(field, values[field]);
//     } catch (error) {
//       setError(error instanceof Error ? error.message : `Failed to save ${field}.`);
//     }
//   };

//   if (isLoading && !showForm && employers.length === 0) {
//     return <Spinner label="Loading employers..." />;
//   }

//   return (
//     <div style={{ padding: "20px" }}>
//       <div style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         marginBottom: "20px",
//       }}>
//         <h2>Employment (SA102)</h2>

//         {!showForm && (
//           <Button
//             appearance="primary"
//             onClick={() => {
//               setError("");
//               setShowDialog(true);
//             }}
//           >
//             Add Employer
//           </Button>
//         )}
//       </div>

//       {error && (
//         <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>
//       )}

//       <Dialog
//         open={showDialog}
//         onOpenChange={(_, data) => setShowDialog(data.open)}
//       >
//         <DialogSurface>
//           <DialogBody>
//             <DialogTitle>Add Employer Details</DialogTitle>

//             <div style={{ display: "grid", gap: "15px" }}>
//               <Input
//                 placeholder="Employer Name"
//                 value={employerName}
//                 onChange={(_, data) => setEmployerName(data.value)}
//               />

//               <Input
//                 placeholder="PAYE Reference"
//                 value={payeReference}
//                 onChange={(_, data) => setPayeReference(data.value)}
//               />
//             </div>

//             <DialogActions>
//               <Button
//                 appearance="secondary"
//                 onClick={() => setShowDialog(false)}
//               >
//                 Cancel
//               </Button>

//               <Button
//                 appearance="primary"
//                 disabled={saving}
//                 onClick={handleAddEmployer}
//               >
//                 {saving ? "Saving..." : "Save"}
//               </Button>
//             </DialogActions>
//           </DialogBody>
//         </DialogSurface>
//       </Dialog>

//       {!showForm && (
//         <div style={{
//           display: "grid",
//           gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
//           gap: "15px",
//         }}>
//           {employers.map((employer) => (
//             <div
//               key={employer.id}
//               style={{
//                 border: "1px solid #ddd",
//                 borderRadius: "8px",
//                 padding: "18px",
//               }}
//             >
//               <h3 style={{ marginTop: 0 }}>
//                 {employer.name}
//               </h3>

//               <p style={{ color: "#666" }}>
//                 PAYE Reference: {employer.utr}
//               </p>

//               <Button
//                 appearance="primary"
//                 onClick={() => handleEditEmployer(employer.id)}
//               >
//                 Edit
//               </Button>
//             </div>
//           ))}

//           {!isLoading && employers.length === 0 && (
//             <p>No employer added yet. Click Add Employer to continue.</p>
//           )}
//         </div>
//       )}

//       {showForm && values && (
//         <div>
//           <div style={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             marginBottom: "20px",
//           }}>
//             <h3>{values.name}</h3>

//             <Button
//               appearance="secondary"
//               onClick={() => setShowForm(false)}
//             >
//               Back to Employers
//             </Button>
//           </div>

//           <h3>Employer Details</h3>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//             marginBottom: "25px",
//           }}>
//             <div>
//               <label>Employer Name (Box 5)</label>
//               <Input
//                 value={values.box5 ?? ""}
//                 onChange={(_, data) => handleChange("box5", data.value)}
//                 onBlur={() => handleBlur("box5")}
//               />
//             </div>

//             <div>
//               <label>PAYE Reference (Box 4)</label>
//               <Input
//                 value={values.box4 ?? ""}
//                 onChange={(_, data) => handleChange("box4", data.value)}
//                 onBlur={() => handleBlur("box4")}
//               />
//             </div>
//           </div>

//           <h3>Employment Income</h3>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//           }}>
//             {numberFields.map((field) => (
//               <div key={field}>
//                 <label>{field.toUpperCase()}</label>
//                 <Input
//                   type="number"
//                   value={String(values[field] ?? "")}
//                   onChange={(_, data) =>
//                     handleChange(field, data.value === "" ? 0 : Number(data.value))
//                   }
//                   onBlur={() => handleBlur(field)}
//                 />
//               </div>
//             ))}
//           </div>

//           <h3 style={{ marginTop: "25px" }}>Other Information</h3>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//           }}>
//             {textFields.map((field) => (
//               <div key={field}>
//                 <label>{field.toUpperCase()}</label>
//                 <Input
//                   value={String(values[field] ?? "")}
//                   onChange={(_, data) => handleChange(field, data.value)}
//                   onBlur={() => handleBlur(field)}
//                 />
//               </div>
//             ))}
//           </div>

//           <div style={{ marginTop: "20px", display: "grid", gap: "15px" }}>
//             {checkboxFields.map((field) => (
//               <Checkbox
//                 key={field}
//                 label={field.toUpperCase()}
//                 checked={Boolean(values[field])}
//                 onChange={(_, data) => {
//                   const checked = Boolean(data.checked);
//                   handleChange(field, checked);

//                   setValue(field, checked).catch((error) => {
//                     setError(error instanceof Error ? error.message : "Failed to save.");
//                   });
//                 }}
//               />
//             ))}
//           </div>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
//             gap: "15px",
//             marginTop: "20px",
//           }}>
//             {(["empCeased", "box6_1"] as const).map((field) => (
//               <div key={field}>
//                 <label>{field === "empCeased" ? "Employment ceased" : "Box 6.1"}</label>
//                 <Input
//                   type="date"
//                   value={values[field] ? String(values[field]).slice(0, 10) : ""}
//                   onChange={(_, data) => handleChange(field, data.value || null)}
//                   onBlur={() => handleBlur(field)}
//                 />
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SA102Form;




import { useEffect, useState } from "react";

import {
  Button,
  Checkbox,
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogActions,
  Input,
  Spinner,
  Tooltip,
} from "@fluentui/react-components";

import {
  EditRegular,
  DeleteRegular,
} from "@fluentui/react-icons";

import { useSA102ReturnContext } from "../../Context/SA102ReturnContext";
import type { SA102FormData } from "../../Services/AuthService";

// ==========================================
// FIELD CONFIGURATION
// ==========================================

const numberFields = [
  "box1", "box1_1", "box2", "box3", "box3_1",
  "cl1", "box7_3", "box7_4", "box9", "box10",
  "box11", "box12", "box13", "box14", "box15",
  "box16", "box17", "box18", "box19", "box20",
] as const;

const textFields = ["box7_1", "box7_2"] as const;

const checkboxFields = [
  "box6", "box7", "box8", "box8_1",
] as const;

// ==========================================
// FIELD DESCRIPTIONS
// ==========================================

const fieldDescriptions: Record<string, string> = {
  box1: "Gross pay from this employment",
  box1_1: "Payrolled benefits included in box 1 which affect your student loan repayments",
  box2: "Tax deducted from above",
  box3: "Tips (not included on P60)",
  box3_1: "Additional employment income",
  cl1: "Class 1 NICable earnings between the PT and UEL",
  box4: "PAYE Reference Number",
  box5: "Employer Name",
  box6: "Company Director",
  box6_1: "Ceased to be a director during the year",
  box7: "Close company",
  box7_1: "Name of this close company",
  box7_2: "Registration number of this close company",
  box7_3: "Dividends you received from this close company",
  box7_4: "Percentage shareholding in this close company",
  box8: "Off-payroll Working Engagements",
  box8_1: "Additional off-payroll information",
  box9: "Company cars and vans",
  box10: "Fuel for company cars and vans",
  box11: "Private medical and dental insurance",
  box12: "Vouchers, credit cards and excess mileage allowance",
  box13: "Goods and other assets provided by your employer",
  box14: "Accommodation provided by your employer",
  box15: "Other benefits (including interest-free and low interest loans)",
  box16: "Expenses payments received and balancing charges",
  box17: "Business travel and subsistence expenses",
  box18: "Fixed deductions for expenses",
  box19: "Professional fees and subscriptions",
  box20: "Other expenses and capital allowances",
  empCeased: "Employment ceased on",
};

// ==========================================
// FORM SECTIONS
// ==========================================

const formSections = [
  {
    title: "Incomes",
    fields: ["box1", "box1_1", "box2", "box3", "box3_1"],
  },
  {
    title: "Company Director",
    fields: [
      "box6", "box6_1", "box7", "box7_1",
      "box7_2", "box7_3", "box7_4",
    ],
  },
  {
    title: "Off-payroll Working Engagements",
    fields: ["box8", "box8_1"],
  },
  {
    title: "Benefits",
    fields: [
      "box9", "box10", "box11", "box12",
      "box13", "box14", "box15", "box16",
    ],
  },
  {
    title: "Employment Expenses",
    fields: ["box17", "box18", "box19", "box20", "cl1"],
  },
] as const;

// ==========================================
// COMPONENT
// ==========================================

const SA102Form = () => {
  const {
    sa102Return,
    employers,
    selectedFormId,
    isLoading,
    addEmployer,
    selectEmployer,
    setValue,
    deleteEmployer,
  } = useSA102ReturnContext();

  const [values, setValues] = useState<SA102FormData | null>(null);
  const [showDialog, setShowDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [employerToDelete, setEmployerToDelete] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [employerName, setEmployerName] = useState("");
  const [payeReference, setPayeReference] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(sa102Return);
  }, [sa102Return]);

  // ==========================================
  // ADD EMPLOYER
  // ==========================================

  const handleAddEmployer = async () => {
    if (!employerName.trim() || !payeReference.trim()) {
      setError("Employer name and PAYE reference are required.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await addEmployer(employerName.trim(), payeReference.trim());

      setEmployerName("");
      setPayeReference("");
      setShowDialog(false);
      setShowForm(false);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to add employer."
      );
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // EDIT EMPLOYER
  // ==========================================

  const handleEditEmployer = async (formId: number) => {
    try {
      setError("");
      await selectEmployer(formId);
      setShowForm(true);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to load employer."
      );
    }
  };

  // ==========================================
  // DELETE EMPLOYER
  // ==========================================

  const handleDeleteEmployer = async () => {
    if (employerToDelete === null) return;

    try {
      setDeleting(true);
      setError("");

      await deleteEmployer(employerToDelete);

      setShowDeleteDialog(false);
      setEmployerToDelete(null);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to delete employer."
      );
    } finally {
      setDeleting(false);
    }
  };

  // ==========================================
  // HANDLE FIELD CHANGE
  // ==========================================

  const handleChange = (
    field: keyof SA102FormData,
    value: string | number | boolean | null
  ) => {
    setValues((prev) => (prev ? { ...prev, [field]: value } : prev));
  };

  // ==========================================
  // SAVE FIELD ON BLUR
  // ==========================================

  const handleBlur = async (field: keyof SA102FormData) => {
    if (!values || selectedFormId === null) return;

    try {
      setError("");
      await setValue(field, values[field]);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : `Failed to save ${field}.`
      );
    }
  };

  // ==========================================
  // GET BOX NUMBER
  // ==========================================

  const getBoxNumber = (field: string) => {
    if (field === "empCeased" || field === "cl1") return "";

    return field.replace("box", "").replace("_", ".");
  };

  // ==========================================
  // RENDER FIELD INPUT
  // ==========================================

  const renderFieldInput = (field: keyof SA102FormData) => {
    if (!values) return null;

    if (numberFields.includes(field as (typeof numberFields)[number])) {
      return (
        <Input
          type="number"
          value={String(values[field] ?? "")}
          onChange={(_, data) =>
            handleChange(field, data.value === "" ? 0 : Number(data.value))
          }
          onBlur={() => handleBlur(field)}
          style={{ width: "100%" }}
        />
      );
    }

    if (textFields.includes(field as (typeof textFields)[number])) {
      return (
        <Input
          value={String(values[field] ?? "")}
          onChange={(_, data) => handleChange(field, data.value)}
          onBlur={() => handleBlur(field)}
          style={{ width: "100%" }}
        />
      );
    }

    if (checkboxFields.includes(field as (typeof checkboxFields)[number])) {
      return (
        <Checkbox
          label={Boolean(values[field]) ? "Yes" : "No"}
          checked={Boolean(values[field])}
          onChange={(_, data) => {
            const checked = Boolean(data.checked);
            handleChange(field, checked);

            setValue(field, checked).catch((error) => {
              setError(
                error instanceof Error ? error.message : "Failed to save."
              );
            });
          }}
        />
      );
    }

    if (field === "empCeased" || field === "box6_1") {
      return (
        <Input
          type="date"
          value={values[field] ? String(values[field]).slice(0, 10) : ""}
          onChange={(_, data) => handleChange(field, data.value || null)}
          onBlur={() => handleBlur(field)}
          style={{ width: "100%" }}
        />
      );
    }

    return null;
  };

  // ==========================================
  // RENDER FORM ROW
  // ==========================================

  const renderFormRow = (field: keyof SA102FormData) => (
    <div
      key={field}
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) 70px 190px",
        alignItems: "center",
        gap: "12px",
        padding: "10px 15px",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <span style={{ fontSize: "13px", color: "#333" }}>
        {fieldDescriptions[field] || field}
      </span>

      <span
        style={{
          background: "#f3f5f9",
          color: "#0f6cbd",
          padding: "7px",
          textAlign: "center",
          borderRadius: "4px",
          fontSize: "12px",
          fontWeight: 600,
        }}
      >
        {getBoxNumber(field)}
      </span>

      <div>{renderFieldInput(field)}</div>
    </div>
  );

  // ==========================================
  // LOADING
  // ==========================================

  if (isLoading && !showForm && employers.length === 0) {
    return <Spinner label="Loading employers..." />;
  }

  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "1100px",
        height: "calc(100dvh - 140px)",
        minHeight: 0,
        margin: "0 auto",
        padding: "20px",
        boxSizing: "border-box",
        overflowY: "auto",
        overflowX: "hidden",
        overscrollBehaviorY: "contain",
        scrollbarGutter: "stable",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Employment (SA102)</h2>

        {!showForm && (
          <Button
            appearance="primary"
            onClick={() => {
              setError("");
              setShowDialog(true);
            }}
          >
            Add Employer
          </Button>
        )}
      </div>

      {/* ERROR */}

      {error && (
        <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>
      )}

      {/* ADD EMPLOYER DIALOG */}

      <Dialog
        open={showDialog}
        onOpenChange={(_, data) => setShowDialog(data.open)}
      >
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Add Employer Details</DialogTitle>

            <div style={{ display: "grid", gap: "15px" }}>
              <Input
                placeholder="Employer Name"
                value={employerName}
                onChange={(_, data) => setEmployerName(data.value)}
              />

              <Input
                placeholder="PAYE Reference"
                value={payeReference}
                onChange={(_, data) => setPayeReference(data.value)}
              />
            </div>

            <DialogActions>
              <Button
                appearance="secondary"
                onClick={() => setShowDialog(false)}
              >
                Cancel
              </Button>

              <Button
                appearance="primary"
                disabled={saving}
                onClick={handleAddEmployer}
              >
                {saving ? "Saving..." : "Save"}
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>

      {/* DELETE CONFIRMATION DIALOG */}

      <Dialog
        open={showDeleteDialog}
        onOpenChange={(_, data) => {
          if (!deleting) {
            setShowDeleteDialog(data.open);
            if (!data.open) setEmployerToDelete(null);
          }
        }}
      >
        <DialogSurface>
          <DialogBody>
            <DialogTitle>Delete Employer?</DialogTitle>

            <p>
              Are you sure you want to permanently delete this employer?
              This action cannot be undone.
            </p>

            <DialogActions>
              <Button
                appearance="secondary"
                disabled={deleting}
                onClick={() => {
                  setShowDeleteDialog(false);
                  setEmployerToDelete(null);
                }}
              >
                Cancel
              </Button>

              <Button
                appearance="primary"
                disabled={deleting}
                onClick={handleDeleteEmployer}
              >
                {deleting ? "Deleting..." : "Delete"}
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>

      {/* EMPLOYER CARDS */}

      {!showForm && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "15px",
          }}
        >
          {employers.map((employer) => (
            <div
              key={employer.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "18px",
              }}
            >
              <h3 style={{ marginTop: 0 }}>{employer.name}</h3>

              <p style={{ color: "#666" }}>
                PAYE Reference: {employer.utr}
              </p>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "10px",
                }}
              >
                <Tooltip content="Edit Employer" relationship="label">
                  <Button
                    appearance="subtle"
                    icon={<EditRegular />}
                    onClick={() => handleEditEmployer(employer.id)}
                  />
                </Tooltip>

                <Tooltip content="Delete Employer" relationship="label">
                  <Button
                    appearance="subtle"
                    icon={<DeleteRegular />}
                    onClick={() => {
                      setEmployerToDelete(employer.id);
                      setShowDeleteDialog(true);
                      setError("");
                    }}
                  />
                </Tooltip>
              </div>
            </div>
          ))}

          {!isLoading && employers.length === 0 && (
            <p>No employer added yet. Click Add Employer to continue.</p>
          )}
        </div>
      )}

      {/* EDIT SA102 FORM */}

      {showForm && values && (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
            }}
          >
            <h3>{values.name}</h3>

            <Button
              appearance="secondary"
              onClick={() => setShowForm(false)}
            >
              Back to Employers
            </Button>
          </div>

          <div
            style={{
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) 70px 190px",
                background: "#f3f5f9",
                padding: "12px 15px",
                gap: "12px",
                fontWeight: 600,
                color: "#0f6cbd",
              }}
            >
              <span>Description</span>
              <span>Box</span>
              <span>Amount</span>
            </div>

            <div
              style={{
                padding: "12px 15px",
                fontWeight: 600,
                background: "#fafafa",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              Employer Details
            </div>

            {(["box5", "box4", "empCeased"] as const).map((field) => (
              <div
                key={field}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 1fr) 70px 190px",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 15px",
                  borderBottom: "1px solid #e5e7eb",
                }}
              >
                <span>{fieldDescriptions[field]}</span>

                <span
                  style={{
                    background: "#f3f5f9",
                    color: "#0f6cbd",
                    padding: "7px",
                    textAlign: "center",
                    borderRadius: "4px",
                  }}
                >
                  {getBoxNumber(field)}
                </span>

                <Input
                  type={field === "empCeased" ? "date" : "text"}
                  value={
                    field === "empCeased"
                      ? values[field]
                        ? String(values[field]).slice(0, 10)
                        : ""
                      : String(values[field] ?? "")
                  }
                  onChange={(_, data) =>
                    handleChange(
                      field,
                      data.value || (field === "empCeased" ? null : "")
                    )
                  }
                  onBlur={() => handleBlur(field)}
                  style={{ width: "100%" }}
                />
              </div>
            ))}

            {formSections.map((section) => (
              <div key={section.title}>
                <div
                  style={{
                    padding: "12px 15px",
                    fontWeight: 600,
                    background: "#fafafa",
                    borderBottom: "1px solid #e5e7eb",
                  }}
                >
                  {section.title}
                </div>

                {section.fields.map((field) =>
                  renderFormRow(field as keyof SA102FormData)
                )}
              </div>
            ))}
          </div>

          <div style={{ height: "40px", flexShrink: 0 }} />
        </div>
      )}
    </div>
  );
};

export default SA102Form;
