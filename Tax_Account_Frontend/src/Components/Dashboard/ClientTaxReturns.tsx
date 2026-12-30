
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Spinner } from "@fluentui/react-components";
import { ArrowLeftRegular, EditRegular } from "@fluentui/react-icons";

import {
  getBusinesses,
  getTaxReturnsByClientId,
  type TaxReturnItem,
} from "../../Services/SA100/AuthService";

import "../../styles/ClientTaxReturns.css";

interface Business {
  id: string;
  businessName: string;
  businessType: string;
  clientReference?: string;
  contactPerson?: string;
  contactNumber?: string;
  email?: string;
}

const formatTaxYear = (yearId: number): string => {
  if (!Number.isInteger(yearId)) return "-";

  const endYear = yearId < 100 ? 2000 + yearId : yearId;

  return `${endYear - 1}-${String(endYear % 100).padStart(2, "0")}`;
};

const ClientTaxReturns = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const navigate = useNavigate();

  const [business, setBusiness] = useState<Business | null>(null);
  const [taxReturns, setTaxReturns] = useState<TaxReturnItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!clientId) {
      setError("Client ID is missing.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    const loadData = async () => {
      setLoading(true);
      setError("");
      setBusiness(null);
      setTaxReturns([]);

      try {
        const [businessResponse, returnsResponse] = await Promise.all([
          getBusinesses(1, 10),
          getTaxReturnsByClientId(clientId),
        ]);

        const firstPage = Array.isArray(businessResponse)
          ? businessResponse
          : businessResponse.data ?? [];

        let selectedBusiness = firstPage.find(
          (item: Business) => item.id === clientId
        );

        if (!selectedBusiness && !Array.isArray(businessResponse)) {
          const remainingPages = await Promise.all(
            Array.from(
              {
                length: Math.max(
                  0,
                  (businessResponse.totalPages ?? 1) - 1
                ),
              },
              (_, index) => getBusinesses(index + 2, 10)
            )
          );

          selectedBusiness = remainingPages
            .flatMap((page) => page.data ?? [])
            .find((item: Business) => item.id === clientId);
        }

        if (cancelled) return;

        setBusiness(selectedBusiness ?? null);
        setTaxReturns(returnsResponse ?? []);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load data."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void loadData();

    return () => {
      cancelled = true;
    };
  }, [clientId]);

  const openTaxReturn = (returnId: string) => {
    if (!clientId) return;

    navigate(
      `/Dashboard/TaxandAccount/${encodeURIComponent(
        clientId
      )}/return/${encodeURIComponent(returnId)}/sa100`
    );
  };

  if (loading) {
    return (
      <div className="client-tax-loading">
        <Spinner label="Loading client tax returns..." />
      </div>
    );
  }

  return (
    <div className="client-tax-page">
      <div className="client-tax-header">
        <Button
          appearance="subtle"
          icon={<ArrowLeftRegular />}
          onClick={() =>
            navigate(`/Dashboard/Clients/business/${clientId}`)
          }
        >
          Back
        </Button>

        <h2>Tax & Account</h2>
      </div>

      {error && (
        <p className="client-tax-error" role="alert">
          {error}
        </p>
      )}

      <div className="client-tax-layout">
        {/* LEFT: BUSINESS DETAILS */}
        <aside className="client-tax-business">
          <h3>Business Details</h3>

          {business ? (
            <>
              <div className="client-tax-avatar">
                {business.businessName?.charAt(0).toUpperCase() || "B"}
              </div>

              <h2 className="client-tax-business-name">
                {business.businessName}
              </h2>

              <div className="client-tax-detail">
                <span>Client Reference</span>
                <strong>{business.clientReference || "-"}</strong>
              </div>

              <div className="client-tax-detail">
                <span>Business Type</span>
                <strong>{business.businessType || "-"}</strong>
              </div>

              <div className="client-tax-detail">
                <span>Contact Person</span>
                <strong>{business.contactPerson || "-"}</strong>
              </div>

              <div className="client-tax-detail">
                <span>Phone Number</span>
                <strong>{business.contactNumber || "-"}</strong>
              </div>

              <div className="client-tax-detail">
                <span>Email</span>
                <strong>{business.email || "-"}</strong>
              </div>
            </>
          ) : (
            <p>Business details not found.</p>
          )}
        </aside>

        {/* RIGHT: TAX RETURNS */}
        <main className="client-tax-returns">
          <div className="client-tax-returns-header">
            <h3>Tax Returns</h3>
            <span>{taxReturns.length} Returns</span>
          </div>

          {taxReturns.length === 0 ? (
            <div className="client-tax-empty">
              No tax returns found for this client.
            </div>
          ) : (
            <div className="client-tax-return-list">
              {taxReturns.map((item) => (
                <div className="client-tax-return-card" key={item.id}>
                  <div className="client-tax-return-info">
                    <h4>Tax Return TR-{item.refNo}</h4>

                    <p>
                      Tax Year: {formatTaxYear(item.yearId)}
                    </p>

                    {item.description && (
                      <p>{item.description}</p>
                    )}
                  </div>

                  <Button
                    appearance="subtle"
                    icon={<EditRegular />}
                    onClick={() => openTaxReturn(String(item.id))}
                  >
                    Open
                  </Button>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ClientTaxReturns;
