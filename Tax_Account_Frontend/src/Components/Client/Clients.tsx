import { useState, useEffect } from "react";
import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import {
  Business as addBusiness,
  getBusinesses,
} from "../../Services/SA100/AuthService";
import { Button, Input, Textarea } from "@fluentui/react-components";
import {
  DetailsList, SearchBox, ComboBox, Panel, PanelType,
  TextField, ChoiceGroup, SelectionMode,
  type IColumn, type IComboBoxOption, type ITextFieldProps,
} from "@fluentui/react";
import { AddRegular, ArrowClockwiseRegular } from "@fluentui/react-icons";
// import "../styles/Clients.css";
import "../../styles/Clients.css";

type TabType = "Businesses" | "Contacts" | "Users Management";
type ContactMode = "New" | "Existing";

const profileTabs = [
  "Profile", "History", "Billing", "Approvals", "Communication",
  "Contacts", "AML", "Data-link", "Documents",
] as const;

type ProfileTab = (typeof profileTabs)[number];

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

const businessTypes = [
  "Limited", "LLP", "Individual", "Partnership", "Trust",
  "Limited Partnership", "Charitable Company",
  "Charitable Incorporated Organisation",
  "Unincorporated Charity", "Proposed Company",
];

const joinerFields = [
  "Closed/won date", "Occupation/Industry", "IR35 status",
  "Lead source", "Service commence date", "First DD collection",
  "Engagement email sent", "T&C sign date", "Onboarding completed on",
];

const assignmentFields = ["First response", "Account manager", "Team"];

const profileFields: [keyof Business, string][] = [
  ["businessName", "Business Name"],
  ["businessType", "Business Type"],
  ["clientReference", "Client Reference"],
  ["contactPerson", "Contact Person"],
  ["contactNumber", "Phone Number"],
  ["email", "Email"],
];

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

type FormField = keyof typeof initialValues;

const toOptions = (values: string[]): IComboBoxOption[] =>
  values.map(text => ({ key: text, text }));

const statusOptions = toOptions(["All Status", "Active", "Inactive"]);
const businessTypeOptions = toOptions(["All Types", ...businessTypes]);

const createColumn = (
  field: keyof Business,
  name: string,
  minWidth: number,
  maxWidth: number,
  onRender?: IColumn["onRender"]
): IColumn => ({
  key: field,
  fieldName: field,
  name,
  minWidth,
  maxWidth,
  isResizable: true,
  onRender: onRender ?? ((item: Business) => item[field] || "-"),
});

const fetchAllBusinesses = async (): Promise<PaginatedResponse> => {
  const first: PaginatedResponse = await getBusinesses(1, 10);

  const remaining: PaginatedResponse[] = await Promise.all(
    Array.from({ length: Math.max(0, first.totalPages - 1) },
      (_, index) => getBusinesses(index + 2, 10))
  );

  return {
    ...first,
    data: [...first.data, ...remaining.flatMap(response => response.data)],
  };
};

