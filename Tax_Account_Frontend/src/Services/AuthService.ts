const API_URL = "http://localhost:5042/api/ActingOfficeUser";

const BASE_API_URL = "http://localhost:5042/api";

// ================= AUTH HELPERS =================

// GET JWT TOKEN
const getAuthToken = (): string => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error(
      "Authentication token missing. Please login again."
    );
  }

  return token;
};

// GET AUTHORIZATION HEADERS
const getAuthHeaders = (): HeadersInit => {
  const token = getAuthToken();

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

// HANDLE API ERRORS
const handleApiError = async (
  response: Response,
  fallbackMessage: string
): Promise<never> => {
  if (response.status === 401) {
    throw new Error(
      "Session expired or invalid. Please login again."
    );
  }

  if (response.status === 403) {
    throw new Error(
      "You do not have permission to perform this action."
    );
  }

  let message = fallbackMessage;

  try {
    const data = await response.json();

    if (data?.message) {
      message = data.message;
    }
  } catch {
    // Keep fallback message
  }

  throw new Error(message);
};

// ================= REGISTRATION =================

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
}

export const registerUser = async (data: RegisterData) => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    await handleApiError(response, "Registration failed.");
  }

  return await response.json();
};

// ================= LOGIN =================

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

export const loginUser = async (values: {
  email: string;
  password: string;
}): Promise<LoginResponse> => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    await handleApiError(
      response,
      "Login failed. Please check your credentials."
    );
  }

  const data: LoginResponse = await response.json();

  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));

  return data;
};

// ================= GET LOGGED-IN USER =================

export const getLoggedInUser = () => {
  const user = localStorage.getItem("user");

  if (!user) {
    return null;
  }

  return JSON.parse(user);
};

// ================= GET USER ROLE =================

export const getUserRole = (): string | null => {
  const user = getLoggedInUser();

  return user?.role || null;
};

// ================= LOGOUT =================

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// ================= BUSINESS INTERFACES =================

export interface BusinessValues {
  businessName: string;
  businessType: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
  notes: string;
}

export interface BusinessClientData {
  id: string;
  businessName: string;
  businessType: string;
  firstName: string;
  lastName: string;
  contactPerson: string;
  contactNumber: string;
  email: string;
}

// ================= BUSINESS REGISTRATION =================

export const Business = async (values: BusinessValues) => {
  const response = await fetch(
    `${BASE_API_URL}/ClientControllers/add`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        businessName: values.businessName,
        businessType: values.businessType,
        contactPerson: values.contactPerson,
        contactNumber: values.contactNumber,
        email: values.email,
        notes: values.notes,
      }),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Business registration failed."
    );
  }

  return await response.json();
};

// ================= GET BUSINESSES =================

export const getBusinesses = async (
  pageNumber: number = 1,
  pageSize: number = 10
) => {
  const response = await fetch(
    `${BASE_API_URL}/ClientControllers/all?pageNumber=${pageNumber}&pageSize=${pageSize}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to fetch businesses."
    );
  }

  return await response.json();
};

// ================= UPDATE BUSINESS =================

export const updateBusiness = async (
  values: BusinessClientData
) => {
  const response = await fetch(
    `${BASE_API_URL}/ClientControllers/update`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(values),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to update taxpayer information."
    );
  }

  return await response.json();
};

// ================= TAX RETURN INTERFACES =================

export interface CreateTaxReturnRequest {
  yearId: number;
  refNo: number;
  description: string;
  status?: string;
  isSA102: boolean;
  isSA103S: boolean;
}

export interface TaxReturnItem {
  id: string;
  clientId: string;
  yearId: number;
  refNo: number;
  description: string;
  status?: string;
  isSA102: boolean;
  isSA103S: boolean;
}

// ================= CREATE TAX RETURN =================

export const createTaxReturn = async (
  clientId: string,
  values: CreateTaxReturnRequest
) => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/NewReturn`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(values),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to create tax return."
    );
  }

  return await response.json();
};

