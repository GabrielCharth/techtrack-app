
import { Timestamp } from "firebase/firestore";

export const EquipmentStatus = {
  "in-use": "in-use",
  "in-maintenance": "in-maintenance",
  "retired": "retired",
  "in-storage": "in-storage"
} as const;
export type EquipmentStatus = (typeof EquipmentStatus)[keyof typeof EquipmentStatus];

export const EquipmentType = {
  "laptop": "laptop",
  "desktop": "desktop",
  "server": "server",
  "monitor": "monitor",
  "phone": "phone",
  "tablet": "tablet",
  "mouse": "mouse",
  "accessories": "accessories",
  "other": "other"
} as const;
export type EquipmentType = (typeof EquipmentType)[keyof typeof EquipmentType];

export type StatusLog = {
  status: EquipmentStatus;
  date: Date | Timestamp;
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
  purchaseDate: Date | Timestamp;
  status: EquipmentStatus;
  type: EquipmentType;
  statusHistory: StatusLog[];
  assignedTo?: string;
  photoUrl?: string;
  specifications: LaptopSpecs | ServerSpecs | MonitorSpecs | PhoneTabletSpecs | { [key: string]: any };
};

export type EquipmentDocument = Omit<Equipment, 'id' | 'purchaseDate' | 'statusHistory'> & {
  purchaseDate: Timestamp;
  statusHistory: (Omit<StatusLog, 'date'> & { date: Timestamp })[];
};
