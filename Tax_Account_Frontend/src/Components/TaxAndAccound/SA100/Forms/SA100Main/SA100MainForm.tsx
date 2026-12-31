import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import SA100Sidebar from "./SA100Sidebar";
import InterestDividendStatePension from "./InterestDividendStatePension";
import TaxReliefs from "./TaxReliefs";
import SA102Form from "../Supplementary/SA102Form";
import { SA102ReturnContextProvider } from "../../../Context/SA102ReturnContext";
import { getTaxReturnsByClientId } from "../../../../../Services/SA100/AuthService";

// Define Tax Return Interface
interface TaxReturn {
  id: string;
  isSA102?: boolean;
}

const SA100MainForm = () => {
  const { businessId, returnId } = useParams<{
    businessId: string;
    returnId: string;
  }>();

  const [selectedMenu, setSelectedMenu] = useState("interest-dividend");
  const [showSA102, setShowSA102] = useState(false);

  useEffect(() => {
    const loadReturnSelection = async () => {
      try {
        const returns: TaxReturn[] =
          await getTaxReturnsByClientId(businessId!);

        const currentReturn = returns.find(
          (item: TaxReturn) => item.id === returnId
        );

        setShowSA102(currentReturn?.isSA102 === true);
      } catch (error) {
        console.error("Failed to load tax return selection:", error);
        setShowSA102(false);
      }
    };

    if (businessId && returnId) {
      void loadReturnSelection();
    }
  }, [businessId, returnId]);

  const handleMenuSelect = (menu: string) => {
    setSelectedMenu(menu);
  };

  const renderSelectedForm = () => {
    switch (selectedMenu) {
      case "interest-dividend":
        return <InterestDividendStatePension />;

      case "tax-reliefs":
        return <TaxReliefs />;

      case "sa102":
        return showSA102 ? (
          <SA102ReturnContextProvider
            clientId={businessId!}
            returnId={returnId!}
          >
            <SA102Form />
          </SA102ReturnContextProvider>
        ) : (
          <InterestDividendStatePension />
        );

      case "miscellaneous-income":
        return <h2>Miscellaneous Incomes</h2>;

      case "child-benefit":
        return <h2>High Income Child Benefit Charge</h2>;

      case "finishing-return":
        return <h2>Finishing Your Tax Return</h2>;

      case "sa110":
        return <h2>SA110</h2>;

      case "attachments":
        return <h2>Attachments</h2>;

      default:
        return <InterestDividendStatePension />;
    }
  };

  if (!businessId || !returnId) {
    return <h2>Client ID or Return ID is missing.</h2>;
  }

  return (
    <div style={{ display: "flex", width: "100%", minHeight: "100vh" }}>
      <SA100Sidebar
        selectedMenu={selectedMenu}
        onMenuSelect={handleMenuSelect}
        showSA102={showSA102}
      />

      <div style={{ flex: 1, padding: "50px" }}>
        {renderSelectedForm()}
      </div>
    </div>
  );
};

export default SA100MainForm;