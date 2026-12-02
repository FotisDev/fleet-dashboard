export type AssetType =
  | "EXCAVATOR"
  | "CRANE"
  | "LIFT"
  | "GENERATOR"
  | "BULLDOZER"
  | "DUMP_TRUCK";

export type AssetState =
  | "WORKING"
  | "IDLE"
  | "STOPPED"
  | "SERVICE_DUE"
  | "MAINTENANCE";

export type Location = {
  lat: number;
  lng: number;
};

export type Site = {
  id: string;
  name: string;
  city: string;
};

export type Asset = {
  id: string;
  name: string;
  type: AssetType;
  state: AssetState;
  operatingHours: number;
  utilization: number;
  location: Location;
  serialNumber: string | null;
  siteId: string;
};

export const assets: Asset[] = [
  // ── Εργοτάξιο Ελληνικού (Αθήνα) ──
  {
    id: "1",
    name: "CAT 320 #12",
    type: "EXCAVATOR",
    state: "SERVICE_DUE",
    operatingHours: 1523.5,
    utilization: 72.4,
    location: { lat: 37.8812, lng: 23.7302 },
    serialNumber: "CAT0320EKBJ01234",
    siteId: "Site1",
  },
  {
    id: "2",
    name: "Liebherr LTM 1350 #03",
    type: "CRANE",
    state: "WORKING",
    operatingHours: 6240.0,
    utilization: 64.3,
    location: { lat: 37.8835, lng: 23.7341 },
    serialNumber: "LIEB1350LTM07788",
    siteId: "Site1",
  },
  {
    id: "3",
    name: "JLG 860SJ #04",
    type: "LIFT",
    state: "IDLE",
    operatingHours: 812.3,
    utilization: 18.5,
    location: { lat: 37.8798, lng: 23.7285 },
    serialNumber: "JLG860SJ0300172",
    siteId: "Site1",
  },

  // ── Μετρό Θεσσαλονίκης ──
  {
    id: "4",
    name: "Komatsu PC210 #03",
    type: "EXCAVATOR",
    state: "WORKING",
    operatingHours: 2840.2,
    utilization: 85.6,
    location: { lat: 40.6326, lng: 22.9409 },
    serialNumber: "KMTPC210AB00321",
    siteId: "Site2",
  },
  {
    id: "5",
    name: "Atlas Copco QAS 150 #02",
    type: "GENERATOR",
    state: "WORKING",
    operatingHours: 9120.7,
    utilization: 94.1,
    location: { lat: 40.634, lng: 22.9431 },
    serialNumber: "ACQAS150GEN4471",
    siteId: "Site2",
  },

  // ── Λιμάνι Πάτρας ──
  {
    id: "6",
    name: "CAT D6 #05",
    type: "BULLDOZER",
    state: "STOPPED",
    operatingHours: 3210.8,
    utilization: 31.2,
    location: { lat: 38.238, lng: 21.7262 },
    serialNumber: "CATD6K202405678",
    siteId: "Site3",
  },
  {
    id: "7",
    name: "JCB 3CX #07",
    type: "EXCAVATOR",
    state: "WORKING",
    operatingHours: 11850.4,
    utilization: 58.0,
    location: { lat: 38.2395, lng: 21.7281 },
    serialNumber: null, // παλιό μηχάνημα, ο σειριακός δεν καταγράφηκε
    siteId: "Site3",
  },

  // ── Νέο αεροδρόμιο Καστελίου (Κρήτη) ──
  {
    id: "8",
    name: "Volvo A30G #02",
    type: "DUMP_TRUCK",
    state: "MAINTENANCE",
    operatingHours: 4560.1,
    utilization: 0,
    location: { lat: 35.1921, lng: 25.3267 },
    serialNumber: "VCE0A30G20240123",
    siteId: "Site4",
  },
  {
    id: "9",
    name: "Volvo A30G #05",
    type: "DUMP_TRUCK",
    state: "WORKING",
    operatingHours: 3980.6,
    utilization: 77.9,
    location: { lat: 35.1945, lng: 25.3302 },
    serialNumber: "VCE0A30G20240311",
    siteId: "Site4",
  },
];

export const sites: Site[] = [
  {
    id: "Site1",
    name: "Ellinikon Project",
    city: "Athina",
  },
  {
    id: "Site2",
    name: "Thessaloniki Metro",
    city: "Thessaloniki",
  },
  {
    id: "Site3",
    name: "Limani Patras",
    city: "Patra",
  },
  {
    id: "Site4",
    name: "Aerodromio krhths kasteli",
    city: "Herakleion",
  },
];
