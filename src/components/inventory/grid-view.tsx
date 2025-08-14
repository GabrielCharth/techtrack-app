"use client";

import * as React from "react";
import { MoreHorizontal, Laptop, Server, Smartphone, Monitor, HardDrive, Search } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { Equipment, EquipmentStatus, EquipmentType } from "@/lib/types";
import { UpdateStatusDialog } from "./update-status-dialog";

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

const StatusBadge = ({ status }: { status: EquipmentStatus }) => {
    const statusConfig = {
      "in-use": { label: "Em Uso", variant: "default", className: "bg-status-success text-white" },
      "in-maintenance": { label: "Manutenção", variant: "destructive", className: "bg-status-warning text-black" },
      "in-storage": { label: "Em Estoque", variant: "secondary", className: "bg-status-storage text-white" },
      retired: { label: "Aposentado", variant: "outline", className: "border-status-retired text-status-retired" },
    } as const;
  
    return <Badge variant={statusConfig[status].variant} className={statusConfig[status].className}>{statusConfig[status].label}</Badge>;
};

interface GridViewProps {
  equipments: Equipment[];
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
  onUpdateEquipment: (equipment: Equipment) => void;
  onPrint: (equipment: Equipment) => void;
}

export function GridView({ equipments, globalFilter, setGlobalFilter, onUpdateEquipment, onPrint }: GridViewProps) {
    const [isUpdateOpen, setUpdateOpen] = React.useState(false);
    const [selectedEquipment, setSelectedEquipment] = React.useState<Equipment | null>(null);

    const handleUpdateClick = (equipment: Equipment) => {
        setSelectedEquipment(equipment);
        setUpdateOpen(true);
    }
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {equipments.map((equipment) => (
          <Card key={equipment.id} className="flex flex-col">
            <CardHeader className="p-4">
              <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-lg">{equipment.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{equipment.model}</p>
                  </div>
                  <TypeIcon type={equipment.type} />
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-grow">
              <div className="relative aspect-video mb-4">
                <Image
                  src={equipment.photoUrl || 'https://placehold.co/600x400.png'}
                  alt={equipment.name}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-md"
                  data-ai-hint={`${equipment.type} tech`}
                />
              </div>
              <div className="flex justify-between items-center">
                <StatusBadge status={equipment.status} />
                <p className="text-xs text-muted-foreground">S/N: {equipment.serialNumber}</p>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-full justify-start p-2">
                      <MoreHorizontal className="h-4 w-4 mr-2" /> Ações
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48">
                    <DropdownMenuLabel>Ações</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigator.clipboard.writeText(equipment.serialNumber)}>
                      Copiar Serial
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUpdateClick(equipment)}>
                        Atualizar Status
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onPrint(equipment)}>Imprimir Etiqueta</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
            </CardFooter>
          </Card>
        ))}
      </div>
      {selectedEquipment && <UpdateStatusDialog 
        equipment={selectedEquipment} 
        onUpdateEquipment={(updated) => {
            onUpdateEquipment(updated);
            setSelectedEquipment(null);
        }}
        open={isUpdateOpen}
        onOpenChange={setUpdateOpen}
        />}
    </div>
  );
}
