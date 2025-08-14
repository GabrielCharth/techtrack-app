import { ReportsPage } from "@/components/reports/reports-page";
import { getEquipments } from "@/lib/firestore";

export default async function Reports() {
  const equipments = await getEquipments();
  return <ReportsPage equipments={equipments} />;
}
