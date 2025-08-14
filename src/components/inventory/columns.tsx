"use client";

import * as React from "react";
import Image from "next/image";
import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, ArrowUpDown, Laptop, Server, Smartphone, Monitor, HardDrive, Circle, Cpu, MemoryStick, Database, ScreenShare, RefreshCw, Hash, FileImage } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Equipment, EquipmentStatus, EquipmentType } from "@/lib/types";
import { UpdateStatusDialog } from "@/components/inventory/update-status-dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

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
    "in-use": { label: "Em Uso", color: "text-status-success fill-status-success" },
    "in-maintenance": { label: "Manutenção", color: "text-status-warning fill-status-warning" },
    "in-storage": { label: "Em Estoque", color: "text-status-storage fill-status-storage" },
    retired: { label: "Aposentado", color: "text-status-retired fill-status-retired" },
  };

  return (
    <div className="flex items-center">
      <Circle className={`mr-2 h-2.5 w-2.5 ${statusConfig[status].color}`} />
      <span className="capitalize">{statusConfig[status].label}</span>
    </div>
  );
};

const specIcons = {
    processor: { icon: Cpu, label: 'CPU' },
    ram: { icon: MemoryStick, label: 'RAM' },
    storage: { icon: Database, label: 'Armazenamento' },
    screenSize: { icon: ScreenShare, label: 'Tela' },
    raidConfig: { icon: HardDrive, label: 'RAID' },
    resolution: { icon: Monitor, label: 'Resolução' },
    refreshRate: { icon: RefreshCw, label: 'Taxa de At.' },
    imei: { icon: Hash, label: 'IMEI' },
} as const;

type ColumnsProps = {
  onUpdateEquipment: (equipment: Equipment) => void;
};

export const columns = ({ onUpdateEquipment }: ColumnsProps): ColumnDef<Equipment>[] => [
  {
    accessorKey: "name",
    header: "Nome",
    cell: ({ row }) => {
      const equipment = row.original;
      return (
        <div className="flex items-center gap-3">
           <div className="relative h-10 w-10 rounded-md overflow-hidden flex-shrink-0">
             <Image
               src={equipment.photoUrl || 'https://placehold.co/40x40.png'}
               alt={equipment.name}
               layout="fill"
               objectFit="cover"
               data-ai-hint={`${equipment.type} tech`}
             />
           </div>
           <span className="font-medium">{equipment.name}</span>
        </div>
      )
    }
  },
  {
    accessorKey: "model",
    header: "Modelo",
  },
  {
    accessorKey: "serialNumber",
    header: "Número de Série",
  },
  {
    accessorKey: "type",
    header: "Tipo",
    cell: ({ row }) => {
      const type: EquipmentType = row.getValue("type");
      const typeLabels: Record<EquipmentType, string> = {
        laptop: "Laptop",
        desktop: "Desktop",
        server: "Servidor",
        monitor: "Monitor",
        phone: "Celular",
        tablet: "Tablet",
        other: "Outro",
      };
      return (
        <div className="flex items-center capitalize">
          <TypeIcon type={type} />
          {typeLabels[type]}
        </div>
      );
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id));
    },
  },
  {
    accessorKey: "specifications",
    header: "Especificações",
    cell: ({ row }) => {
        const specs = row.original.specifications;
        const availableSpecs = Object.entries(specs)
            .map(([key, value]) => {
                const specConfig = specIcons[key as keyof typeof specIcons];
                if (specConfig && value) {
                    return { ...specConfig, value };
                }
                return null;
            })
            .filter(Boolean);

        if (availableSpecs.length === 0) {
            return <span className="text-muted-foreground">N/A</span>
        }

        return (
            <TooltipProvider>
                <div className="flex items-center space-x-2">
                    {availableSpecs.map((spec, index) => (
                        spec && (
                            <Tooltip key={index}>
                                <TooltipTrigger asChild>
                                    <spec.icon className="h-4 w-4 text-muted-foreground" />
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{spec.label}: {spec.value}</p>
                                </TooltipContent>
                            </Tooltip>
                        )
                    ))}
                </div>
            </TooltipProvider>
        )
    }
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
          Data da Compra
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
      const date = new Date(row.getValue("purchaseDate"));
      return <div className="text-left">{format(date, "P", { locale: ptBR })}</div>;
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const equipment = row.original;
      const [isUpdateOpen, setUpdateOpen] = React.useState(false);
      const fileInputRef = React.useRef<HTMLInputElement>(null);

      const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            const updatedEquipment = {
              ...equipment,
              photoUrl: reader.result as string,
            };
            onUpdateEquipment(updatedEquipment);
          };
          reader.readAsDataURL(file);
        }
      };
      
      const handleAddPhotoClick = () => {
        fileInputRef.current?.click();
      };

      return (
        <>
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/gif"
        />
        <UpdateStatusDialog 
          equipment={equipment} 
          onUpdateEquipment={onUpdateEquipment}
          open={isUpdateOpen}
          onOpenChange={setUpdateOpen}
         />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Abrir menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Ações</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => navigator.clipboard.writeText(equipment.serialNumber)}>
              Copiar Serial
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setUpdateOpen(true)}>Atualizar Status</DropdownMenuItem>
             {!equipment.photoUrl && (
              <DropdownMenuItem onClick={handleAddPhotoClick}>
                <FileImage className="mr-2 h-4 w-4" />
                Adicionar Foto
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        </>
      );
    },
  },
];
