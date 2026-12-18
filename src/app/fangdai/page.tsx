import { ToolPage } from "@/components/ToolPage";
import { FangdaiCalculator } from "@/components/fangdai/FangdaiCalculator";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("fangdai");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <FangdaiCalculator />
    </ToolPage>
  );
}