// ================= GET TAX RETURNS =================

export const getTaxReturnsByClientId = async (
  clientId: string
): Promise<TaxReturnItem[]> => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/GetReturnsByClientId`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      `Failed to fetch tax returns. Status: ${response.status}`
    );
  }

  const data: TaxReturnItem[] = await response.json();

  return data;
};

// ================= DELETE TAX RETURN =================

export const deleteTaxReturn = async (
  clientId: string,
  returnId: string
) => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/DeleteReturn/${encodeURIComponent(returnId)}`,
    {
      method: "POST",
      headers: getAuthHeaders(),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to delete tax return."
    );
  }

  return await response.json();
};

// ================= ADD SA100 MAIN FORM =================

export const addSA100MainForm = async (
  businessId: string,
  returnId: string,
  formData: Record<string, unknown>
) => {
  try {
    const response = await fetch(
      `${BASE_API_URL}/${businessId}/AddMainFormData/${returnId}`,
      {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(formData),
      }
    );

    if (!response.ok) {
      await handleApiError(
        response,
        "Failed to save SA100 Main Form."
      );
    }

    return await response.json();
  } catch (error) {
    console.error("SA100 Main Form API Error:", error);
    throw error;
  }
};

// ================= SAVE SA100 FIELD =================

export const saveSA100Field = async (
  clientId: string,
  returnId: string,
  fieldName: string,
  value: number
) => {
  const response = await fetch(
    `${BASE_API_URL}/${clientId}/SaveSA100Field/${returnId}`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify({
        fieldName,
        value,
      }),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      `Request failed: ${response.status}`
    );
  }

  const responseText = await response.text();

  if (!responseText) {
    return {};
  }

  try {
    return JSON.parse(responseText);
  } catch {
    return {};
  }
};

// ================= SA102 FORM INTERFACE =================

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

// ================= ADD SA102 EMPLOYER =================

export const addSA102Form = async (
  clientId: string,
  returnId: string,
  values: {
    name: string;
    description: string;
  }
) => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/AddSA102Form/${encodeURIComponent(returnId)}`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(values),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to add SA102 employer."
    );
  }

  return await response.json();
};

// ================= GET SA102 EMPLOYER DETAILS =================

export const getSA102Data = async (
  clientId: string,
  returnId: string,
  formId: number
): Promise<SA102FormData> => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/GetSA102Form/${encodeURIComponent(returnId)}/${formId}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to fetch SA102 details."
    );
  }

  const data = await response.json();

  return data.data;
};

// ================= UPDATE SA102 FORM =================

export const updateSA102Form = async (
  clientId: string,
  returnId: string,
  formId: number,
  values: SA102FormData
) => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/UpdateSA102Form/${encodeURIComponent(returnId)}/${formId}`,
    {
      method: "POST",
      headers: getAuthHeaders(),
      body: JSON.stringify(values),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to update SA102 form."
    );
  }

  return await response.json();
};

// ================= DELETE SA102 EMPLOYER =================

export const deleteSA102Form = async (
  clientId: string,
  returnId: string,
  formId: number
) => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/DeleteSA102Form/${encodeURIComponent(returnId)}/${formId}`,
    {
      method: "POST",
      headers: getAuthHeaders(),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to delete SA102 employer."
    );
  }

  return await response.json();
};

// ================= GET ALL SA102 EMPLOYERS =================

export const getSA102Forms = async (
  clientId: string,
  returnId: string
): Promise<SA102FormData[]> => {
  const response = await fetch(
    `${BASE_API_URL}/${encodeURIComponent(clientId)}/GetSA102Forms/${encodeURIComponent(returnId)}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  if (!response.ok) {
    await handleApiError(
      response,
      "Failed to fetch SA102 employers."
    );
  }

  const data = await response.json();

  return data.data;
};