import type { Equipment } from './types';

export const equipments: Equipment[] = [
  {
    id: 'b8a9c2d5',
    name: 'Laptop Dev 01',
    model: 'MacBook Pro 16"',
    serialNumber: 'C02G8R2QJ1G5',
    purchaseDate: new Date('2023-01-15T00:00:00.000Z'),
    status: 'in-use',
    type: 'laptop',
    assignedTo: 'Alice Johnson',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        processor: 'Apple M2 Pro',
        ram: '16GB',
        storage: '512GB SSD',
        screenSize: '16 polegadas'
    },
    statusHistory: [
      { status: 'in-storage', date: new Date('2023-01-15T00:00:00.000Z'), notes: 'Em estoque' },
      { status: 'in-use', date: new Date('2023-01-20T00:00:00.000Z'), notes: 'Atribuído para Alice' },
    ],
  },
  {
    id: 'f3b4e1a9',
    name: 'PC-Marketing',
    model: 'Dell XPS Tower',
    serialNumber: 'F8K2N3P',
    purchaseDate: new Date('2022-11-20T00:00:00.000Z'),
    status: 'in-use',
    type: 'desktop',
    assignedTo: 'Bob Williams',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        processor: 'Intel Core i7-12700',
        ram: '32GB',
        storage: '1TB NVMe SSD',
    },
    statusHistory: [{ status: 'in-use', date: new Date('2022-11-22T00:00:00.000Z') }],
  },
  {
    id: 'a1b2c3d4',
    name: 'Servidor Web Primário',
    model: 'HPE ProLiant DL380',
    serialNumber: 'USE1234567',
    purchaseDate: new Date('2021-05-10T00:00:00.000Z'),
    status: 'in-maintenance',
    type: 'server',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        processor: 'Intel Xeon Gold 6248R',
        ram: '128GB',
        storage: '4TB RAID 10',
        raidConfig: 'RAID 10'
    },
    statusHistory: [
      { status: 'in-use', date: new Date('2021-05-12T00:00:00.000Z') },
      { status: 'in-maintenance', date: new Date('2024-03-01T00:00:00.000Z'), notes: 'Upgrade de RAM' },
    ],
  },
  {
    id: 'd5e6f7g8',
    name: 'Tela Sala de Conferência',
    model: 'LG UltraWide 49"',
    serialNumber: 'LG49WL95C-W-1',
    purchaseDate: new Date('2023-03-22T00:00:00.000Z'),
    status: 'in-use',
    type: 'monitor',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        screenSize: '49 polegadas',
        resolution: '5120 x 1440',
        refreshRate: '60Hz'
    },
    statusHistory: [{ status: 'in-use', date: new Date('2023-03-22T00:00:00.000Z') }],
  },
  {
    id: 'h9i0j1k2',
    name: 'Celular Vendas 05',
    model: 'iPhone 15 Pro',
    serialNumber: 'A1B2C3D4E5F6',
    purchaseDate: new Date('2023-10-01T00:00:00.000Z'),
    status: 'retired',
    type: 'phone',
    assignedTo: 'Charlie Brown',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        storage: '256GB',
        screenSize: '6.1 polegadas',
        imei: '123456789012345'
    },
    statusHistory: [
        { status: 'in-use', date: new Date('2023-10-01T00:00:00.000Z') },
        { status: 'retired', date: new Date('2024-04-10T00:00:00.000Z'), notes: 'Tela danificada' }
    ],
  },
    {
    id: 'l3m4n5o6',
    name: 'Tablet de Convidado',
    model: 'iPad Air',
    serialNumber: 'GHY789UJKL0',
    purchaseDate: new Date('2022-08-15T00:00:00.000Z'),
    status: 'in-storage',
    type: 'tablet',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        storage: '64GB',
        screenSize: '10.9 polegadas'
    },
    statusHistory: [{ status: 'in-storage', date: new Date('2022-08-15T00:00:00.000Z'), notes: 'Em estoque' }],
  },
  {
    id: 'p7q8r9s0',
    name: 'Laptop Design 02',
    model: 'Surface Laptop Studio',
    serialNumber: '012345678912',
    purchaseDate: new Date('2023-06-05T00:00:00.000Z'),
    status: 'in-use',
    type: 'laptop',
    assignedTo: 'Diana Prince',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        processor: 'Intel Core i7-11370H',
        ram: '16GB',
        storage: '1TB SSD',
        screenSize: '14.4 polegadas'
    },
    statusHistory: [{ status: 'in-use', date: new Date('2023-06-05T00:00:00.000Z') }],
  },
  {
    id: 't1u2v3w4',
    name: 'Servidor BD Antigo',
    model: 'Dell PowerEdge R740',
    serialNumber: 'DELL740-OLD',
    purchaseDate: new Date('2019-02-18T00:00:00.000Z'),
    status: 'retired',
    type: 'server',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {
        processor: 'Intel Xeon Silver 4210',
        ram: '64GB',
        storage: '2TB RAID 5',
        raidConfig: 'RAID 5'
    },
    statusHistory: [
        { status: 'in-use', date: new Date('2019-02-20T00:00:00.000Z') },
        { status: 'retired', date: new Date('2023-12-01T00:00:00.000Z'), notes: 'Descomissionado' }
    ],
  },
  {
    id: 'x5y6z7a8',
    name: 'Mouse Ergonômico',
    model: 'Logitech MX Master 3',
    serialNumber: 'LOGI12345MX',
    purchaseDate: new Date('2023-09-01T00:00:00.000Z'),
    status: 'in-use',
    type: 'mouse',
    assignedTo: 'Alice Johnson',
    photoUrl: 'https://placehold.co/600x400.png',
    specifications: {},
    statusHistory: [{ status: 'in-use', date: new Date('2023-09-01T00:00:00.000Z') }],
  },
  {
    id: 'b9c0d1e2',
    name: 'Teclado Mecânico',
    model: 'Keychron K2',
    serialNumber: 'KEYCHRONK2-01',
    purchaseDate: new Date('2023-07-20T00:00:00.000Z'),
    status: 'in-storage',
    type: 'accessories',
    specifications: {},
    statusHistory: [{ status: 'in-storage', date: new Date('2023-07-20T00:00:00.000Z') }],
  },
];
