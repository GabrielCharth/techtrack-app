
"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import * as z from "zod";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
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
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon, PlusCircle, Upload } from "lucide-react";
import type { Equipment, EquipmentType } from "@/lib/types";
import { Separator } from "../ui/separator";

const baseSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  model: z.string().min(2, "O modelo deve ter pelo menos 2 caracteres."),
  serialNumber: z.string().min(5, "O número de série deve ter pelo menos 5 caracteres."),
  purchaseDate: z.date(),
  type: z.enum(["laptop", "desktop", "server", "monitor", "phone", "tablet", "mouse", "accessories", "other"]),
  status: z.enum(["in-use", "in-maintenance", "retired", "in-storage"]),
  assignedTo: z.string().optional(),
  photoUrl: z.string().optional(),
});

const specsSchema = z.object({
  processor: z.string().optional(),
  ram: z.string().optional(),
  storage: z.string().optional(),
  screenSize: z.string().optional(),
  raidConfig: z.string().optional(),
  resolution: z.string().optional(),
  refreshRate: z.string().optional(),
  imei: z.string().optional(),
  otherSpecs: z.string().optional(),
});

const equipmentSchema = baseSchema.and(z.object({ specifications: specsSchema }));

type EquipmentFormValues = z.infer<typeof equipmentSchema>;

interface AddEquipmentDialogProps {
  onAddEquipment: (equipment: Omit<Equipment, "id" | "statusHistory">) => void;
}

