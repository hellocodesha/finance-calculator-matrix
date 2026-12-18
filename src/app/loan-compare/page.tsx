import { ToolPage } from "@/components/ToolPage";
import { LoanComparison } from "@/components/LoanComparison";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("loan-compare");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <LoanComparison />
    </ToolPage>
  );
}
