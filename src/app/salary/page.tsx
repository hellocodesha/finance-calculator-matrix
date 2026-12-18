import { ToolPage } from "@/components/ToolPage";
import { SalaryCalculator } from "@/components/SalaryCalculator";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("salary");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <SalaryCalculator />
    </ToolPage>
  );
}
