// import {
//   Accordion,
//   AccordionHeader,
//   AccordionItem,
//   AccordionPanel,
//   makeStyles
// } from "@fluentui/react-components";

// interface SA100SidebarProps {
//   selectedMenu: string;
//   onMenuSelect: (menuId: string) => void;
//   showSA102?: boolean;
// }

// const useStyles = makeStyles({
//   sidebar: {
//     width: "300px",
//     borderRight: "1px solid #e5e5e5",
//     height: "100%",
//   },
//   menuItem: {
//     padding: "12px 16px",
//     cursor: "pointer",
//     borderBottom: "1px solid #e5e5e5",
//     ":hover": {
//       backgroundColor: "#f5f5f5",
//     },
//   },
//   activeMenu: {
//     padding: "12px 16px",
//     cursor: "pointer",
//     borderBottom: "1px solid #e5e5e5",
//     borderLeft: "3px solid #0f6cbd",
//     backgroundColor: "#eef6fc",
//     fontWeight: "600",
//   },
// });

// const SA100Sidebar = ({
//   selectedMenu,
//   onMenuSelect,
//   showSA102 = false,
// }: SA100SidebarProps) => {
//   const styles = useStyles();

//   const menuItems = [
//     { id: "interest-dividend", title: "Interest, Dividend & State Pension" },
//     { id: "miscellaneous-income", title: "Miscellaneous Incomes" },
//     { id: "tax-reliefs", title: "Tax Reliefs" },
//     { id: "child-benefit", title: "High Income Child Benefit Charge" },
//     { id: "finishing-return", title: "Finishing your Tax Return" },
//   ];

//   return (
//     <div className={styles.sidebar}>
//       <Accordion collapsible defaultOpenItems={["sa100"]}>
//         <AccordionItem value="sa100">
//           <AccordionHeader>Main Form (SA100)</AccordionHeader>
//           <AccordionPanel>
//             {menuItems.map((item) => (
//               <div
//                 key={item.id}
//                 className={
//                   selectedMenu === item.id
//                     ? styles.activeMenu
//                     : styles.menuItem
//                 }
//                 onClick={() => onMenuSelect(item.id)}
//               >
//                 {item.title}
//               </div>
//             ))}
//           </AccordionPanel>
//         </AccordionItem>
//       </Accordion>

//       {showSA102 && (
//         <div
//           className={
//             selectedMenu === "sa102" ? styles.activeMenu : styles.menuItem
//           }
//           onClick={() => onMenuSelect("sa102")}
//         >
//           Employment (SA102)
//         </div>
//       )}

//       <div
//         className={selectedMenu === "sa110" ? styles.activeMenu : styles.menuItem}
//         onClick={() => onMenuSelect("sa110")}
//       >
//         Tax Calculation Summary (SA110)
//       </div>

//       <div
//         className={
//           selectedMenu === "attachments" ? styles.activeMenu : styles.menuItem
//         }
//         onClick={() => onMenuSelect("attachments")}
//       >
//         Any Other Information & Attachments
//       </div>
//     </div>
//   );
// };

// export default SA100Sidebar;



// import { useState } from "react";

// import {
//   Accordion,
//   AccordionHeader,
//   AccordionItem,
//   AccordionPanel,
//   Button,
//   Checkbox,
//   Dialog,
//   DialogSurface,
//   DialogBody,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   makeStyles,
// } from "@fluentui/react-components";

// import { AddRegular } from "@fluentui/react-icons";

// interface SA100SidebarProps {
//   selectedMenu: string;
//   onMenuSelect: (menuId: string) => void;
//   showSA102?: boolean;
//   taxYear?: string;
// }

// type FormId = "sa102" | "sa103" | "sa104" | "sa105";

// const availableForms: {
//   id: FormId;
//   label: string;
// }[] = [
//   { id: "sa102", label: "Employment (SA102)" },
//   { id: "sa103", label: "Self Employment (SA103)" },
//   { id: "sa104", label: "Partnership (SA104)" },
//   { id: "sa105", label: "UK Property (SA105)" },
// ];

// const useStyles = makeStyles({
//   sidebar: {
//     width: "300px",
//     borderRight: "1px solid #e5e5e5",
//     height: "100%",
//   },

//   taxYearHeader: {
//     display: "flex",
//     alignItems: "center",
//     justifyContent: "space-between",
//     padding: "12px 16px",
//     borderBottom: "1px solid #e5e5e5",
//     fontWeight: "600",
//   },

