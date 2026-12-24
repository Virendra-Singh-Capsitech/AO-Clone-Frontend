import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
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

// ================= TYPES =================

interface SA102ReturnContextType {
  clientId: string;
  returnId: string;
  sa102Return: SA102FormData | null;
  employers: SA102FormData[];
  selectedFormId: number | null;
  isLoading: boolean;

  addEmployer: (
    name: string,
    description: string
  ) => Promise<void>;

  selectEmployer: (formId: number) => Promise<void>;

  deleteEmployer: (formId: number) => Promise<void>;

  getValue: (
    fieldName: keyof SA102FormData
  ) => unknown;

  setValue: (
    fieldName: keyof SA102FormData,
    value: unknown
  ) => Promise<void>;

  refreshSA102: () => void;
  refreshSA102Async: () => Promise<void>;
}

interface SA102ReturnContextProviderProps {
  clientId: string;
  returnId: string;
  children: ReactNode;
}

// ================= CONTEXT =================

const SA102ReturnContext = createContext<
  SA102ReturnContextType | undefined
>(undefined);

// ================= PROVIDER =================

export const SA102ReturnContextProvider = ({
  clientId,
  returnId,
  children,
}: SA102ReturnContextProviderProps) => {
  const [sa102Return, setSA102Return] =
    useState<SA102FormData | null>(null);

  const [employers, setEmployers] =
    useState<SA102FormData[]>([]);

  const [selectedFormId, setSelectedFormId] =
    useState<number | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  // Prevent outdated employer requests from replacing newer selections.
  const selectionRequestRef = useRef(0);

  // ================= LOAD EMPLOYERS =================

  const loadEmployers = useCallback(async () => {
    setIsLoading(true);

    try {
      const data = await getSA102Forms(clientId, returnId);

      if (!Array.isArray(data)) {
        throw new Error("Invalid SA102 employers response.");
      }

      setEmployers(data);
    } catch (error) {
      console.error("Failed to load SA102 employers:", error);
    } finally {
      setIsLoading(false);
    }
  }, [clientId, returnId]);

  // ================= INITIAL LOAD =================

  useEffect(() => {
    void loadEmployers();
  }, [loadEmployers]);

  // ================= ADD EMPLOYER =================

  const addEmployer = useCallback(
    async (name: string, description: string) => {
      const result = await addSA102FormAPI(
        clientId,
        returnId,
        {
          name,
          description,
        }
      );

      const newEmployer: SA102FormData = result.data;

      if (!newEmployer || typeof newEmployer.id !== "number") {
        throw new Error("Invalid employer data returned by API.");
      }

      selectionRequestRef.current += 1;

      setEmployers((previous) => {
        const exists = previous.some(
          (employer) => employer.id === newEmployer.id
        );

        return exists
          ? previous.map((employer) =>
              employer.id === newEmployer.id
                ? newEmployer
                : employer
            )
          : [...previous, newEmployer];
      });

      setSA102Return(newEmployer);
      setSelectedFormId(newEmployer.id);
    },
    [clientId, returnId]
  );

  // ================= SELECT EMPLOYER =================

  const selectEmployer = useCallback(
    async (formId: number) => {
      const requestId = ++selectionRequestRef.current;

      setIsLoading(true);

      try {
        const data = await getSA102Data(
          clientId,
          returnId,
          formId
        );

        if (requestId !== selectionRequestRef.current) {
          return;
        }

        if (!data || data.id !== formId) {
          throw new Error("Invalid SA102 employer details.");
        }

        // Change selection only after successful API response.
        setSelectedFormId(formId);
        setSA102Return(data);

        setEmployers((previous) =>
          previous.map((employer) =>
            employer.id === formId ? data : employer
          )
        );
      } finally {
        if (requestId === selectionRequestRef.current) {
          setIsLoading(false);
        }
      }
    },
    [clientId, returnId]
  );

  // ================= DELETE EMPLOYER =================

  const deleteEmployer = useCallback(
    async (formId: number) => {
      await deleteSA102FormAPI(
        clientId,
        returnId,
        formId
      );

      setEmployers((previous) =>
        previous.filter(
          (employer) => employer.id !== formId
        )
      );

      if (selectedFormId === formId) {
        selectionRequestRef.current += 1;
        setSA102Return(null);
        setSelectedFormId(null);
      }
    },
    [clientId, returnId, selectedFormId]
  );

  // ================= GET FIELD VALUE =================

  const getValue = useCallback(
    (fieldName: keyof SA102FormData) => {
      return sa102Return?.[fieldName] ?? "";
    },
    [sa102Return]
  );

  // ================= UPDATE FIELD VALUE =================

  const setValue = useCallback(
    async (
      fieldName: keyof SA102FormData,
      value: unknown
    ) => {
      if (!sa102Return || selectedFormId === null) {
        throw new Error(
          "Please select an SA102 employer first."
        );
      }

      const updatedForm = {
        ...sa102Return,
        [fieldName]: value,
      };

      await updateSA102FormAPI(
        clientId,
        returnId,
        selectedFormId,
        updatedForm
      );

      setSA102Return(updatedForm);

      setEmployers((previous) =>
        previous.map((employer) =>
          employer.id === selectedFormId
            ? updatedForm
            : employer
        )
      );
    },
    [clientId, returnId, sa102Return, selectedFormId]
  );

  // ================= REFRESH SA102 DATA =================

  const refreshSA102Async = useCallback(async () => {
    if (selectedFormId === null) {
      await loadEmployers();
      return;
    }

    await selectEmployer(selectedFormId);
  }, [selectedFormId, selectEmployer, loadEmployers]);

  const refreshSA102 = useCallback(() => {
    void refreshSA102Async().catch((error) => {
      console.error("SA102 refresh error:", error);
    });
  }, [refreshSA102Async]);

  // ================= CONTEXT PROVIDER =================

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

// ================= CUSTOM HOOK =================

export const useSA102ReturnContext = () => {
  const context = useContext(SA102ReturnContext);

  if (!context) {
    throw new Error(
      "useSA102ReturnContext must be used inside SA102ReturnContextProvider"
    );
  }

  return context;
};