const SpecificationFields: React.FC<{ type: EquipmentType, control: any }> = ({ type, control }) => {
  switch (type) {
    case 'laptop':
    case 'desktop':
      return (
        <div className="grid grid-cols-2 gap-4">
          <FormField control={control} name="specifications.processor" render={({ field }) => (
            <FormItem><FormLabel>Processador</FormLabel><FormControl><Input placeholder="ex: Intel Core i7" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={control} name="specifications.ram" render={({ field }) => (
            <FormItem><FormLabel>Memória RAM</FormLabel><FormControl><Input placeholder="ex: 16GB" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField control={control} name="specifications.storage" render={({ field }) => (
            <FormItem><FormLabel>Armazenamento</FormLabel><FormControl><Input placeholder="ex: 512GB SSD" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          {type === 'laptop' && <FormField control={control} name="specifications.screenSize" render={({ field }) => (
            <FormItem><FormLabel>Tam. da Tela</FormLabel><FormControl><Input placeholder="ex: 15 polegadas" {...field} /></FormControl><FormMessage /></FormItem>
          )} />}
        </div>
      );
    case 'server':
        return (
            <div className="grid grid-cols-2 gap-4">
                <FormField control={control} name="specifications.processor" render={({ field }) => (
                    <FormItem><FormLabel>Processador</FormLabel><FormControl><Input placeholder="ex: Intel Xeon" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={control} name="specifications.ram" render={({ field }) => (
                    <FormItem><FormLabel>Memória RAM</FormLabel><FormControl><Input placeholder="ex: 64GB ECC" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={control} name="specifications.storage" render={({ field }) => (
                    <FormItem><FormLabel>Armazenamento</FormLabel><FormControl><Input placeholder="ex: 4TB RAID 10" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={control} name="specifications.raidConfig" render={({ field }) => (
                    <FormItem><FormLabel>Config. RAID</FormLabel><FormControl><Input placeholder="ex: RAID 10" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </div>
        );
    case 'monitor':
        return (
            <div className="grid grid-cols-3 gap-4">
                <FormField control={control} name="specifications.screenSize" render={({ field }) => (
                    <FormItem><FormLabel>Tam. da Tela</FormLabel><FormControl><Input placeholder="ex: 27 polegadas" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={control} name="specifications.resolution" render={({ field }) => (
                    <FormItem><FormLabel>Resolução</FormLabel><FormControl><Input placeholder="ex: 2560x1440" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={control} name="specifications.refreshRate" render={({ field }) => (
                    <FormItem><FormLabel>Taxa de At.</FormLabel><FormControl><Input placeholder="ex: 144Hz" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
            </div>
        );
    case 'phone':
    case 'tablet':
        return (
            <div className="grid grid-cols-2 gap-4">
                 <FormField control={control} name="specifications.storage" render={({ field }) => (
                    <FormItem><FormLabel>Armazenamento</FormLabel><FormControl><Input placeholder="ex: 256GB" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={control} name="specifications.screenSize" render={({ field }) => (
                    <FormItem><FormLabel>Tam. da Tela</FormLabel><FormControl><Input placeholder="ex: 6.7 polegadas" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                {type === 'phone' && <FormField control={control} name="specifications.imei" render={({ field }) => (
                    <FormItem><FormLabel>IMEI</FormLabel><FormControl><Input placeholder="Número do IMEI" {...field} /></FormControl><FormMessage /></FormItem>
                )} />}
            </div>
        );
    default:
      return null;
  }
};


export function AddEquipmentDialog({ onAddEquipment }: AddEquipmentDialogProps) {
  const [open, setOpen] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = React.useState<string | null>(null);

  const form = useForm<EquipmentFormValues>({
    resolver: zodResolver(equipmentSchema),
    defaultValues: {
      name: "",
      model: "",
      serialNumber: "",
      purchaseDate: new Date(),
      type: "laptop",
      status: "in-storage",
      assignedTo: "",
      photoUrl: "",
      specifications: {},
    },
  });

  const selectedType = useWatch({ control: form.control, name: 'type' });

  React.useEffect(() => {
    form.reset({
        ...form.getValues(),
        specifications: {}
    });
  }, [selectedType, form.reset]);


  function onSubmit(data: EquipmentFormValues) {
    onAddEquipment(data);
    form.reset();
    setFileName(null);
    setOpen(false);
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue("photoUrl", reader.result as string);
        setFileName(file.name);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      setOpen(isOpen);
      if (!isOpen) {
        form.reset();
        setFileName(null);
      }
    }}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Adicionar Equipamento
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Registrar Novo Equipamento</DialogTitle>
          <DialogDescription>
            Preencha os detalhes do novo ativo de hardware. Clique em salvar quando terminar.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 max-h-[80vh] overflow-y-auto pr-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nome do Dispositivo</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: Laptop Dev 02" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="model"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Modelo</FormLabel>
                      <FormControl>
                        <Input placeholder="ex: MacBook Pro 16" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
                <FormField
                    control={form.control}
                    name="photoUrl"
                    render={() => (
                    <FormItem>
                        <FormLabel>Foto do Equipamento</FormLabel>
                        <FormControl>
                        <div className="flex items-center gap-2">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full justify-start text-left font-normal"
                            >
                                <Upload className="mr-2 h-4 w-4" />
                                {fileName || "Escolher arquivo"}
                            </Button>
                            <Input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/png, image/jpeg, image/gif"
                            />
                        </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              <FormField
                control={form.control}
                name="serialNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Número de Série</FormLabel>
                    <FormControl>
                      <Input placeholder="ABC123456XYZ" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tipo</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione um tipo" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="laptop">Laptop</SelectItem>
                          <SelectItem value="desktop">Desktop</SelectItem>
                          <SelectItem value="server">Servidor</SelectItem>
                          <SelectItem value="monitor">Monitor</SelectItem>
                          <SelectItem value="phone">Celular</SelectItem>
                          <SelectItem value="tablet">Tablet</SelectItem>
                          <SelectItem value="mouse">Mouse</SelectItem>
                          <SelectItem value="accessories">Acessórios</SelectItem>
                          <SelectItem value="other">Outro</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="purchaseDate"
                  render={({ field }) => (
                    <FormItem className="flex flex-col pt-2">
                       <FormLabel className="mb-1.5">Data da Compra</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full pl-3 text-left font-normal",
                                !field.value && "text-muted-foreground"
                              )}
                            >
                              {field.value ? (
                                format(field.value, "PPP", { locale: ptBR })
                              ) : (
                                <span>Escolha uma data</span>
                              )}
                              <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                            </Button>
                          </FormControl>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            locale={ptBR}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01")
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            
            <Separator />
            
            <div className="space-y-4">
               <h4 className="text-sm font-medium">Especificações Técnicas</h4>
               <SpecificationFields type={selectedType} control={form.control} />
            </div>

             <DialogFooter className="pt-4 sticky bottom-0 bg-background pb-4">
              <DialogClose asChild>
                <Button type="button" variant="ghost">Cancelar</Button>
              </DialogClose>
              <Button type="submit">Salvar Equipamento</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