//   menuItem: {
//     padding: "12px 16px",
//     cursor: "pointer",
//     borderBottom: "1px solid #e5e5e5",

//     ":hover": {
//       backgroundColor: "#f5f5f5",
//     },
//   },

//   activeMenu: {
//     padding: "12px 16px",
//     cursor: "pointer",
//     borderBottom: "1px solid #e5e5e5",
//     borderLeft: "3px solid #0f6cbd",
//     backgroundColor: "#eef6fc",
//     fontWeight: "600",
//   },

//   formList: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "12px",
//     padding: "12px 0",
//   },
// });

// const SA100Sidebar = ({
//   selectedMenu,
//   onMenuSelect,
//   showSA102 = false,
//   taxYear,
// }: SA100SidebarProps) => {
//   const styles = useStyles();

//   const [isDialogOpen, setIsDialogOpen] = useState(false);

//   const [selectedForms, setSelectedForms] = useState<FormId[]>([]);

//   const [temporaryForms, setTemporaryForms] = useState<FormId[]>([]);

//   const menuItems = [
//     {
//       id: "interest-dividend",
//       title: "Interest, Dividend & State Pension",
//     },
//     {
//       id: "miscellaneous-income",
//       title: "Miscellaneous Incomes",
//     },
//     {
//       id: "tax-reliefs",
//       title: "Tax Reliefs",
//     },
//     {
//       id: "child-benefit",
//       title: "High Income Child Benefit Charge",
//     },
//     {
//       id: "finishing-return",
//       title: "Finishing your Tax Return",
//     },
//   ];

//   // ================= OPEN POPUP =================

//   const handleOpenDialog = () => {
//     setTemporaryForms(selectedForms);
//     setIsDialogOpen(true);
//   };

//   // ================= CHECKBOX CHANGE =================

//   const handleFormChange = (
//     formId: FormId,
//     checked: boolean
//   ) => {
//     setTemporaryForms((previous) =>
//       checked
//         ? [...new Set([...previous, formId])]
//         : previous.filter((id) => id !== formId)
//     );
//   };

//   // ================= SAVE =================

//   const handleSave = () => {
//     setSelectedForms(temporaryForms);
//     setIsDialogOpen(false);
//   };

//   // ================= CANCEL =================

//   const handleCancel = () => {
//     setTemporaryForms(selectedForms);
//     setIsDialogOpen(false);
//   };

//   return (
//     <div className={styles.sidebar}>
//       {/* ================= TAX YEAR HEADER ================= */}

//       <div className={styles.taxYearHeader}>
//         <span>
//           Tax Year {taxYear || ""}
//         </span>

//         <Button
//           appearance="subtle"
//           icon={<AddRegular />}
//           size="small"
//           aria-label="Add supplementary forms"
//           onClick={handleOpenDialog}
//         />
//       </div>

//       {/* ================= SA100 MAIN FORM ================= */}

//       <Accordion
//         collapsible
//         defaultOpenItems={["sa100"]}
//       >
//         <AccordionItem value="sa100">
//           <AccordionHeader>
//             Main Form (SA100)
//           </AccordionHeader>

//           <AccordionPanel>
//             {menuItems.map((item) => (
//               <div
//                 key={item.id}
//                 className={
//                   selectedMenu === item.id
//                     ? styles.activeMenu
//                     : styles.menuItem
//                 }
//                 onClick={() => onMenuSelect(item.id)}
//               >
//                 {item.title}
//               </div>
//             ))}
//           </AccordionPanel>
//         </AccordionItem>
//       </Accordion>

//       {/* ================= SUPPLEMENTARY FORMS ================= */}

//       {availableForms
//         .filter(
//           (form) =>
//             selectedForms.includes(form.id) ||
//             (form.id === "sa102" && showSA102)
//         )
//         .map((form) => (
//           <div
//             key={form.id}
//             className={
//               selectedMenu === form.id
//                 ? styles.activeMenu
//                 : styles.menuItem
//             }
//             onClick={() => {
//               if (form.id === "sa102") {
//                 onMenuSelect(form.id);
//               } else {
//                 window.alert(
//                   `${form.label} is not implemented yet.`
//                 );
//               }
//             }}
//           >
//             {form.label}
//           </div>
//         ))}

