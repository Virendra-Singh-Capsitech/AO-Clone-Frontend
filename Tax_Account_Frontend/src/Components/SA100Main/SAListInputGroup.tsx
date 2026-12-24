import { memo } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Card,
  Text,
  makeStyles,
} from "@fluentui/react-components";

import SA100ListInput from "./SA100ListInput";

const useStyles = makeStyles({
  page: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  card: {
    padding: "40px",
  },
  header: {
    fontWeight: "600",
    marginBottom: "12px",
  },
  headerRow: {
    display: "grid",
    gridTemplateColumns: "1fr 100px 200px",
    gap: "16px",
    fontWeight: "600",
    marginBottom: "16px",
  },
});

const SAListInputGroup = ({
  header,
  items,
  formName,
}: SAListInputGroupProps) => {
  const styles = useStyles();

  return (
    <div className={styles.page}>
      <Text className={styles.header}>{header}</Text>

      <Card className={styles.card}>
        <Accordion multiple collapsible>
          {items.map((item) => (
            <AccordionItem key={item.header} value={item.header}>
              <AccordionHeader>{item.header}</AccordionHeader>

              <AccordionPanel>
                <div className={styles.headerRow}>
                  <Text>{item.desc}</Text>
                  <Text>{item.box}</Text>
                  <Text>{item.amount}</Text>
                </div>

                <SA100ListInput
                  formName={formName}
                  items={item.items}
                />
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </Card>
    </div>
  );
};

export default memo(SAListInputGroup);
