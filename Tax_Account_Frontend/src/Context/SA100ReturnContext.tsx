// import {
//   createContext,
//   useContext,
//   useState,
//   useEffect,
//   useCallback,
//   type ReactNode,
// } from "react";
// import { saveSA100Field } from "../Services/AuthService";

// type SA100FieldValueTypes = "income" | "taxReliefs";

// interface SA100ReturnContextProp {
//   clientId: string;
//   returnId: string;
//   sa100Return: any;
//   getValue: (fieldName: string, type: SA100FieldValueTypes) => any;
//   setValue: (fieldName: string, value: number, type: SA100FieldValueTypes) => Promise<void>;
//   refreshSA100: () => void;
//   refreshSA100Async: () => Promise<void>;
//   isLoading ?: boolean;
// }

// interface SA100ReturnContextProviderProps {
//   clientId: string;
//   returnId: string;
//   children: ReactNode;
// }

// const sa100ReturnContext = createContext<SA100ReturnContextProp | undefined>(undefined);

// export const useSA100ReturnContext = () => {
//   const context = useContext(sa100ReturnContext);

//   if (!context) {
//     throw new Error("useSA100ReturnContext must be used inside SA100ReturnContextProvider");
//   }

//   return context;
// };

// export const SA100ReturnContextProvider = ({
//   clientId,
//   returnId,
//   children,
// }: SA100ReturnContextProviderProps) => {
//   const [sa100Return, setSA100Return] = useState<any>({});
//   const [isLoading,setIsLoading] = useState(false);

//   const refreshSA100Async = useCallback(async () => {
//     try {
//       setIsLoading(true)
//       const response = await fetch(
//         `http://localhost:5042/api/${clientId}/GetMainFormData/${returnId}`
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch SA100 data.");
//       }

//       const result = await response.json();

//       const sa100 =
//         result.data?.sa100 ??
//         result.data?.SA100 ??
//         result.sa100 ??
//         result.SA100 ??
//         result.data ??
//         {};

//       setSA100Return(sa100);
//     } catch (error) {
//       console.error("Error fetching SA100 data:", error);
//     }finally{
//       setIsLoading(false)
//     }
//   }, [clientId, returnId]);

//   useEffect(() => {
//     void refreshSA100Async();
//   }, [refreshSA100Async]);

//   const refreshSA100 = () => {
//     void refreshSA100Async();
//   };

//   const getValue = (fieldName: string, type: SA100FieldValueTypes) => {
//     return sa100Return?.[type]?.[fieldName] ?? "";
//   };

//   const setValue = async (
//     fieldName: string,
//     value: number,
//     type: SA100FieldValueTypes
//   ) => {
//     const fullFieldName = `${type}.${fieldName}`;

//     await saveSA100Field(clientId, returnId, fullFieldName, value);

//     setSA100Return((previous: any) => ({
//       ...previous,
//       [type]: {
//         ...previous[type],
//         [fieldName]: value,
//       },
//     }));
//   };

//   return (
//     <sa100ReturnContext.Provider
//       value={{
//         clientId,
//         returnId,
//         sa100Return,
//         getValue,
//         setValue,
//         refreshSA100,
//         refreshSA100Async,
//         isLoading

//       }}
//     >
//       {children}
//     </sa100ReturnContext.Provider>
//   );
// };


import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";

import { saveSA100Field } from "../Services/AuthService";

// ================= TYPES =================

type SA100FieldValueTypes = "income" | "taxReliefs";

interface SA100ReturnContextProp {
  clientId: string;
  returnId: string;
  sa100Return: any;
  getValue: (
    fieldName: string,
    type: SA100FieldValueTypes
  ) => any;
  setValue: (
    fieldName: string,
    value: number,
    type: SA100FieldValueTypes
  ) => Promise<void>;
  refreshSA100: () => void;
  refreshSA100Async: () => Promise<void>;
  isLoading?: boolean;
}

interface SA100ReturnContextProviderProps {
  clientId: string;
  returnId: string;
  children: ReactNode;
}

// ================= CONTEXT =================

const sa100ReturnContext = createContext<
  SA100ReturnContextProp | undefined
>(undefined);

// ================= CUSTOM HOOK =================

export const useSA100ReturnContext = () => {
  const context = useContext(sa100ReturnContext);

  if (!context) {
    throw new Error(
      "useSA100ReturnContext must be used inside SA100ReturnContextProvider"
    );
  }

  return context;
};

// ================= PROVIDER =================

export const SA100ReturnContextProvider = ({
  clientId,
  returnId,
  children,
}: SA100ReturnContextProviderProps) => {
  const [sa100Return, setSA100Return] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

  // ================= FETCH SA100 DATA =================

  const refreshSA100Async = useCallback(async () => {
    try {
      setIsLoading(true);

      // Get JWT token from localStorage
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error(
          "Authentication token missing. Please login again."
        );
      }

      const response = await fetch(
        `http://localhost:5042/api/${encodeURIComponent(clientId)}/GetMainFormData/${encodeURIComponent(returnId)}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      // Handle authentication errors
      if (response.status === 401) {
        throw new Error(
          "Session expired or invalid. Please login again."
        );
      }

      if (response.status === 403) {
        throw new Error(
          "You do not have permission to access this SA100 return."
        );
      }

      if (!response.ok) {
        throw new Error(
          `Failed to fetch SA100 data. Status: ${response.status}`
        );
      }

      const result = await response.json();

      // Preserve existing SA100 response structure
      const sa100 =
        result.data?.sa100 ??
        result.data?.SA100 ??
        result.sa100 ??
        result.SA100 ??
        result.data ??
        {};

      setSA100Return(sa100);
    } catch (error) {
      console.error("Error fetching SA100 data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [clientId, returnId]);

  // ================= INITIAL DATA LOAD =================

  useEffect(() => {
    void refreshSA100Async();
  }, [refreshSA100Async]);

  // ================= REFRESH =================

  const refreshSA100 = () => {
    void refreshSA100Async();
  };

  // ================= GET FIELD VALUE =================

  const getValue = (
    fieldName: string,
    type: SA100FieldValueTypes
  ) => {
    return sa100Return?.[type]?.[fieldName] ?? "";
  };

  // ================= SAVE FIELD VALUE =================

  const setValue = async (
    fieldName: string,
    value: number,
    type: SA100FieldValueTypes
  ) => {
    const fullFieldName = `${type}.${fieldName}`;

    // Existing save functionality preserved
    await saveSA100Field(
      clientId,
      returnId,
      fullFieldName,
      value
    );

    // Update local state after successful save
    setSA100Return((previous: any) => ({
      ...previous,
      [type]: {
        ...previous[type],
        [fieldName]: value,
      },
    }));
  };

  // ================= CONTEXT PROVIDER =================

  return (
    <sa100ReturnContext.Provider
      value={{
        clientId,
        returnId,
        sa100Return,
        getValue,
        setValue,
        refreshSA100,
        refreshSA100Async,
        isLoading,
      }}
    >
      {children}
    </sa100ReturnContext.Provider>
  );
};