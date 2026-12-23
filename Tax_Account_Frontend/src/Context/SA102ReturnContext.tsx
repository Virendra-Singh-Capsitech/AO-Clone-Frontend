
// import {
//   createContext,
//   useContext,
//   useState,
//   useCallback,
//   type ReactNode,
// } from "react";

// import {
//   addSA102Form as addSA102FormAPI,
//   getSA102Data,
//   updateSA102Form as updateSA102FormAPI,
//   type SA102FormData,
// } from "../Services/AuthService";

// interface SA102ReturnContextType {
//   clientId: string;
//   returnId: string;
//   sa102Return: SA102FormData | null;
//   employers: SA102FormData[];
//   selectedFormId: number | null;
//   isLoading: boolean;
//   addEmployer: (name: string, description: string) => Promise<void>;
//   selectEmployer: (formId: number) => Promise<void>;
//   getValue: (fieldName: keyof SA102FormData) => unknown;
//   setValue: (
//     fieldName: keyof SA102FormData,
//     value: unknown
//   ) => Promise<void>;
//   refreshSA102: () => void;
//   refreshSA102Async: () => Promise<void>;
// }

// const SA102ReturnContext = createContext<SA102ReturnContextType | undefined>(
//   undefined
// );

// interface SA102ReturnContextProviderProps {
//   clientId: string;
//   returnId: string;
//   children: ReactNode;
// }

// export const SA102ReturnContextProvider = ({
//   clientId,
//   returnId,
//   children,
// }: SA102ReturnContextProviderProps) => {
//   const [sa102Return, setSA102Return] = useState<SA102FormData | null>(null);
//   const [employers, setEmployers] = useState<SA102FormData[]>([]);
//   const [selectedFormId, setSelectedFormId] = useState<number | null>(null);
//   const [isLoading, setIsLoading] = useState(false);

//   // ADD EMPLOYER
//   const addEmployer = useCallback(
//     async (name: string, description: string) => {
//       const result = await addSA102FormAPI(clientId, returnId, {
//         name,
//         description,
//       });

//       const newEmployer: SA102FormData = result.data;

//       setEmployers((prev) => [...prev, newEmployer]);
//       setSA102Return(newEmployer);
//       setSelectedFormId(newEmployer.id);
//     },
//     [clientId, returnId]
//   );

//   // GET SELECTED EMPLOYER
//   const selectEmployer = useCallback(
//     async (formId: number) => {
//       setSelectedFormId(formId);
//       setIsLoading(true);

//       try {
//         const data = await getSA102Data(clientId, returnId, formId);

//         setSA102Return(data);

//         setEmployers((prev) =>
//           prev.map((employer) =>
//             employer.id === formId ? data : employer
//           )
//         );
//       } finally {
//         setIsLoading(false);
//       }
//     },
//     [clientId, returnId]
//   );

//   // GET FIELD VALUE
//   const getValue = useCallback(
//     (fieldName: keyof SA102FormData) => {
//       return sa102Return?.[fieldName] ?? "";
//     },
//     [sa102Return]
//   );

//   // UPDATE FIELD VALUE
//   const setValue = useCallback(
//     async (fieldName: keyof SA102FormData, value: unknown) => {
//       if (!sa102Return || selectedFormId === null) {
//         throw new Error("Please select an SA102 employer first.");
//       }

//       const updatedForm = {
//         ...sa102Return,
//         [fieldName]: value,
//       };

//       await updateSA102FormAPI(
//         clientId,
//         returnId,
//         selectedFormId,
//         updatedForm
//       );

//       setSA102Return(updatedForm);

//       setEmployers((prev) =>
//         prev.map((employer) =>
//           employer.id === selectedFormId ? updatedForm : employer
//         )
//       );
//     },
//     [clientId, returnId, sa102Return, selectedFormId]
//   );

//   // REFRESH SELECTED EMPLOYER
//   const refreshSA102Async = useCallback(async () => {
//     if (selectedFormId === null) return;

//     await selectEmployer(selectedFormId);
//   }, [selectedFormId, selectEmployer]);

//   const refreshSA102 = useCallback(() => {
//     refreshSA102Async().catch((error) =>
//       console.error("SA102 refresh error:", error)
//     );
//   }, [refreshSA102Async]);

//   return (
//     <SA102ReturnContext.Provider
//       value={{
//         clientId,
//         returnId,
//         sa102Return,
//         employers,
//         selectedFormId,
//         isLoading,
//         addEmployer,
//         selectEmployer,
//         getValue,
//         setValue,
//         refreshSA102,
//         refreshSA102Async,
//       }}
//     >
//       {children}
//     </SA102ReturnContext.Provider>
//   );
// };

// // CUSTOM HOOK
// export const useSA102ReturnContext = () => {
//   const context = useContext(SA102ReturnContext);

//   if (!context) {
//     throw new Error(
//       "useSA102ReturnContext must be used inside SA102ReturnContextProvider"
//     );
//   }

//   return context;
// };




import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react";

