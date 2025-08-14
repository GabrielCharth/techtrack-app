import { InventoryPage } from "@/components/inventory/inventory-page";
import { getEquipments } from "@/lib/firestore";

export default async function Home() {
  // We fetch initial data on the server to avoid a flash of empty content.
  // The client will then take over with real-time updates.
  const inventoryData = await getEquipments();
  return <InventoryPage initialEquipments={inventoryData} />;
}