//       {/* ================= SA110 ================= */}

//       <div
//         className={
//           selectedMenu === "sa110"
//             ? styles.activeMenu
//             : styles.menuItem
//         }
//         onClick={() => onMenuSelect("sa110")}
//       >
//         Tax Calculation Summary (SA110)
//       </div>

//       {/* ================= ATTACHMENTS ================= */}

//       <div
//         className={
//           selectedMenu === "attachments"
//             ? styles.activeMenu
//             : styles.menuItem
//         }
//         onClick={() => onMenuSelect("attachments")}
//       >
//         Any Other Information & Attachments
//       </div>

//       {/* ================= SOURCES OF INCOME POPUP ================= */}

//       <Dialog
//         open={isDialogOpen}
//         onOpenChange={(_, data) => {
//           if (!data.open) {
//             handleCancel();
//           }
//         }}
//       >
//         <DialogSurface>
//           <DialogBody>
//             <DialogTitle>
//               Sources of Income
//             </DialogTitle>

//             <DialogContent>
//               <div className={styles.formList}>
//                 {availableForms.map((form) => (
//                   <Checkbox
//                     key={form.id}
//                     label={form.label}
//                     checked={temporaryForms.includes(form.id)}
//                     onChange={(_, data) =>
//                       handleFormChange(
//                         form.id,
//                         data.checked === true
//                       )
//                     }
//                   />
//                 ))}
//               </div>
//             </DialogContent>

//             <DialogActions>
//               <Button
//                 appearance="secondary"
//                 onClick={handleCancel}
//               >
//                 Cancel
//               </Button>

//               <Button
//                 appearance="primary"
//                 onClick={handleSave}
//               >
//                 Save
//               </Button>
//             </DialogActions>
//           </DialogBody>
//         </DialogSurface>
//       </Dialog>
//     </div>
//   );
// };

// export default SA100Sidebar;


import { useState } from "react";

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Button,
  Checkbox,
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  DialogActions,
  makeStyles,
} from "@fluentui/react-components";

import { AddRegular } from "@fluentui/react-icons";

interface SA100SidebarProps {
  selectedMenu: string;
  onMenuSelect: (menuId: string) => void;
  showSA102?: boolean;
  taxYear?: string;
}

type FormId = "sa102" | "sa103" | "sa104" | "sa105";

const availableForms: {
  id: FormId;
  label: string;
}[] = [
  {
    id: "sa102",
    label: "Employment (SA102)",
  },
  {
    id: "sa103",
    label: "Self Employment (SA103)",
  },
  {
    id: "sa104",
    label: "Partnership (SA104)",
  },
  {
    id: "sa105",
    label: "UK Property (SA105)",
  },
];

const useStyles = makeStyles({
  sidebar: {
    width: "300px",
    borderRight: "1px solid #e5e5e5",
    height: "100%",
  },

  taxYearHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px",
    borderBottom: "1px solid #e5e5e5",
    fontWeight: "600",
  },

  menuItem: {
    padding: "12px 16px",
    cursor: "pointer",
    borderBottom: "1px solid #e5e5e5",

    ":hover": {
      backgroundColor: "#f5f5f5",
    },
  },

  activeMenu: {
    padding: "12px 16px",
    cursor: "pointer",
    borderBottom: "1px solid #e5e5e5",
    borderLeft: "3px solid #0f6cbd",
    backgroundColor: "#eef6fc",
    fontWeight: "600",
  },

  formList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    padding: "12px 0",
  },
});

