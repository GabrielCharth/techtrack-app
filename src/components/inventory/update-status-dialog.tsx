"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Equipment } from "@/lib/types";

const updateStatusSchema = z.object({
  status: z.enum(["in-use", "in-maintenance", "retired", "in-storage"]),
  notes: z.string().optional(),
});

type UpdateStatusFormValues = z.infer<typeof updateStatusSchema>;

interface UpdateStatusDialogProps {
  equipment: Equipment;
  onUpdateEquipment: (equipment: Equipment) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpdateStatusDialog({ equipment, onUpdateEquipment, open, onOpenChange }: UpdateStatusDialogProps) {
  const form = useForm<UpdateStatusFormValues>({
    resolver: zodResolver(updateStatusSchema),
    defaultValues: {
      status: equipment.status,
      notes: "",
    },
  });

  React.useEffect(() => {
    if (open) {
      form.reset({
        status: equipment.status,
        notes: "",
      });
    }
  }, [open, equipment, form]);

  function onSubmit(data: UpdateStatusFormValues) {
    const updatedEquipment: Equipment = {
      ...equipment,
      status: data.status,
      statusHistory: [
        ...equipment.statusHistory,
        {
          status: data.status,
          date: new Date(),
          notes: data.notes,
        },
      ],
    };
    onUpdateEquipment(updatedEquipment);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Atualizar Status para {equipment.name}</DialogTitle>
          <DialogDescription>Selecione o novo status e adicione notas para o histórico.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Novo Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione um status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="in-use">Em Uso</SelectItem>
                      <SelectItem value="in-maintenance">Em Manutenção</SelectItem>
                      <SelectItem value="in-storage">Em Estoque</SelectItem>
                      <SelectItem value="retired">Aposentado</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notas (Opcional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="ex: Atribuído a novo projeto, falha de hardware, etc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="ghost">Cancelar</Button>
              </DialogClose>
              <Button type="submit">Atualizar Status</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
