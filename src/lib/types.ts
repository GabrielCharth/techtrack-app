export type EquipmentStatus = "in-use" | "in-maintenance" | "retired" | "in-storage";

export type EquipmentType = "laptop" | "desktop" | "server" | "monitor" | "phone" | "tablet" | "other";

export type StatusLog = {
  status: EquipmentStatus;
  date: Date;
  notes?: string;
};

export type Equipment = {
  id: string;
  name: string;
  model: string;
  serialNumber: string;
  purchaseDate: Date;
  status: EquipmentStatus;
  type: EquipmentType;
  statusHistory: StatusLog[];
  assignedTo?: string;
  processor?: string;
  ram?: string;
  storage?: string;
};