const SA100Sidebar = ({
  selectedMenu,
  onMenuSelect,
  showSA102 = false,
  taxYear,
}: SA100SidebarProps) => {
  const styles = useStyles();

  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const [selectedForms, setSelectedForms] = useState<FormId[]>([]);

  const [temporaryForms, setTemporaryForms] = useState<FormId[]>([]);

  const menuItems = [
    {
      id: "interest-dividend",
      title: "Interest, Dividend & State Pension",
    },
    {
      id: "miscellaneous-income",
      title: "Miscellaneous Incomes",
    },
    {
      id: "tax-reliefs",
      title: "Tax Reliefs",
    },
    {
      id: "child-benefit",
      title: "High Income Child Benefit Charge",
    },
    {
      id: "finishing-return",
      title: "Finishing your Tax Return",
    },
  ];

  // ================= OPEN POPUP =================

  const handleOpenDialog = () => {
    setTemporaryForms(selectedForms);
    setIsDialogOpen(true);
  };

  // ================= CHECKBOX CHANGE =================

  const handleFormChange = (
    formId: FormId,
    checked: boolean
  ) => {
    setTemporaryForms((previous) =>
      checked
        ? [...new Set([...previous, formId])]
        : previous.filter((id) => id !== formId)
    );
  };

  // ================= SAVE SELECTED FORMS =================

  const handleSave = () => {
    setSelectedForms(temporaryForms);
    setIsDialogOpen(false);
  };

  // ================= CANCEL =================

  const handleCancel = () => {
    setTemporaryForms(selectedForms);
    setIsDialogOpen(false);
  };

  // ================= FORM NAVIGATION =================

  const handleFormSelect = (formId: FormId) => {
    if (formId === "sa102") {
      // Open existing SA102 Employment form
      onMenuSelect("sa102");
      return;
    }

    // Other forms are not implemented yet
    const form = availableForms.find(
      (item) => item.id === formId
    );

    window.alert(
      `${form?.label ?? "This form"} is not implemented yet.`
    );
  };

  return (
    <div className={styles.sidebar}>
      {/* ================= TAX YEAR HEADER ================= */}

      <div className={styles.taxYearHeader}>
        <span>
          Tax Year {taxYear || ""}
        </span>

        <Button
          appearance="subtle"
          icon={<AddRegular />}
          size="small"
          aria-label="Add supplementary forms"
          onClick={handleOpenDialog}
        />
      </div>

      {/* ================= SA100 MAIN FORM ================= */}

      <Accordion
        collapsible
        defaultOpenItems={["sa100"]}
      >
        <AccordionItem value="sa100">
          <AccordionHeader>
            Main Form (SA100)
          </AccordionHeader>

          <AccordionPanel>
            {menuItems.map((item) => (
              <div
                key={item.id}
                className={
                  selectedMenu === item.id
                    ? styles.activeMenu
                    : styles.menuItem
                }
                onClick={() => onMenuSelect(item.id)}
              >
                {item.title}
              </div>
            ))}
          </AccordionPanel>
        </AccordionItem>
      </Accordion>

      {/* ================= SELECTED SUPPLEMENTARY FORMS ================= */}

      {availableForms
        .filter(
          (form) =>
            selectedForms.includes(form.id) ||
            (form.id === "sa102" && showSA102)
        )
        .map((form) => (
          <div
            key={form.id}
            className={
              selectedMenu === form.id
                ? styles.activeMenu
                : styles.menuItem
            }
            onClick={() => handleFormSelect(form.id)}
          >
            {form.label}
          </div>
        ))}

      {/* ================= SA110 ================= */}

      <div
        className={
          selectedMenu === "sa110"
            ? styles.activeMenu
            : styles.menuItem
        }
        onClick={() => onMenuSelect("sa110")}
      >
        Tax Calculation Summary (SA110)
      </div>

      {/* ================= ATTACHMENTS ================= */}

      <div
        className={
          selectedMenu === "attachments"
            ? styles.activeMenu
            : styles.menuItem
        }
        onClick={() => onMenuSelect("attachments")}
      >
        Any Other Information & Attachments
      </div>

      {/* ================= SOURCES OF INCOME POPUP ================= */}

      <Dialog
        open={isDialogOpen}
        onOpenChange={(_, data) => {
          if (!data.open) {
            handleCancel();
          }
        }}
      >
        <DialogSurface>
          <DialogBody>
            <DialogTitle>
              Sources of Income
            </DialogTitle>

            <DialogContent>
              <div className={styles.formList}>
                {availableForms.map((form) => (
                  <Checkbox
                    key={form.id}
                    label={form.label}
                    checked={temporaryForms.includes(form.id)}
                    onChange={(_, data) =>
                      handleFormChange(
                        form.id,
                        data.checked === true
                      )
                    }
                  />
                ))}
              </div>
            </DialogContent>

            <DialogActions>
              <Button
                appearance="secondary"
                onClick={handleCancel}
              >
                Cancel
              </Button>

              <Button
                appearance="primary"
                onClick={handleSave}
              >
                Save
              </Button>
            </DialogActions>
          </DialogBody>
        </DialogSurface>
      </Dialog>
    </div>
  );
};

export default SA100Sidebar;