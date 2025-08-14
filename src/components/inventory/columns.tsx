"use client";

import * as React from "react";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, ArrowUpDown, Laptop, Server, Smartphone, Monitor, HardDrive, Circle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import type { Equipment, EquipmentStatus, EquipmentType } from "@/lib/types";
import { UpdateStatusDialog } from "@/components/inventory/update-status-dialog";

const TypeIcon = ({ type }: { type: EquipmentType }) => {
  const iconProps = { className: "mr-2 h-4 w-4 text-muted-foreground" };
  switch (type) {
    case "laptop":
      return <Laptop {...iconProps} />;
    case "server":
      return <Server {...iconProps} />;
    case "phone":
      return <Smartphone {...iconProps} />;
    case "monitor":
      return <Monitor {...iconProps} />;
    case "desktop":
      return <HardDrive {...iconProps} />;
    default:
      return null;
  }
};

const StatusIndicator = ({ status }: { status: EquipmentStatus }) => {
  const statusConfig = {
    "in-use": { label: "In Use", color: "text-status-success fill-status-success" },
    "in-maintenance": { label: "Maintenance", color: "text-status-warning fill-status-warning" },
    "in-storage": { label: "In Storage", color: "text-status-storage fill-status-storage" },
    retired: { label: "Retired", color: "text-status-retired fill-status-retired" },
  };

  return (
    <div className="flex items-center">
      <Circle className={`mr-2 h-2.5 w-2.5 ${statusConfig[status].color}`} />
      <span className="capitalize">{statusConfig[status].label}</span>
    </div>
  );
};

type ColumnsProps = {
  onUpdateEquipment: (equipment: Equipment) => void;
  onPrint: (equipment: Equipment) => void;
};

export const columns = ({ onUpdateEquipment, onPrint }: ColumnsProps): ColumnDef<Equipment>[] => [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "model",
    header: "Model",
  },
  {
    accessorKey: "serialNumber",
    header: "Serial Number",
  },
  {
    accessorKey: "type",
    header: "Type",
    cell: ({ row }) => {
      const type: EquipmentType = row.getValue("type");
      return (
        <div className="flex items-center capitalize">
          <TypeIcon type={type} />
          {type}
        </div>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusIndicator status={row.getValue("status")} />,
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "purchaseDate",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Purchase Date
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const date = new Date(row.getValue("purchaseDate"));
      return <div className="text-left">{date.toLocaleDateString()}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const equipment = row.original;
      const [isUpdateOpen, setUpdateOpen] = React.useState(false);

      return (
        <>
        <UpdateStatusDialog 
          equipment={equipment} 
          onUpdateEquipment={onUpdateEquipment}
          open={isUpdateOpen}
          onOpenChange={setUpdateOpen}
         />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(equipment.serialNumber)}>
              Copy Serial
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setUpdateOpen(true)}>Update Status</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => onPrint(equipment)}>Print Label</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        </>
      );
    },
  },
];
