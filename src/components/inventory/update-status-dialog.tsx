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
          <DialogTitle>Update Status for {equipment.name}</DialogTitle>
          <DialogDescription>Select the new status and add notes for the history log.</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="in-use">In Use</SelectItem>
                      <SelectItem value="in-maintenance">In Maintenance</SelectItem>
                      <SelectItem value="in-storage">In Storage</SelectItem>
                      <SelectItem value="retired">Retired</SelectItem>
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
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Assigned to new project, hardware failure, etc." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
              </DialogClose>
              <Button type="submit">Update Status</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
