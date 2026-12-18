import { ToolPage } from "@/components/ToolPage";
import { GeshuiCalculator } from "@/components/geshui/GeshuiCalculator";
import { getCalculator, toolMetadata } from "@/lib/site";

const tool = getCalculator("geshui");
export const metadata = toolMetadata(tool);

export default function Page() {
  return (
    <ToolPage tool={tool}>
      <GeshuiCalculator />
    </ToolPage>
  );
}
