import { Spinner } from "@fluentui/react-components";
import { useSA100ReturnContext } from "../../../Context/SA100ReturnContext";
import SAListInputGroup from "./SAListInputGroup";
import { useEffect } from "react";

const interestDividendItems: SA100GroupItems[] = [
  {
    header: "Interest Income",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "UK Bank Interest (Already Taxed)",
        box: "1",
        fieldName: "box1",
      },
      {
        description: "UK Bank Interest (Untaxed)",
        box: "2",
        fieldName: "box_1",
      },
      {
        description: "Foreign Interest",
        box: "3",
        fieldName: "box3",
      },
    ],
  },
  {
    header: "Dividends Income",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "Dividends",
        box: "4",
        fieldName: "box4",
      },
    ],
  },
  {
    header: "State Pensions and Benefits",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "State Pension",
        box: "5",
        fieldName: "box4_1",
      },
    ],
  },
];

const InterestDividendStatePension = () => {
  const {isLoading} = useSA100ReturnContext();
  useEffect(()=>{
    console.log("isLoading",isLoading)
  },[isLoading])
  return (
    <>
    {isLoading && <Spinner style={{width:"100%" , height :"100%", zIndex : 1000}} size="large" label="Loading..."/> }
    <SAListInputGroup
      header="Interest, Dividends and State Pension"
      items={interestDividendItems}
      formName="income"
    />
    </>
  );
};

export default InterestDividendStatePension;