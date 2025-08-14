import { InventoryPage } from "@/components/inventory/inventory-page";
import { equipments } from "@/lib/data";

export default async function Home() {
  const inventoryData = equipments;
  return <InventoryPage initialEquipments={inventoryData} />;
}