// Client Profile
const ClientProfile = ({ business, onBack, onTaxReturns }: {
  business: Business;
  onBack: () => void;
  onTaxReturns: () => void;
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>("Profile");
  const [details, setDetails] = useState<Record<string, string>>({});

  const updateDetail = (field: string, value: string) =>
    setDetails(previous => ({ ...previous, [field]: value }));

  const renderFields = (fields: string[], placeholder: string) =>
    fields.map(field => (
      <div key={field}>
        <label>{field}</label>
        <Input
          placeholder={placeholder}
          value={details[field] || ""}
          onChange={(_, data) => updateDetail(field, data.value)}
        />
      </div>
    ));

  const actions: [string, string, ProfileTab?][] = [
    ["▤", "Document", "Documents"],
    ["✉", "Email", "Communication"],
    ["£", "Billing", "Billing"],
    ["⌕", "Search"], ["▤", "Notes"], ["↗", "Link"],
    ["▦", "Calendar"], ["▣", "Lock"], ["♙", "User"], ["○", "Other"],
  ];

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
        <button className="profile-settings" type="button" title="Settings">⚙</button>
      </div>

      <div className="profile-actions">
        {actions.map(([icon, label, tab]) => (
          <button key={label} type="button" title={label}
            onClick={() => tab && setActiveTab(tab)}>
            <span>{icon}</span>
            <small>{label}</small>
          </button>
        ))}
      </div>

      <div className="profile-tabs">
        {profileTabs.map(tab => (
          <button key={tab} type="button"
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Profile" ? (
        <>
          <section className="profile-section">
            <h3>Business Information</h3>
            <div className="profile-grid">
              {profileFields.map(([field, label]) => (
                <div key={field}>
                  <label>{label}</label>
                  <Input value={business[field] || ""} readOnly />
                </div>
              ))}
            </div>
          </section>

          <section className="profile-section">
            <h3>Joiner Information</h3>
            <div className="profile-grid">
              {renderFields(joinerFields, "Add value...")}
            </div>
            <div className="profile-notes">
              <label>Other notes</label>
              <Textarea
                placeholder="Enter other notes..."
                value={details["Other notes"] || ""}
                onChange={(_, data) => updateDetail("Other notes", data.value)}
                resize="vertical"
              />
            </div>
          </section>

          <section className="profile-section">
            <h3>Assignment</h3>
            <div className="profile-grid">
              {renderFields(assignmentFields, "Assign...")}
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
          <h3>{activeTab}</h3>
          <p className="empty-message">
            {activeTab} information will be added later.
          </p>
        </section>
      )}
    </div>
  );
};

// Clients
const Clients = ({ openProfileOnClick = true }: {
  openProfileOnClick?: boolean;
}) => {
  const navigate = useNavigate();
  const { clientId } = useParams<{ clientId: string }>();

  const [activeTab, setActiveTab] = useState<TabType>("Businesses");
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalRecords, setTotalRecords] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [businessTypeFilter, setBusinessTypeFilter] = useState("All Types");

  useEffect(() => {
    let cancelled = false;

    const fetchBusinesses = async () => {
      try {
        setIsLoading(true);
        setFetchError("");

        const response: PaginatedResponse =
          clientId || !openProfileOnClick
            ? await fetchAllBusinesses()
            : await getBusinesses(pageNumber, pageSize);

        if (cancelled) return;

        setBusinesses(response.data);
        setTotalRecords(response.totalRecords);
        setTotalPages(response.totalPages);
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

    return () => { cancelled = true; };
  }, [pageNumber, pageSize, refreshKey, openProfileOnClick, clientId]);

  const handleBusinessClick = (id: string) =>
    navigate(openProfileOnClick
      ? `/Dashboard/Clients/business/${id}`
      : `/Dashboard/TaxandAccount/${id}`);

  const handleRefresh = () => setRefreshKey(previous => previous + 1);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values, { resetForm }) => {
      try {
        await addBusiness({
          ...values,
          contactPerson: values.contactMode === "New"
            ? `${values.firstName} ${values.lastName}`.trim()
            : values.contactPerson,
        });

        setPageNumber(1);
        handleRefresh();
        resetForm();
        setIsContactOpen(false);
        setIsPanelOpen(false);
      } catch (error) {
        console.error("Business registration error:", error);
        alert(error instanceof Error ? error.message : "Something went wrong.");
      }
    },
  });

  const togglePanel = (open: boolean) => {
    formik.resetForm();
    setIsContactOpen(false);
    setIsPanelOpen(open);
  };

  const textField = (name: FormField, label: string, props?: ITextFieldProps) => (
    <TextField
      {...props}
      name={name}
      label={label}
      value={formik.values[name]}
      onChange={(_, value) => formik.setFieldValue(name, value ?? "")}
    />
  );

  const comboField = (
    name: FormField, label: string, options: string[], required = false
  ) => (
    <ComboBox
      label={label}
      required={required}
      placeholder="Select"
      options={toOptions(options)}
      selectedKey={formik.values[name] || null}
      onChange={(_, option) => formik.setFieldValue(name, option?.key ?? "")}
    />
  );

  const filteredBusinesses = businesses.filter(business => {
    const search = searchTerm.trim().toLowerCase();

    const matchesSearch = [
      business.businessName, business.businessType,
      business.contactPerson, business.email, business.clientReference,
    ].some(value => (value ?? "").toLowerCase().includes(search));

    const matchesStatus = statusFilter === "All Status" ||
      (business.status ?? "Active").toLowerCase() === statusFilter.toLowerCase();

    const matchesType = businessTypeFilter === "All Types" ||
      (business.businessType ?? "").toLowerCase() === businessTypeFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesType;
  });

  const displayedBusinesses = openProfileOnClick
    ? filteredBusinesses
    : filteredBusinesses.slice((pageNumber - 1) * pageSize, pageNumber * pageSize);

  const displayTotalRecords = openProfileOnClick
    ? totalRecords : filteredBusinesses.length;

  const displayTotalPages = openProfileOnClick
    ? totalPages : Math.ceil(filteredBusinesses.length / pageSize);

  const contacts = businesses.filter(business =>
    [business.contactPerson, business.contactNumber, business.email]
      .some(value => Boolean(value?.trim()))
  );

  const selectedBusiness = businesses.find(business => business.id === clientId);

  const renderBusinessName = (item: Business) => (
    <Button appearance="subtle" size="small"
      onClick={() => handleBusinessClick(item.id)}>
      {item.businessName || "-"}
    </Button>
  );

  const renderStatus = (item: Business) => {
    const status = item.status || "Active";
    return <span className={`business-status ${status.toLowerCase()}`}>{status}</span>;
  };

  const businessColumns: IColumn[] = [
    createColumn("clientReference", "Client Id", 90, 120),
    createColumn("businessName", "Business Name", 150, 220, renderBusinessName),
    createColumn("businessType", "Business Type", 110, 150),
    createColumn("contactPerson", "Contact Person", 130, 180),
    createColumn("contactNumber", "Phone Number", 120, 150),
    createColumn("email", "Email", 150, 220),
    createColumn("status", "Status", 90, 110, renderStatus),
    createColumn("notes", "Notes", 120, 200),
  ];

  const contactColumns: IColumn[] = [
    createColumn("contactPerson", "Contact Name", 140, 200),
    createColumn("contactNumber", "Phone Number", 120, 160),
    createColumn("email", "Email", 160, 220),
    createColumn("notes", "Notes", 120, 200),
    createColumn("businessName", "Associated Business", 150, 220, renderBusinessName),
  ];

  const renderList = (items: Business[], columns: IColumn[], emptyMessage: string) => {
    if (isLoading) return <p className="empty-message">Loading...</p>;
    if (fetchError) return <p className="empty-message" role="alert">{fetchError}</p>;
    if (!items.length) return <p className="empty-message">{emptyMessage}</p>;

    return (
      <div className="business-table-wrapper">
        <DetailsList
          items={items}
          columns={columns}
          selectionMode={SelectionMode.none}
          getKey={(item: Business) => item.id}
        />
      </div>
    );
  };

  const handleFilterChange = (
    setter: (value: string) => void, value: string
  ) => {
    setter(value);
    setPageNumber(1);
  };

  // Pagination
  const handlePreviousPage = () => {
    if (pageNumber > 1) setPageNumber(previous => previous - 1);
  };

  const handleNextPage = () => {
    if (pageNumber < displayTotalPages) setPageNumber(previous => previous + 1);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= displayTotalPages) setPageNumber(page);
  };

  const startRecord = displayTotalRecords === 0
    ? 0 : (pageNumber - 1) * pageSize + 1;

  const endRecord = Math.min(pageNumber * pageSize, displayTotalRecords);

  const isSaveDisabled = formik.isSubmitting ||
    !formik.values.businessName.trim() ||
    !formik.values.businessType.trim() ||
    (isContactOpen && formik.values.contactMode === "Existing" &&
      !formik.values.existingContactId.trim());

  if (clientId) {
    if (isLoading) return <p className="empty-message">Loading client profile...</p>;
    if (fetchError) return <p className="empty-message" role="alert">{fetchError}</p>;
    if (!selectedBusiness) return <p className="empty-message">Client not found.</p>;

    return (
      <ClientProfile
        business={selectedBusiness}
        onBack={() => navigate("/Dashboard/BusinessClients")}
        onTaxReturns={() =>
          navigate(`/Dashboard/Clients/business/${selectedBusiness.id}/tax-returns`)
        }
      />
    );
  }

  return (
    <div className="clients-page">
      <div className="clients-tabs">
        {(["Businesses", "Contacts", "Users Management"] as TabType[]).map(tab => (
          <button key={tab} type="button"
            className={`clients-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}>
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Businesses" && (
        <>
          <div className="business-toolbar">
            <div className="business-toolbar-left">
              <Button appearance="subtle" icon={<AddRegular />}
                onClick={() => togglePanel(true)}>
                Add business
              </Button>
              <Button appearance="subtle" icon={<ArrowClockwiseRegular />}
                onClick={handleRefresh} disabled={isLoading}>
                Refresh
              </Button>
            </div>

            <div className="business-filters">
              <SearchBox
                className="business-search"
                placeholder="Search businesses..."
                value={searchTerm}
                onChange={(_, value) => handleFilterChange(setSearchTerm, value ?? "")}
              />
              <ComboBox
                className="business-status-filter"
                ariaLabel="Filter by status"
                options={statusOptions}
                selectedKey={statusFilter}
                onChange={(_, option) =>
                  handleFilterChange(setStatusFilter, String(option?.key ?? "All Status"))}
              />
              <ComboBox
                className="business-type-filter"
                ariaLabel="Filter by business type"
                options={businessTypeOptions}
                selectedKey={businessTypeFilter}
                onChange={(_, option) =>
                  handleFilterChange(setBusinessTypeFilter, String(option?.key ?? "All Types"))}
              />
            </div>
          </div>

          {renderList(displayedBusinesses, businessColumns, "No businesses found.")}

          {!isLoading && !fetchError && displayTotalPages > 0 && (
            <div className="business-pagination">
              <div className="pagination-info">
                Showing {startRecord} - {endRecord} of {displayTotalRecords} businesses
              </div>
              <div className="pagination-buttons">
                <Button appearance="secondary" disabled={pageNumber === 1}
                  onClick={handlePreviousPage}>
                  Previous
                </Button>
                {Array.from({ length: displayTotalPages }, (_, index) => index + 1)
                  .map(page => (
                    <Button key={page}
                      appearance={pageNumber === page ? "primary" : "secondary"}
                      onClick={() => handlePageChange(page)}>
                      {page}
                    </Button>
                  ))}
                <Button appearance="secondary" disabled={pageNumber >= displayTotalPages}
                  onClick={handleNextPage}>
                  Next
                </Button>
              </div>
              <div>
                <span>Rows per page: </span>
                <select value={pageSize}
                  onChange={event => {
                    setPageSize(Number(event.target.value));
                    setPageNumber(1);
                  }}>
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
              </div>
            </div>
          )}
        </>
      )}

      {activeTab === "Contacts" && (
        <div className="clients-list">
          <h3>Contacts</h3>
          {renderList(contacts, contactColumns, "No contacts available yet.")}
        </div>
      )}

      <Panel
        className="business-panel"
        headerText="Add business"
        type={PanelType.medium}
        isOpen={isPanelOpen}
        onDismiss={() => togglePanel(false)}
        closeButtonAriaLabel="Close"
      >
        <form className="business-form" onSubmit={formik.handleSubmit}>
          <div className="form-row">
            {comboField("businessType", "Type", businessTypes, true)}
            {textField("businessName", "Business name or number", {
              required: true,
              placeholder: "Enter business name or number",
            })}
          </div>

          <div className="contact-section">
            <button type="button" className="contact-section-header"
              aria-expanded={isContactOpen}
              onClick={() => setIsContactOpen(previous => !previous)}>
              {isContactOpen ? "− Contact" : "+ Contact"}
            </button>

            {isContactOpen && (
              <div className="contact-section-body">
                <ChoiceGroup
                  selectedKey={formik.values.contactMode}
                  options={[{ key: "New", text: "Add new contact" }]}
                  onChange={(_, option) =>
                    formik.setFieldValue("contactMode", option?.key ?? "New")}
                />

                {formik.values.contactMode === "New" ? (
                  <>
                    <div className="form-row">
                      {textField("firstName", "First name")}
                      {textField("lastName", "Last name")}
                    </div>

                    {textField("alias", "Alias", { placeholder: "Enter alias" })}

                    <div className="form-row">
                      {textField("designation", "Designation")}
                      {comboField("mode", "Mode", ["Primary", "Secondary"])}
                    </div>

                    <div className="form-row">
                      {textField("contactNumber", "Phone number", { type: "tel" })}
                      {comboField("phoneType", "Phone type", ["Home", "Work", "Mobile"])}
                    </div>

                    <div className="form-row">
                      {textField("email", "Email", { type: "email" })}
                      {comboField("emailType", "Email type", ["Home", "Work"])}
                    </div>

                    {textField("notes", "Notes", { multiline: true, resizable: true })}
                  </>
                ) : (
                  textField("existingContactId", "Existing Contact ID", {
                    placeholder: "Enter existing contact ID",
                  })
                )}
              </div>
            )}
          </div>

          <div className="form-actions">
            <Button type="button" appearance="secondary"
              onClick={() => togglePanel(false)}>
              Cancel
            </Button>
            <Button type="submit" appearance="primary" disabled={isSaveDisabled}>
              {formik.isSubmitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </Panel>
    </div>
  );
};

export default Clients;