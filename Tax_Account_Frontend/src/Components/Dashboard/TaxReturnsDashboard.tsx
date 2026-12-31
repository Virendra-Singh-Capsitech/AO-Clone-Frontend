import { useCallback, useEffect, useReducer, useState } from "react";
import type { CSSProperties } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  DetailsList,
  SelectionMode,
  SearchBox,
  ComboBox,
  Link,
  Dialog,
  DialogType,
  DialogFooter,
  TextField,
  Checkbox,
  PrimaryButton,
  DefaultButton,
  Stack,
  type IColumn,
  type IComboBoxOption,
} from "@fluentui/react";
import {
  Button,
  Input,
  Spinner,
  Card,
  CardHeader,
  Text,
} from "@fluentui/react-components";
import {
  AddRegular,
  EditRegular,
  DeleteRegular,
} from "@fluentui/react-icons";
import {
  createTaxReturn,
  getTaxReturnsByClientId,
  getBusinesses,
  deleteTaxReturn,
  type CreateTaxReturnRequest,
  type TaxReturnItem,
} from "../../Services/SA100/AuthService";

// Types
type TaxReturnForm = {
  taxYear: string;
  refNo: string;
  description: string;
  importPreviousYear: boolean;
  isSA102: boolean;
  isSA103S: boolean;
  isSA104: boolean;
  isSA105: boolean;
};

type TaxpayerForm = {
  firstName: string;
  lastName: string;
  contactNumber: string;
  email: string;
  contactPerson: string;
};

type BusinessClient = TaxpayerForm & {
  id: string;
  businessName: string;
  businessType: string;
};

type FormAction =
  | { type: "UPDATE"; field: keyof TaxReturnForm; value: string | boolean }
  | { type: "SET_YEAR"; year: string }
  | { type: "RESET" };

// Initial values
const initialForm: TaxReturnForm = {
  taxYear: "",
  refNo: "",
  description: "",
  importPreviousYear: false,
  isSA102: false,
  isSA103S: false,
  isSA104: false,
  isSA105: false,
};

const initialTaxpayerForm: TaxpayerForm = {
  firstName: "",
  lastName: "",
  contactNumber: "",
  email: "",
  contactPerson: "",
};

const statusOptions: IComboBoxOption[] = [
  { key: "Active", text: "Active" },
  { key: "Inactive", text: "Inactive" },
];

const taxYearOptions: IComboBoxOption[] = [
  { key: "2026-27", text: "2026-27" },
  { key: "2025-26", text: "2025-26" },
  { key: "2024-25", text: "2024-25" },
];

const taxpayerFields: { field: keyof TaxpayerForm; label: string }[] = [
  { field: "firstName", label: "First Name" },
  { field: "lastName", label: "Last Name" },
  { field: "contactNumber", label: "Phone" },
  { field: "email", label: "Email" },
  { field: "contactPerson", label: "Contact Person" },
];

const incomeSources: { field: keyof TaxReturnForm; label: string }[] = [
  { field: "isSA102", label: "Employment (SA102)" },
  { field: "isSA103S", label: "Self Employment (SA103)" },
  { field: "isSA104", label: "Partnership (SA104)" },
  { field: "isSA105", label: "UK Property (SA105)" },
];

// Form reducer
function formReducer(state: TaxReturnForm, action: FormAction): TaxReturnForm {
  switch (action.type) {
    case "UPDATE":
      return { ...state, [action.field]: action.value };

    case "SET_YEAR":
      return {
        ...state,
        taxYear: action.year,
        description: action.year
          ? `Tax return for the year ${action.year}`
          : "",
      };

    case "RESET":
      return { ...initialForm };

    default:
      return state;
  }
}

// Helper functions
const formatTaxYear = (yearId: number): string => {
  if (!Number.isInteger(yearId)) return "-";

  const endYear = yearId < 100 ? 2000 + yearId : yearId;

  return `${endYear - 1}-${String(endYear % 100).padStart(2, "0")}`;
};

const getFullName = (firstName: string, lastName: string) =>
  [firstName, lastName].filter(Boolean).join(" ").trim();

const getTaxReturnStatus = (status?: string) =>
  status?.toLowerCase() === "inactive" ? "Inactive" : "Active";

const getErrorMessage = (error: unknown, fallback: string) =>
  error instanceof Error ? error.message : fallback;

