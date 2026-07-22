import { ReportView } from "@/components/ReportView";
import { parseIntakeFromSearchParams } from "@/lib/data/intake";

export default async function ReportPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolved = await searchParams;
  const intake = parseIntakeFromSearchParams(resolved);
  return <ReportView intake={intake} />;
}
