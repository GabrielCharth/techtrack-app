"use client"

import * as React from "react";
import Image from "next/image";
import { MoreHorizontal, ArrowUpDown, Laptop, Server, Smartphone, Monitor, HardDrive, Circle, Search, FileImage } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import type { Equipment, EquipmentStatus, EquipmentType } from "@/lib/types";
import { UpdateStatusDialog } from "./update-status-dialog";
import { Card } from "../ui/card";

const TypeIcon = ({ type }: { type: EquipmentType }) => {
  const iconProps = { className: "h-5 w-5 text-muted-foreground" };
  switch (type) {
    case "laptop": return <Laptop {...iconProps} />;
    case "server": return <Server {...iconProps} />;
    case "phone": return <Smartphone {...iconProps} />;
    case "monitor": return <Monitor {...iconProps} />;
    case "desktop": return <HardDrive {...iconProps} />;
    default: return null;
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
    <div className="flex items-center text-sm">
      <Circle className={`mr-2 h-2.5 w-2.5 ${statusConfig[status].color}`} />
      <span className="capitalize">{statusConfig[status].label}</span>
    </div>
  );
};

const EquipmentListItem = ({ equipment, onUpdateEquipment }: { equipment: Equipment, onUpdateEquipment: (eq: Equipment) => void}) => {
    const [isUpdateOpen, setUpdateOpen] = React.useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    
    const handleUpdateClick = () => {
        setUpdateOpen(true);
    }
    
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
        <Card className="p-4 flex items-center justify-between">
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/png, image/jpeg, image/gif"
            />
            <div className="flex items-center gap-4">
                <div className="relative h-10 w-10 rounded-md overflow-hidden flex-shrink-0">
                    <Image
                    src={equipment.photoUrl || 'https://placehold.co/40x40.png'}
                    alt={equipment.name}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint={`${equipment.type} tech`}
                    />
                </div>
                <div className="flex flex-col">
                    <span className="font-semibold">{equipment.name}</span>
                    <span className="text-sm text-muted-foreground">{equipment.model}</span>
                </div>
            </div>
            <div className="flex-1 hidden md:flex items-center justify-center gap-8">
                <StatusIndicator status={equipment.status} />
                 <div className="w-40 hidden xl:block">
                    <p className="text-sm text-muted-foreground">S/N: {equipment.serialNumber}</p>
                </div>
                 <div className="w-40 hidden lg:block">
                    <p className="text-sm text-muted-foreground">
                        Comprado em: {format(equipment.purchaseDate, "P", { locale: ptBR })}
                    </p>
                </div>
            </div>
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
                <DropdownMenuItem onClick={handleUpdateClick}>
                    Atualizar Status
                </DropdownMenuItem>
                 {!equipment.photoUrl && (
                    <DropdownMenuItem onClick={handleAddPhotoClick}>
                        <FileImage className="mr-2 h-4 w-4" />
                        Adicionar Foto
                    </DropdownMenuItem>
                 )}
              </DropdownMenuContent>
            </DropdownMenu>
            {<UpdateStatusDialog 
                equipment={equipment} 
                onUpdateEquipment={(updated) => {
                    onUpdateEquipment(updated);
                }}
                open={isUpdateOpen}
                onOpenChange={setUpdateOpen}
                />}
        </Card>
    )
}

interface ListViewProps {
    equipments: Equipment[];
    globalFilter: string;
    setGlobalFilter: (value: string) => void;
    onUpdateEquipment: (equipment: Equipment) => void;
  }

export function ListView({ equipments, globalFilter, setGlobalFilter, onUpdateEquipment }: ListViewProps) {
  return (
    <div className="space-y-4">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
            placeholder="Buscar em todas as colunas..."
            value={globalFilter ?? ""}
            onChange={(event) => setGlobalFilter(event.target.value)}
            className="w-full max-w-sm pl-10"
            />
        </div>
      <div className="space-y-3">
        {equipments.map((equipment) => (
          <EquipmentListItem key={equipment.id} equipment={equipment} onUpdateEquipment={onUpdateEquipment} />
        ))}
      </div>
    </div>
  );
}
