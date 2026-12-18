import { ToolPage } from "@/components/ToolPage";
import { FuliCalculator } from "@/components/fuli/FuliCalculator";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("fuli");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <FuliCalculator />
    </ToolPage>
  );
}
