import { InventoryPage } from "@/components/inventory/inventory-page";
import { getEquipments } from "@/lib/firestore";

export default async function Home() {
  const inventoryData = await getEquipments();
  return <InventoryPage initialEquipments={inventoryData} />;
}