import {
  addSA102Form as addSA102FormAPI,
  getSA102Data,
  getSA102Forms,
  updateSA102Form as updateSA102FormAPI,
  deleteSA102Form as deleteSA102FormAPI,
  type SA102FormData,
} from "../Services/AuthService";

interface SA102ReturnContextType {
  clientId: string;
  returnId: string;
  sa102Return: SA102FormData | null;
  employers: SA102FormData[];
  selectedFormId: number | null;
  isLoading: boolean;
  addEmployer: (name: string, description: string) => Promise<void>;
  selectEmployer: (formId: number) => Promise<void>;
  deleteEmployer: (formId: number) => Promise<void>;
  getValue: (fieldName: keyof SA102FormData) => unknown;
  setValue: (
    fieldName: keyof SA102FormData,
    value: unknown
  ) => Promise<void>;
  refreshSA102: () => void;
  refreshSA102Async: () => Promise<void>;
}

const SA102ReturnContext = createContext<SA102ReturnContextType | undefined>(
  undefined
);

interface SA102ReturnContextProviderProps {
  clientId: string;
  returnId: string;
  children: ReactNode;
}

export const SA102ReturnContextProvider = ({
  clientId,
  returnId,
  children,
}: SA102ReturnContextProviderProps) => {
  const [sa102Return, setSA102Return] = useState<SA102FormData | null>(null);
  const [employers, setEmployers] = useState<SA102FormData[]>([]);
  const [selectedFormId, setSelectedFormId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // FETCH ALL SAVED EMPLOYERS
  const loadEmployers = useCallback(async () => {
    setIsLoading(true);

    try {
      const data = await getSA102Forms(clientId, returnId);
      setEmployers(data);
    } catch (error) {
      console.error("Failed to load SA102 employers:", error);
    } finally {
      setIsLoading(false);
    }
  }, [clientId, returnId]);

  useEffect(() => {
    loadEmployers();
  }, [loadEmployers]);

  // ADD EMPLOYER
  const addEmployer = useCallback(
    async (name: string, description: string) => {
      const result = await addSA102FormAPI(clientId, returnId, {
        name,
        description,
      });

      const newEmployer: SA102FormData = result.data;

      setEmployers((prev) => [...prev, newEmployer]);
      setSA102Return(newEmployer);
      setSelectedFormId(newEmployer.id);
    },
    [clientId, returnId]
  );

  // SELECT EMPLOYER
  const selectEmployer = useCallback(
    async (formId: number) => {
      setSelectedFormId(formId);
      setIsLoading(true);

      try {
        const data = await getSA102Data(clientId, returnId, formId);
        setSA102Return(data);

        setEmployers((prev) =>
          prev.map((employer) =>
            employer.id === formId ? data : employer
          )
        );
      } finally {
        setIsLoading(false);
      }
    },
    [clientId, returnId]
  );

  // DELETE EMPLOYER
  const deleteEmployer = useCallback(
    async (formId: number) => {
      await deleteSA102FormAPI(clientId, returnId, formId);

      setEmployers((prev) =>
        prev.filter((employer) => employer.id !== formId)
      );

      if (selectedFormId === formId) {
        setSA102Return(null);
        setSelectedFormId(null);
      }
    },
    [clientId, returnId, selectedFormId]
  );

  // GET FIELD VALUE
  const getValue = useCallback(
    (fieldName: keyof SA102FormData) => sa102Return?.[fieldName] ?? "",
    [sa102Return]
  );

  // UPDATE FIELD VALUE
  const setValue = useCallback(
    async (fieldName: keyof SA102FormData, value: unknown) => {
      if (!sa102Return || selectedFormId === null) {
        throw new Error("Please select an SA102 employer first.");
      }

      const updatedForm = { ...sa102Return, [fieldName]: value };

      await updateSA102FormAPI(
        clientId,
        returnId,
        selectedFormId,
        updatedForm
      );

      setSA102Return(updatedForm);
      setEmployers((prev) =>
        prev.map((employer) =>
          employer.id === selectedFormId ? updatedForm : employer
        )
      );
    },
    [clientId, returnId, sa102Return, selectedFormId]
  );

  // REFRESH SA102 DATA
  const refreshSA102Async = useCallback(async () => {
    if (selectedFormId === null) {
      await loadEmployers();
      return;
    }

    await selectEmployer(selectedFormId);
  }, [selectedFormId, selectEmployer, loadEmployers]);

  const refreshSA102 = useCallback(() => {
    refreshSA102Async().catch((error) =>
      console.error("SA102 refresh error:", error)
    );
  }, [refreshSA102Async]);

  return (
    <SA102ReturnContext.Provider
      value={{
        clientId,
        returnId,
        sa102Return,
        employers,
        selectedFormId,
        isLoading,
        addEmployer,
        selectEmployer,
        deleteEmployer,
        getValue,
        setValue,
        refreshSA102,
        refreshSA102Async,
      }}
    >
      {children}
    </SA102ReturnContext.Provider>
  );
};

export const useSA102ReturnContext = () => {
  const context = useContext(SA102ReturnContext);

  if (!context) {
    throw new Error(
      "useSA102ReturnContext must be used inside SA102ReturnContextProvider"
    );
  }

  return context;
};
