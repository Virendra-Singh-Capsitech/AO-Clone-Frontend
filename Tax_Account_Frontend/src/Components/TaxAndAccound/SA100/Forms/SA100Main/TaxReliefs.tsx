import SAListInputGroup from "./SAListInputGroup";

const taxReliefItems: SA100GroupItems[] = [
  {
    header: "Pension Schemes",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "Pension schemes - eligible for tax relief",
        box: "1",
        fieldName: "box1",
      },
      {
        description: "Total of any 'one-off' payments in box 1",
        box: "1.1",
        fieldName: "box1_1",
      },
      {
        description: "Pension or Annual Annuity Retirement benefit - where relief is not available",
        box: "2",
        fieldName: "box2",
      },
      {
        description: "Pension contribution to employer scheme (not deducted from gross salary on payslip)",
        box: "3",
        fieldName: "box3",
      },
      {
        description: "Overseas pension scheme contribution",
        box: "4",
        fieldName: "box4",
      },
    ],
  },
  {
    header: "Gift Aid and Donations to Charities",
    box: "Box",
    amount: "Amount",
    desc: "Description",
    items: [
      {
        description: "Gift Aid payment made during the year",
        box: "5",
        fieldName: "box5",
      },
      {
        description: "One-off payments included above",
        box: "6",
        fieldName: "box6",
      },
      {
        description: "Gift Aid payments made during the previous tax year",
        box: "7",
        fieldName: "box7",
      },
    ],
  },
  // {
  //   header: "Blind Person's Allowances",
  //   box: "Box",
  //   amount: "Amount",
  //   desc: "Description",
  //   items: [
  //     {
  //       description: "Registered as a blind person with Council or Local Authority",
  //       box: "13",
  //       fieldName: "box13",
  //     },
  //   ],
  // },
];

const TaxReliefs = () => {
  return (
    <SAListInputGroup
      header="Tax Reliefs"
      items={taxReliefItems}
      formName="taxReliefs"
    />
  );
};

export default TaxReliefs;
