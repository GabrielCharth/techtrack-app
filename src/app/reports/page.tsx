import { ReportsPage } from "@/components/reports/reports-page";
import { getEquipments } from "@/lib/firestore";

export default async function Reports() {
  // We fetch initial data on the server to avoid a flash of empty content.
  // The client will then take over with real-time updates.
  const equipments = await getEquipments();
  return <ReportsPage equipments={equipments} />;
}