export default function TaxReturnsDashboard() {
  const navigate = useNavigate();
  const { businessId } = useParams<{ businessId: string }>();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Active");
  const [taxReturns, setTaxReturns] = useState<TaxReturnItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [listError, setListError] = useState("");

  const [isAddTaxReturnOpen, setIsAddTaxReturnOpen] = useState(false);
  const [form, dispatch] = useReducer(formReducer, initialForm);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  const [client, setClient] = useState<BusinessClient | null>(null);
  const [isClientLoading, setIsClientLoading] = useState(true);
  const [clientError, setClientError] = useState("");
  const [isEditingTaxpayer, setIsEditingTaxpayer] = useState(false);
  const [isUpdatingClient, setIsUpdatingClient] = useState(false);
  const [editError, setEditError] = useState("");
  const [taxpayerForm, setTaxpayerForm] =
    useState<TaxpayerForm>(initialTaxpayerForm);

  // Load tax returns
  const loadTaxReturns = useCallback(async () => {
    if (!businessId) {
      setTaxReturns([]);
      setListError("Business ID is missing.");
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setListError("");

      const data = await getTaxReturnsByClientId(businessId);
      setTaxReturns(data);
    } catch (error) {
      setTaxReturns([]);
      setListError(getErrorMessage(error, "Failed to load tax returns."));
    } finally {
      setIsLoading(false);
    }
  }, [businessId]);

  // Load taxpayer information
  const loadClient = useCallback(async () => {
    if (!businessId) {
      setClient(null);
      setClientError("Business ID is missing.");
      setIsClientLoading(false);
      return;
    }

    try {
      setIsClientLoading(true);
      setClientError("");
      setClient(null);

      const response = await getBusinesses();

      const businesses: BusinessClient[] = Array.isArray(response)
        ? response
        : Array.isArray(response.data)
          ? response.data
          : [];

      const selectedClient = businesses.find(
        (item) => item.id === businessId
      );

      if (!selectedClient) {
        setClientError("Selected client information was not found.");
        return;
      }

      setClient(selectedClient);
    } catch (error) {
      setClientError(
        getErrorMessage(error, "Failed to load client information.")
      );
    } finally {
      setIsClientLoading(false);
    }
  }, [businessId]);

  useEffect(() => {
    void loadTaxReturns();
    void loadClient();
  }, [loadTaxReturns, loadClient]);

  const updateField = (
    field: keyof TaxReturnForm,
    value: string | boolean
  ) => dispatch({ type: "UPDATE", field, value });

  const updateTaxpayerField = (
    field: keyof TaxpayerForm,
    value: string
  ) => setTaxpayerForm((previous) => ({
    ...previous,
    [field]: value,
  }));

  // Navigate to tax return
  const openTaxReturn = (returnId: string) => {
    if (!businessId || !returnId) {
      setListError("Return ID or Business ID is missing.");
      return;
    }

    navigate(
      `/Dashboard/TaxandAccount/${encodeURIComponent(businessId)}/return/${encodeURIComponent(returnId)}/sa100`
    );
  };

  // Create tax return
  const handleSave = async () => {
    if (isSaving) return;

    if (!businessId) {
      setError("Business ID is missing.");
      return;
    }

    if (!form.taxYear) {
      setError("Please select a tax year.");
      return;
    }

    const yearId = Number(form.taxYear.split("-")[1]);
    const refNo = Number(form.refNo.trim());

    if (!Number.isInteger(yearId)) {
      setError("Invalid tax year.");
      return;
    }

    if (!form.refNo.trim() || !Number.isSafeInteger(refNo) || refNo <= 0) {
      setError("Please enter a valid Ref. No.");
      return;
    }

    const values: CreateTaxReturnRequest = {
      yearId,
      refNo,
      description: form.description.trim(),
      status: "Active",
      isSA102: form.isSA102,
    };

    try {
      setIsSaving(true);
      setError("");

      const result = await createTaxReturn(businessId, values);
      const returnId =
        result.data?.id ?? result.data?._id ?? result.id ?? result._id;

      await loadTaxReturns();

      dispatch({ type: "RESET" });
      setIsAddTaxReturnOpen(false);

      if (!returnId) {
        setListError("Tax return saved, but Return ID was not received.");
        return;
      }

      openTaxReturn(String(returnId));
    } catch (error) {
      setError(getErrorMessage(error, "Failed to create tax return."));
    } finally {
      setIsSaving(false);
    }
  };

  // Close tax return popup
  const handleCancel = () => {
    if (isSaving) return;

    dispatch({ type: "RESET" });
    setError("");
    setIsAddTaxReturnOpen(false);
  };

  // Delete tax return
  const handleDelete = async (returnId: string) => {
    if (!businessId || !returnId) {
      setListError("Business ID or Return ID is missing.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this tax return?")) {
      return;
    }

    try {
      setListError("");
      await deleteTaxReturn(businessId, returnId);
      await loadTaxReturns();
    } catch (error) {
      setListError(getErrorMessage(error, "Failed to delete tax return."));
    }
  };

  // Edit taxpayer information
  const handleOpenTaxpayerEdit = () => {
    if (!client) return;

    setTaxpayerForm({
      firstName: client.firstName ?? "",
      lastName: client.lastName ?? "",
      contactNumber: client.contactNumber ?? "",
      email: client.email ?? "",
      contactPerson: client.contactPerson ?? "",
    });

    setEditError("");
    setIsEditingTaxpayer(true);
  };

  const handleCancelTaxpayerEdit = () => {
    if (isUpdatingClient) return;

    setIsEditingTaxpayer(false);
    setEditError("");
  };

  // Update taxpayer information
  const handleUpdateTaxpayer = async () => {
    if (!client || isUpdatingClient) return;

    if (!taxpayerForm.firstName.trim() && !taxpayerForm.lastName.trim()) {
      setEditError("Please enter the taxpayer name.");
      return;
    }

    if (!taxpayerForm.email.trim()) {
      setEditError("Please enter an email address.");
      return;
    }

    const updatedClient: BusinessClient = {
      ...client,
      firstName: taxpayerForm.firstName.trim(),
      lastName: taxpayerForm.lastName.trim(),
      contactNumber: taxpayerForm.contactNumber.trim(),
      email: taxpayerForm.email.trim(),
      contactPerson: taxpayerForm.contactPerson.trim(),
    };

    try {
      setIsUpdatingClient(true);
      setEditError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Authentication token is missing. Please login again.");
      }

      const response = await fetch(
        "http://localhost:5159/api/Client/update",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updatedClient),
        }
      );

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const validationErrors = data?.errors
          ? Object.values(data.errors).flat().join(" ")
          : "";

        throw new Error(
          data?.message ||
          validationErrors ||
          data?.title ||
          `Failed to update taxpayer information (${response.status}).`
        );
      }

      if (!data?.client) {
        throw new Error("Updated client information was not returned.");
      }

      setClient(data.client);
      setIsEditingTaxpayer(false);
    } catch (error) {
      setEditError(
        getErrorMessage(error, "Failed to update taxpayer information.")
      );
    } finally {
      setIsUpdatingClient(false);
    }
  };

  // Search and filter tax returns
  const filteredTaxReturns = taxReturns.filter((item) => {
    const searchValue = search.trim().toLowerCase();

    const matchesSearch = [
      String(item.refNo ?? ""),
      formatTaxYear(item.yearId),
      item.description ?? "",
    ].some((value) => value.toLowerCase().includes(searchValue));

    return matchesSearch && getTaxReturnStatus(item.status) === status;
  });

  // DetailsList columns
  const columns: IColumn[] = [
    {
      key: "refNo",
      name: "Ref. No.",
      fieldName: "refNo",
      minWidth: 90,
      maxWidth: 110,
      isResizable: true,
      onRender: (item: TaxReturnItem) => (
        <Link onClick={() => openTaxReturn(item.id)}>
          TR-{item.refNo}
        </Link>
      ),
    },
    {
      key: "taxYear",
      name: "Tax Year",
      minWidth: 100,
      maxWidth: 120,
      isResizable: true,
      onRender: (item: TaxReturnItem) => formatTaxYear(item.yearId),
    },
    {
      key: "description",
      name: "Description",
      fieldName: "description",
      minWidth: 150,
      isResizable: true,
    },
    {
      key: "status",
      name: "Status",
      minWidth: 90,
      maxWidth: 110,
      onRender: (item: TaxReturnItem) => {
        const itemStatus = getTaxReturnStatus(item.status);

        return (
          <span
            style={{
              color: itemStatus === "Active" ? "#137333" : "#c5221f",
              fontWeight: 600,
            }}
          >
            {itemStatus}
          </span>
        );
      },
    },
    {
      key: "actions",
      name: "Action",
      minWidth: 140,
      maxWidth: 160,
      onRender: (item: TaxReturnItem) => (
        <>
          <Button
            appearance="subtle"
            size="small"
            icon={<EditRegular />}
            onClick={() => openTaxReturn(item.id)}
          >
            Edit
          </Button>
          <Button
            appearance="subtle"
            size="small"
            icon={<DeleteRegular />}
            aria-label="Delete tax return"
            onClick={() => handleDelete(item.id)}
          />
        </>
      ),
    },
  ];

  const renderError = (message: string) =>
    message ? (
      <div role="alert" style={errorStyle}>
        {message}
      </div>
    ) : null;

  const renderTaxpayerValue = (label: string, value?: string) => (
    <div>
      <div style={labelStyle}>{label}</div>
      <div style={valueStyle}>{value || "-"}</div>
    </div>
  );

  return (
    <div>
      <div style={dashboardStyle}>
        {/* Tax Return Section */}
        <div style={{ flex: "3 1 600px", minWidth: 0 }}>
          <div className="tax-toolbar">
            <Button
              appearance="subtle"
              icon={<AddRegular />}
              onClick={() => {
                setError("");
                setIsAddTaxReturnOpen(true);
              }}
            >
              Tax Return
            </Button>

            <div className="tax-toolbar-right">
              <SearchBox
                placeholder="Search..."
                value={search}
                onChange={(_, value) => setSearch(value ?? "")}
                styles={{ root: { width: 220 } }}
              />
              <ComboBox
                placeholder="Select status"
                options={statusOptions}
                selectedKey={status}
                onChange={(_, option) =>
                  setStatus(String(option?.key ?? "Active"))
                }
                allowFreeform={false}
                autoComplete="on"
                styles={{ root: { width: 150 } }}
              />
            </div>
          </div>

          {/* Tax Return DetailsList */}
          <div style={{ marginTop: 20, overflowX: "auto" }}>
            {renderError(listError)}

            {isLoading ? (
              <Spinner label="Loading tax returns..." />
            ) : filteredTaxReturns.length === 0 ? (
              <Text>No tax returns found.</Text>
            ) : (
              <DetailsList
                items={filteredTaxReturns}
                columns={columns}
                getKey={(item: TaxReturnItem) => item.id}
                selectionMode={SelectionMode.none}
              />
            )}
          </div>
        </div>

        {/* Taxpayer Information */}
        <aside style={{ flex: "1 1 260px", minWidth: 0 }}>
          <Card style={taxpayerCardStyle}>
            <CardHeader
              header={
                <Text
                  weight="semibold"
                  style={{ fontSize: 15, color: "#0067c0" }}
                >
                  Taxpayer Information
                </Text>
              }
              action={
                <Button
                  appearance="subtle"
                  icon={<EditRegular />}
                  aria-label="Edit taxpayer information"
                  disabled={!client || isClientLoading || isEditingTaxpayer}
                  onClick={handleOpenTaxpayerEdit}
                />
              }
            />

            <Card style={informationCardStyle}>
              {isClientLoading ? (
                <Spinner label="Loading taxpayer..." />
              ) : clientError ? (
                renderError(clientError)
              ) : client ? (
                isEditingTaxpayer ? (
                  <div style={taxpayerFormStyle}>
                    {taxpayerFields.map(({ field, label }) => (
                      <div key={field}>
                        <label htmlFor={`taxpayer-${field}`}>
                          {label}
                        </label>
                        <Input
                          id={`taxpayer-${field}`}
                          type={
                            field === "email"
                              ? "email"
                              : field === "contactNumber"
                                ? "tel"
                                : "text"
                          }
                          style={{ width: "100%" }}
                          value={taxpayerForm[field]}
                          disabled={isUpdatingClient}
                          onChange={(_, data) =>
                            updateTaxpayerField(field, data.value)
                          }
                        />
                      </div>
                    ))}

                    {renderError(editError)}

                    <div style={actionStyle}>
                      <Button
                        appearance="secondary"
                        disabled={isUpdatingClient}
                        onClick={handleCancelTaxpayerEdit}
                      >
                        Cancel
                      </Button>
                      <Button
                        appearance="primary"
                        disabled={isUpdatingClient}
                        onClick={handleUpdateTaxpayer}
                      >
                        {isUpdatingClient ? "Saving..." : "Save Changes"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div style={taxpayerDetailsStyle}>
                    {renderTaxpayerValue(
                      "Full Name",
                      getFullName(client.firstName, client.lastName) ||
                        client.businessName
                    )}
                    {renderTaxpayerValue("Phone", client.contactNumber)}
                    {renderTaxpayerValue("Email", client.email)}
                    {renderTaxpayerValue("Contact Person", client.contactPerson)}
                  </div>
                )
              ) : (
                <Text style={labelStyle}>
                  No taxpayer information available.
                </Text>
              )}
            </Card>
          </Card>
        </aside>
      </div>

      {/* Fluent UI Add Tax Return Popup */}
      <Dialog
        hidden={!isAddTaxReturnOpen}
        onDismiss={handleCancel}
        minWidth={320}
        maxWidth={650}
        dialogContentProps={{
          type: DialogType.close,
          title: "Add Tax Return",
          showCloseButton: !isSaving,
        }}
        modalProps={{
          isBlocking: true,
          styles: {
            main: {
              width: 650,
              maxWidth: "95vw",
              borderRadius: 8,
            },
          },
        }}
      >
        <Stack tokens={{ childrenGap: 18 }}>
          <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            <Stack.Item grow={1} styles={{ root: { minWidth: 180 } }}>
              <ComboBox
                label="Tax Year"
                placeholder="Select tax year"
                options={taxYearOptions}
                selectedKey={form.taxYear || null}
                allowFreeform={false}
                autoComplete="on"
                required
                disabled={isSaving}
                onChange={(_, option) =>
                  dispatch({
                    type: "SET_YEAR",
                    year: String(option?.key ?? ""),
                  })
                }
              />
            </Stack.Item>

            <Stack.Item grow={1} styles={{ root: { minWidth: 180 } }}>
              <TextField
                label="Ref. No."
                placeholder="Enter reference number"
                value={form.refNo}
                required
                disabled={isSaving}
                onChange={(_, value) =>
                  updateField("refNo", value ?? "")
                }
              />
            </Stack.Item>
          </Stack>

          <TextField
            label="Description"
            placeholder="Enter description"
            value={form.description}
            disabled={isSaving}
            onChange={(_, value) =>
              updateField("description", value ?? "")
            }
          />

          <hr style={{ border: 0, borderTop: "1px solid #e5e5e5" }} />

          <Checkbox
            label="Import from previous year?"
            checked={form.importPreviousYear}
            disabled={isSaving}
            onChange={(_, checked) =>
              updateField("importPreviousYear", !!checked)
            }
          />

          <Stack tokens={{ childrenGap: 12 }}>
            <Text weight="semibold">Sources of Income</Text>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 14,
              }}
            >
              {incomeSources.map(({ field, label }) => (
                <Checkbox
                  key={field}
                  label={label}
                  checked={form[field] === true}
                  disabled={isSaving}
                  onChange={(_, checked) =>
                    updateField(field, !!checked)
                  }
                />
              ))}
            </div>

            <Text style={{ color: "#0078d4", fontWeight: 600 }}>
              More
            </Text>
          </Stack>

          {renderError(error)}
        </Stack>

        <DialogFooter>
          <DefaultButton
            text="Cancel"
            disabled={isSaving}
            onClick={handleCancel}
          />
          <PrimaryButton
            text={isSaving ? "Saving..." : "Save"}
            disabled={isSaving}
            onClick={handleSave}
          />
        </DialogFooter>
      </Dialog>
    </div>
  );
}

// Styles
const dashboardStyle: CSSProperties = {
  display: "flex",
  gap: 16,
  alignItems: "flex-start",
  flexWrap: "wrap",
};

const taxpayerCardStyle: CSSProperties = {
  width: "100%",
  backgroundColor: "#f5f6fa",
  borderRadius: 8,
  padding: 16,
  boxSizing: "border-box",
};

const informationCardStyle: CSSProperties = {
  backgroundColor: "#fff",
  borderRadius: 10,
  padding: 18,
  minHeight: 600,
  boxShadow: "none",
};

const taxpayerFormStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 14,
};

const taxpayerDetailsStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 20,
};

const labelStyle: CSSProperties = {
  color: "#777",
  fontSize: 12,
  marginBottom: 6,
};

const valueStyle: CSSProperties = {
  color: "#222",
  fontSize: 13,
  fontWeight: 500,
  overflowWrap: "anywhere",
};

const errorStyle: CSSProperties = {
  color: "#d13438",
  fontSize: 13,
  padding: "6px 0",
};

const actionStyle: CSSProperties = {
  display: "flex",
  justifyContent: "flex-end",
  gap: 8,
  marginTop: 6,
};