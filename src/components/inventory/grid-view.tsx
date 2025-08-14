"use client";

import * as React from "react";
import { MoreHorizontal, Laptop, Server, Smartphone, Monitor, HardDrive, Search, FileImage } from "lucide-react";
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
}

const EquipmentCard = ({ equipment, onUpdateEquipment }: { equipment: Equipment; onUpdateEquipment: (equipment: Equipment) => void; }) => {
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
        <Card className="flex flex-col">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/gif"
          />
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
          </CardFooter>
            {<UpdateStatusDialog 
              equipment={equipment} 
              onUpdateEquipment={(updated) => {
                  onUpdateEquipment(updated);
              }}
              open={isUpdateOpen}
              onOpenChange={setUpdateOpen}
              />}
        </Card>
    );
};


export function GridView({ equipments, globalFilter, setGlobalFilter, onUpdateEquipment }: GridViewProps) {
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
            <EquipmentCard key={equipment.id} equipment={equipment} onUpdateEquipment={onUpdateEquipment} />
        ))}
      </div>
    </div>
  );
}
