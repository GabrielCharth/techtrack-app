export type EquipmentStatus = "in-use" | "in-maintenance" | "retired" | "in-storage";

export type EquipmentType = "laptop" | "desktop" | "server" | "monitor" | "phone" | "tablet" | "other";

export type StatusLog = {
  status: EquipmentStatus;
  date: Date;
  notes?: string;
};

export type LaptopSpecs = {
    processor?: string;
    ram?: string;
    storage?: string;
    screenSize?: string;
}

export type ServerSpecs = {
    processor?: string;
    ram?: string;
    storage?: string;
    raidConfig?: string;
}

export type MonitorSpecs = {
    screenSize?: string;
    resolution?: string;
    refreshRate?: string;
}

export type PhoneTabletSpecs = {
    storage?: string;
    screenSize?: string;
    imei?: string;
}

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
  photoUrl?: string;
  specifications: LaptopSpecs | ServerSpecs | MonitorSpecs | PhoneTabletSpecs | { [key: string]: any };
};
