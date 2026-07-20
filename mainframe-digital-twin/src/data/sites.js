/**
 * Mock data for IBM Z Digital Twin
 * In production: replace with SCRT API / z/OSMF feed
 */

export const SITES = {
  milan: {
    id: "milan",
    city: "Milano",
    role: "Primary Data Center",
    model: "IBM z16 A02",
    accent: "#0f62fe",
    accentLight: "#dbeafe",
    status: "Active",
    link: { label: "GDPS Sync", latency: "≤ 10 ms", target: "rome" },

    msu: {
      median: 1870,
      peak: 2430,
      billable: 1870,
      utilPct: 77,
      ziipOffloadPct: 34,
      mlcPrograms: 12,
      period: "Dic 2024",
      trend: [1540, 1580, 1600, 1650, 1700, 1720, 1780, 1760, 1790, 1820, 1850, 1870],
      trendPeak: [1800, 1850, 1900, 1980, 2050, 2100, 2150, 2200, 2250, 2320, 2380, 2430],
    },

    engines: [
      { type: "CP",  label: "General Purpose", count: 8 },
      { type: "zIIP", label: "Specialised (offload)", count: 6 },
      { type: "IFL",  label: "Linux", count: 4 },
      { type: "ICF",  label: "Coupling Facility", count: 2 },
    ],

    lpars: [
      { name: "SYSA",   type: "z/OS", msuMedian: 640, pct: 26, status: "Active" },
      { name: "SYSB",   type: "z/OS", msuMedian: 510, pct: 21, status: "Active" },
      { name: "CICSPA", type: "CICS", msuMedian: 380, pct: 16, status: "Active" },
      { name: "DBPROD", type: "DB2",  msuMedian: 290, pct: 12, status: "Watch"  },
      { name: "BATCHP", type: "JES2", msuMedian: 210, pct:  9, status: "Active" },
    ],

    power: {
      siteKw: 18.4,
      totalKw: 29.6,
      pue: 1.42,
      sharePct: 62,
    },
  },

  rome: {
    id: "rome",
    city: "Roma",
    role: "Disaster Recovery Site",
    model: "IBM z16 A01",
    accent: "#7c3aed",
    accentLight: "#f5f3ff",
    status: "Standby",
    link: null,

    msu: {
      median: 0,
      peak: 0,
      billable: 0,
      utilPct: 0,
      ziipOffloadPct: 0,
      mlcPrograms: 0,
      period: "Dic 2024",
      trend: [0,0,0,0,0,0,0,0,0,0,0,0],
      trendPeak: [0,0,0,0,0,0,0,0,0,0,0,0],
    },

    engines: [
      { type: "CP",   label: "General Purpose", count: 6 },
      { type: "zIIP", label: "Specialised (offload)", count: 4 },
      { type: "IFL",  label: "Linux", count: 2 },
      { type: "ICF",  label: "Coupling Facility", count: 2 },
    ],

    lpars: [
      { name: "SYSDR1",  type: "z/OS", msuMedian: null, pct: 0, status: "Standby" },
      { name: "SYSDR2",  type: "z/OS", msuMedian: null, pct: 0, status: "Standby" },
      { name: "CICSDRA", type: "CICS", msuMedian: null, pct: 0, status: "Standby" },
    ],

    power: {
      siteKw: 11.2,
      totalKw: 29.6,
      pue: 1.38,
      sharePct: 38,
    },
  },
};

export const MONTHS_IT = ["Gen","Feb","Mar","Apr","Mag","Giu","Lug","Ago","Set","Ott","Nov","Dic"];
