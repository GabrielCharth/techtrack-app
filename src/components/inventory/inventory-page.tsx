"use client";

import * as React from "react";
import type { Equipment } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/inventory/data-table";
import { columns } from "@/components/inventory/columns";
import { AddEquipmentDialog } from "@/components/inventory/add-equipment-dialog";
import { PrintLabel } from "@/components/inventory/print-label";

interface InventoryPageProps {
  initialEquipments: Equipment[];
}

export function InventoryPage({ initialEquipments }: InventoryPageProps) {
  const [equipments, setEquipments] = React.useState<Equipment[]>(initialEquipments);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [itemToPrint, setItemToPrint] = React.useState<Equipment | null>(null);

  const onAddEquipment = (newEquipment: Omit<Equipment, "id" | "statusHistory">) => {
    const equipmentWithId: Equipment = {
      ...newEquipment,
      id: Math.random().toString(36).substring(2, 10),
      statusHistory: [{ status: newEquipment.status, date: new Date() }],
    };
    setEquipments((prev) => [equipmentWithId, ...prev]);
  };
  
  const onUpdateEquipment = (updatedEquipment: Equipment) => {
    setEquipments(equipments.map(eq => eq.id === updatedEquipment.id ? updatedEquipment : eq));
  }
  
  const handlePrint = (equipment: Equipment) => {
    setItemToPrint(equipment);
  }

  React.useEffect(() => {
    if (itemToPrint) {
      setTimeout(() => {
        window.print();
        setItemToPrint(null);
      }, 100);
    }
  }, [itemToPrint]);

  const memoizedColumns = React.useMemo(() => columns({ onUpdateEquipment, onPrint: handlePrint }), [onUpdateEquipment, equipments]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Inventário</h1>
          <p className="text-muted-foreground">
            Rastreie e gerencie todos os ativos de hardware de TI.
          </p>
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <AddEquipmentDialog onAddEquipment={onAddEquipment} />
        </div>
      </div>
      
      <DataTable
        columns={memoizedColumns}
        data={equipments}
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
      />
      {itemToPrint && <PrintLabel equipment={itemToPrint} />}
    </div>
  );
}
