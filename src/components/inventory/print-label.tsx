"use client";

import type { Equipment } from "@/lib/types";
import { Logo } from "@/components/icons/logo";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface PrintLabelProps {
  equipment: Equipment;
}

export function PrintLabel({ equipment }: PrintLabelProps) {
  return (
    <div className="printable-area hidden print:block bg-white text-black p-4">
      <Card className="w-[3in] h-[2in] border-dashed border-2 border-black rounded-lg p-2 mx-auto my-auto flex flex-col justify-between">
        <CardHeader className="p-2 flex-row justify-between items-start">
          <div>
            <CardTitle className="text-lg font-bold font-headline">
              {equipment.name}
            </CardTitle>
            <p className="text-xs text-neutral-600">{equipment.model}</p>
          </div>
          <Logo className="h-8 w-8 text-neutral-800" />
        </CardHeader>
        <CardContent className="p-2 flex justify-between items-end gap-2">
          <div className="space-y-1">
            <p className="text-xs font-mono">
              <span className="font-semibold">S/N:</span> {equipment.serialNumber}
            </p>
            <p className="text-xs font-mono">
              <span className="font-semibold">ID:</span> {equipment.id}
            </p>
            <p className="text-xs font-mono">
              <span className="font-semibold">D/C:</span> {format(equipment.purchaseDate, "P", { locale: ptBR })}
            </p>
          </div>
          <div className="w-16 h-16 bg-neutral-800 flex items-center justify-center">
            {/* QR Code Placeholder */}
            <div className="w-14 h-14 bg-white"></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
