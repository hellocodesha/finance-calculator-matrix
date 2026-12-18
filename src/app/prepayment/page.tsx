import { ToolPage } from "@/components/ToolPage";
import { PrepaymentCalculator } from "@/components/PrepaymentCalculator";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("prepayment");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <PrepaymentCalculator />
    </ToolPage>
  );
}
