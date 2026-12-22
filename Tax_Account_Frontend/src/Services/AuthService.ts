
const API_URL = "http://localhost:5042/api/ActingOfficeUser";

// REGISTRATION INTERFACE
export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
}

// REGISTER API
export const registerUser = async (data: RegisterData) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Registration failed");
  }

  return result;
};

// LOGIN RESPONSE INTERFACE
export interface LoginResponse {
  message: string;
  token: string;
  expiresAt: string;
  user: {
    userId: string;
    fullName: string;
    email: string;
    role: "Admin" | "Client";
  };
}

// LOGIN API
export const loginUser = async (values: {
  email: string;
  password: string;
}): Promise<LoginResponse> => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed. Please check your credentials.");
  }

  // STORE JWT TOKEN
  localStorage.setItem("token", data.token);

  // STORE LOGGED-IN USER DETAILS
  localStorage.setItem("user", JSON.stringify(data.user));

  return data;
};

// GET LOGGED-IN USER
export const getLoggedInUser = () => {
  const user = localStorage.getItem("user");

  if (!user) {
    return null;
  }

  return JSON.parse(user);
};

// GET USER ROLE
export const getUserRole = (): string | null => {
  const user = getLoggedInUser();

  return user?.role || null;
};

// LOGOUT
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// BUSINESS INTERFACE
export interface BusinessValues {
  businessName: string;
  businessType: string;
  contactPerson: string;
  // firstName: string;
  // lastName: string;
  contactNumber: string;
  email: string;
  notes: string;
}

// BUSINESS REGISTRATION API
export const Business = async (values: BusinessValues) => {
  const response = await fetch("http://localhost:5042/api/ClientControllers/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      businessName: values.businessName,
      businessType: values.businessType,
      contactPerson: values.contactPerson,
      // firstName: values.firstName,
      // lastName: values.lastName,
      contactNumber: values.contactNumber,
      email: values.email,
      notes: values.notes,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Business registration failed.");
  }

  return data;
};

// GET BUSINESSES API WITH PAGINATION
export const getBusinesses = async (
  pageNumber: number = 1,
  pageSize: number = 10
) => {
  const response = await fetch(
    `http://localhost:5042/api/ClientControllers/all?pageNumber=${pageNumber}&pageSize=${pageSize}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch businesses");
  }

  return await response.json();
};

// TAX RETURN INTERFACE
export interface CreateTaxReturnRequest {
  yearId: number;
  refNo: number;
  description: string;
  isSA102: boolean;
  isSA103S: boolean;
}

// CREATE TAX RETURN API
export const createTaxReturn = async (
  clientId: string,
  values: CreateTaxReturnRequest
) => {
  const response = await fetch(
    `http://localhost:5042/api/${encodeURIComponent(clientId)}/NewReturn`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create tax return.");
  }

  return data;
};

// ADD SA100 MAIN FORM API
export const addSA100MainForm = async (
  businessId: string,
  returnId: string,
  formData: Record<string, unknown>
) => {
  try {
    const response = await fetch(
      `http://localhost:5042/api/${businessId}/AddMainFormData/${returnId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to save SA1100 Main Form.");
    }

    return data;
  } catch (error) {
    console.error("SA100 Main Form API Error:", error);
    throw error;
  }
};

// SAVE SA100 FIELD
export const saveSA100Field = async (
  clientId: string,
  returnId: string,
  fieldName: string,
  value: number
) => {
  const response = await fetch(
    `http://localhost:5042/api/${clientId}/SaveSA100Field/${returnId}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({  fieldName, value }),
    }
  );

  const responseText = await response.text();

  let data: any = {};

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = {};
    }
  }

  if (!response.ok) {
    throw new Error(data.message || `Request failed: ${response.status}`);
  }

  return data;
};

// TAX RETURN ITEM INTERFACE
export interface TaxReturnItem {
  id: string;
  clientId: string;
  yearId: number;
  refNo: number;
  description: string;
  isSA102: boolean;
  isSA103S: boolean;
}

// GET ALL TAX RETURNS BY CLIENT ID
export const getTaxReturnsByClientId = async (
  clientId: string
): Promise<TaxReturnItem[]> => {
  const response = await fetch(
    `http://localhost:5042/api/${encodeURIComponent(clientId)}/GetReturnsByClientId`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch tax returns. Status: ${response.status}`);
  }

  const data: TaxReturnItem[] = await response.json();

  return data;
};


// SA102 FORM INTERFACE
export interface SA102FormData {
  id: number;
  name: string;
  utr: string;
  isDeleted?: boolean;
  empCeased?: string | null;
  box4?: string;
  box5?: string;
  box1?: number;
  box1_1?: number;
  box2?: number;
  box3?: number;
  box3_1?: number;
  cl1?: number;
  box6?: boolean;
  box6_1?: string | null;
  box7?: boolean;
  box7_1?: string;
  box7_2?: string;
  box7_3?: number;
  box7_4?: number;
  box8?: boolean;
  box8_1?: boolean;
  box9?: number;
  box10?: number;
  box11?: number;
  box12?: number;
  box13?: number;
  box14?: number;
  box15?: number;
  box16?: number;
  box17?: number;
  box18?: number;
  box19?: number;
  box20?: number;
}

// ADD SA102 EMPLOYER
export const addSA102Form = async (
  clientId: string,
  returnId: string,
  values: { name: string; description: string }
) => {
  const response = await fetch(
    `http://localhost:5042/api/${encodeURIComponent(clientId)}/AddSA102Form/${encodeURIComponent(returnId)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add SA102 employer.");
  }

  return data;
};

// GET SA102 EMPLOYER DETAILS
export const getSA102Data = async (
  clientId: string,
  returnId: string,
  formId: number
): Promise<SA102FormData> => {
  const response = await fetch(
    `http://localhost:5042/api/${encodeURIComponent(clientId)}/GetSA102Form/${encodeURIComponent(returnId)}/${formId}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch SA102 details.");
  }

  return data.data;
};

// UPDATE SA102 FORM
export const updateSA102Form = async (
  clientId: string,
  returnId: string,
  formId: number,
  values: SA102FormData
) => {
  const response = await fetch(
    `http://localhost:5042/api/${encodeURIComponent(clientId)}/UpdateSA102Form/${encodeURIComponent(returnId)}/${formId}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update SA102 form.");
  }

  return data;
};

// DELETE SA102 EMPLOYER
export const deleteSA102Form = async (
  clientId: string,
  returnId: string,
  formId: number
) => {
  const response = await fetch(
    `http://localhost:5042/api/${encodeURIComponent(clientId)}/DeleteSA102Form/${encodeURIComponent(returnId)}/${formId}`,
    {
      method: "POST",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete SA102 employer.");
  }

  return data;
};

// GET ALL SA102 EMPLOYERS
export const getSA102Forms = async (
  clientId: string,
  returnId: string
): Promise<SA102FormData[]> => {
  const response = await fetch(
    `http://localhost:5042/api/${encodeURIComponent(clientId)}/GetSA102Forms/${encodeURIComponent(returnId)}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch SA102 employers.");
  }

  return data.data;
};