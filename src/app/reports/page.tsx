import { ReportsPage } from "@/components/reports/reports-page";
import { equipments } from "@/lib/data";

export default async function Reports() {
  return <ReportsPage equipments={equipments} />;
}