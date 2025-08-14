
"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis, Pie, PieChart, Cell, Legend, Tooltip as RechartsTooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Equipment } from "@/lib/types"
import { listenToEquipments } from "@/lib/firestore"

interface ReportsPageProps {
  equipments: Equipment[]
}

const COLORS = [
    "hsl(var(--chart-1))",
    "hsl(var(--chart-2))",
    "hsl(var(--chart-3))",
    "hsl(var(--chart-4))",
    "hsl(var(--chart-5))",
];

const typeLabels: Record<string, string> = {
    laptop: "Laptop",
    desktop: "Desktop",
    server: "Servidor",
    monitor: "Monitor",
    phone: "Celular",
    tablet: "Tablet",
    mouse: "Mouse",
    accessories: "Acessórios",
    other: "Outro",
};

const statusLabels: Record<string, string> = {
    "in-use": "Em Uso",
    "in-maintenance": "Manutenção",
    "in-storage": "Em Estoque",
    retired: "Aposentado",
};

export function ReportsPage({ equipments: initialEquipments }: ReportsPageProps) {
  const [equipments, setEquipments] = React.useState(initialEquipments);

  React.useEffect(() => {
    const unsubscribe = listenToEquipments(setEquipments);
    return () => unsubscribe();
  }, []);

  const byType = React.useMemo(() => {
    const counts = equipments.reduce((acc, eq) => {
      acc[eq.type] = (acc[eq.type] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return Object.entries(counts).map(([type, count]) => ({
      name: typeLabels[type] || type,
      value: count,
    }))
  }, [equipments])

  const byStatus = React.useMemo(() => {
    return Object.keys(statusLabels).map(status => ({
        status: statusLabels[status],
        count: equipments.filter(eq => eq.status === status).length,
    }));
  }, [equipments]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground">
            Visualize os dados do seu inventário de hardware.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Equipamentos por Tipo</CardTitle>
            <CardDescription>Distribuição dos diferentes tipos de ativos.</CardDescription>
          </CardHeader>
          <CardContent>
            {equipments.length > 0 ? (
                <ChartContainer config={{}} className="min-h-[300px]">
                <PieChart>
                    <RechartsTooltip 
                        contentStyle={{
                            background: "hsl(var(--background))",
                            borderColor: "hsl(var(--border))",
                        }}
                    />
                    <Pie data={byType} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} label>
                    {byType.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    </Pie>
                    <Legend />
                </PieChart>
                </ChartContainer>
            ) : (
                <div className="flex items-center justify-center min-h-[300px]">
                    <p className="text-muted-foreground">Não há dados para exibir.</p>
                </div>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Equipamentos por Status</CardTitle>
            <CardDescription>Contagem de ativos em cada status operacional.</CardDescription>
          </CardHeader>
          <CardContent>
             {equipments.length > 0 ? (
                <ChartContainer config={{
                    count: {
                        label: "Quantidade",
                    }
                }}>
                <BarChart data={byStatus} margin={{ top: 20, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis dataKey="status" tickLine={false} axisLine={false} tickMargin={8} />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Bar dataKey="count" fill="hsl(var(--primary))" radius={8} />
                </BarChart>
                </ChartContainer>
             ) : (
                <div className="flex items-center justify-center min-h-[300px]">
                    <p className="text-muted-foreground">Não há dados para exibir.</p>
                </div>
             )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
