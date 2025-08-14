
"use client";

import * as React from "react";
import type { Equipment } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/inventory/data-table";
import { columns } from "@/components/inventory/columns";
import { AddEquipmentDialog } from "@/components/inventory/add-equipment-dialog";
import { LayoutGrid, List, TableIcon, Download } from "lucide-react";
import { GridView } from "./grid-view";
import { ListView } from "./list-view";
import { cn } from "@/lib/utils";
import * as XLSX from "xlsx";
import {
  ColumnFiltersState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { format } from "date-fns";
import { addEquipment, updateEquipment, getEquipments } from "@/lib/firestore";
import { useToast } from "@/hooks/use-toast";
import { Timestamp } from "firebase/firestore";
import { useAuth } from "@/hooks/use-auth";

interface InventoryPageProps {
  initialEquipments: Equipment[];
}

type Layout = "table" | "grid" | "list";

const toDate = (timestamp: Date | Timestamp): Date => {
  if (timestamp instanceof Timestamp) {
    return timestamp.toDate();
  }
  return timestamp;
}

export function InventoryPage({ initialEquipments }: InventoryPageProps) {
  const [equipments, setEquipments] = React.useState<Equipment[]>(initialEquipments);
  const [globalFilter, setGlobalFilter] = React.useState("");
  const [layout, setLayout] = React.useState<Layout>("table");
  const { toast } = useToast();
  const { user, logIn } = useAuth();
  
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({
    serialNumber: false,
    model: false,
  });

  const onAddEquipment = async (newEquipment: Omit<Equipment, "id" | "statusHistory">) => {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Acesso Negado",
            description: "Você precisa estar logado para adicionar equipamentos.",
        });
        logIn();
        return;
    }
    try {
      const equipmentWithHistory = {
        ...newEquipment,
        statusHistory: [{ status: newEquipment.status, date: new Date() }],
      };
      const newId = await addEquipment(equipmentWithHistory);
      const finalEquipment: Equipment = {
        ...equipmentWithHistory,
        id: newId,
      };
      setEquipments((prev) => [finalEquipment, ...prev]);
      toast({
        title: "Sucesso!",
        description: "Equipamento adicionado ao inventário.",
      });
    } catch (error) {
      console.error("Erro ao adicionar equipamento:", error);
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível adicionar o equipamento.",
      });
    }
  };
  
  const onUpdateEquipment = async (updatedEquipment: Equipment) => {
    if (!user) {
        toast({
            variant: "destructive",
            title: "Acesso Negado",
            description: "Você precisa estar logado para atualizar equipamentos.",
        });
        logIn();
        return;
    }
    try {
      await updateEquipment(updatedEquipment.id, updatedEquipment);
      setEquipments((prevEquipments) => 
        prevEquipments.map(eq => 
            eq.id === updatedEquipment.id ? updatedEquipment : eq
        )
      );
       toast({
        title: "Sucesso!",
        description: `Status do ${updatedEquipment.name} foi atualizado.`,
      });
    } catch (error) {
      console.error("Erro ao atualizar equipamento:", error);
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível atualizar o equipamento.",
      });
    }
  }
  
  const filteredEquipments = React.useMemo(() => {
    if (!globalFilter) return equipments;
    const lowercasedFilter = globalFilter.toLowerCase();
    return equipments.filter(equipment => 
      Object.values(equipment).some(value => 
        typeof value === 'string' && value.toLowerCase().includes(lowercasedFilter)
      ) ||
      Object.values(equipment.specifications).some(value =>
        typeof value === 'string' && value.toLowerCase().includes(lowercasedFilter)
      )
    );
  }, [equipments, globalFilter]);

  const memoizedColumns = React.useMemo(() => columns({ onUpdateEquipment }), [onUpdateEquipment]);

  const table = useReactTable({
    data: equipments,
    columns: memoizedColumns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      columnVisibility,
    },
  });

  const onExport = () => {
    const dataToExport = table.getFilteredRowModel().rows.map(row => {
        const specs = row.original.specifications;
        const specString = Object.entries(specs)
            .map(([key, value]) => `${key}: ${value}`)
            .join('; ');
        
        return {
            'Nome': row.original.name,
            'Modelo': row.original.model,
            'Número de Série': row.original.serialNumber,
            'Tipo': row.original.type,
            'Status': row.original.status,
            'Data da Compra': format(toDate(row.original.purchaseDate), 'dd/MM/yyyy'),
            'Especificações': specString,
            'Designado a': row.original.assignedTo || 'N/A'
        };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Equipamentos");
    XLSX.writeFile(workbook, "relatorio_equipamentos.xlsx");
  }

  const renderContent = () => {
    switch(layout) {
      case 'table':
        return <DataTable
          columns={memoizedColumns}
          data={equipments}
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
          table={table}
        />;
      case 'grid':
        return <GridView 
          equipments={filteredEquipments} 
          globalFilter={globalFilter} 
          setGlobalFilter={setGlobalFilter} 
          onUpdateEquipment={onUpdateEquipment}
        />;
      case 'list':
        return <ListView 
          equipments={filteredEquipments} 
          globalFilter={globalFilter} 
          setGlobalFilter={setGlobalFilter}
          onUpdateEquipment={onUpdateEquipment}
        />
      default:
        return null;
    }
  }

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
          <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
            <Button variant={layout === 'table' ? 'secondary' : 'ghost'} size="icon" onClick={() => setLayout('table')} className={cn("h-8 w-8", layout === 'table' && 'bg-background shadow-sm')}>
              <TableIcon className="h-4 w-4" />
            </Button>
            <Button variant={layout === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setLayout('grid')} className={cn("h-8 w-8", layout === 'grid' && 'bg-background shadow-sm')}>
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button variant={layout === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setLayout('list')} className={cn("h-8 w-8", layout === 'list' && 'bg-background shadow-sm')}>
              <List className="h-4 w-4" />
            </Button>
          </div>
          <Button variant="outline" onClick={onExport} className="h-9">
            <Download className="mr-2 h-4 w-4" />
            Exportar
          </Button>
          <AddEquipmentDialog onAddEquipment={onAddEquipment} />
        </div>
      </div>
      
      {renderContent()}
      
    </div>
  );
}
