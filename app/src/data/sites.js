// ── Software catalogue ────────────────────────────────────────────────────────
// Each entry: { id, name, version, category, vendor, description, requires[] }
// 'requires' lists IDs of software that MUST be present in the same LPAR.

export const softwareCatalogue = {
  // ── Operating System ────────────────────────────────────────────────────────
  zos:       { id: 'zos',       name: 'z/OS',                      version: '3.1',    category: 'Operating System', vendor: 'IBM',      description: 'IBM flagship mainframe operating system.',                         requires: [] },
  rhel:      { id: 'rhel',      name: 'RHEL for IBM Z',            version: '9.4',    category: 'Operating System', vendor: 'Red Hat',  description: 'Red Hat Enterprise Linux optimised for IBM Z architecture.',       requires: [] },

  // ── Security ────────────────────────────────────────────────────────────────
  guardian:  { id: 'guardian',  name: 'IBM Z Security Guardian',   version: '2.1',    category: 'Security',         vendor: 'IBM',      description: 'AI-driven anomaly detection for mainframe access patterns.',       requires: ['zos'] },
  zdt:       { id: 'zdt',       name: 'IBM Z Data Privacy',        version: '2.1',    category: 'Security',         vendor: 'IBM',      description: 'Data masking and anonymisation for z/OS datasets.',               requires: ['zos'] },

  // ── HA / DR ─────────────────────────────────────────────────────────────────
  gdps:      { id: 'gdps',      name: 'GDPS',                      version: '4.4',    category: 'HA / DR',          vendor: 'IBM',      description: 'Geographically Dispersed Parallel Sysplex — site failover.',      requires: ['zos'] },

  // ── Database ────────────────────────────────────────────────────────────────
  db2:       { id: 'db2',       name: 'Db2 for z/OS',              version: '13.1',   category: 'Database',         vendor: 'IBM',      description: 'Relational DB engine optimised for mainframe.',                    requires: ['zos'] },
  ims:       { id: 'ims',       name: 'IMS',                       version: '15.4',   category: 'Database',         vendor: 'IBM',      description: 'Information Management System — hierarchical DB + TP.',           requires: ['zos'] },

  // ── Transaction Processing ──────────────────────────────────────────────────
  cics:      { id: 'cics',      name: 'CICS TS',                   version: '6.1',    category: 'Transaction Mgr',  vendor: 'IBM',      description: 'Customer Information Control System — OLTP runtime.',             requires: ['zos'] },

  // ── Messaging ───────────────────────────────────────────────────────────────
  mq:        { id: 'mq',        name: 'IBM MQ for z/OS',           version: '9.4',    category: 'Messaging',        vendor: 'IBM',      description: 'Persistent, assured-delivery message queuing.',                   requires: ['zos'] },

  // ── API & Integration ───────────────────────────────────────────────────────
  zcon:      { id: 'zcon',      name: 'z/OS Connect EE',           version: '3.0.12', category: 'API Gateway',      vendor: 'IBM',      description: 'RESTful API exposure of CICS, Db2 and IMS assets.',              requires: ['zos', 'cics'] },
  apic:      { id: 'apic',      name: 'IBM API Connect',           version: '10.0.7', category: 'API Gateway',      vendor: 'IBM',      description: 'Full-lifecycle API management platform.',                         requires: ['mq'] },

  // ── Monitoring ──────────────────────────────────────────────────────────────
  omegamon:  { id: 'omegamon',  name: 'IBM OMEGAMON',              version: '5.5',    category: 'Monitoring',       vendor: 'IBM',      description: 'Real-time performance monitoring for z/OS subsystems.',           requires: ['zos'] },
  omegadb2:  { id: 'omegadb2',  name: 'OMEGAMON for Db2',          version: '5.5',    category: 'Monitoring',       vendor: 'IBM',      description: 'Deep-dive Db2 performance and availability monitoring.',          requires: ['omegamon', 'db2'] },
  omegacics: { id: 'omegacics', name: 'OMEGAMON for CICS',         version: '5.5',    category: 'Monitoring',       vendor: 'IBM',      description: 'CICS transaction and resource monitoring.',                       requires: ['omegamon', 'cics'] },
  omegamq:   { id: 'omegamq',   name: 'OMEGAMON for MQ',           version: '5.5',    category: 'Monitoring',       vendor: 'IBM',      description: 'Queue depth and channel monitoring for MQ.',                      requires: ['omegamon', 'mq'] },
  netview:   { id: 'netview',   name: 'IBM Z NetView',             version: '6.4',    category: 'Monitoring',       vendor: 'IBM',      description: 'Network management and automation for z/OS.',                     requires: ['zos'] },
  instana:   { id: 'instana',   name: 'IBM Instana',               version: '1.286',  category: 'Monitoring',       vendor: 'IBM',      description: 'Automatic APM and distributed tracing for containerised apps.',  requires: ['rhel'] },

  // ── Scheduler ───────────────────────────────────────────────────────────────
  wla:       { id: 'wla',       name: 'IBM Workload Automation',   version: '10.2',   category: 'Scheduler',        vendor: 'IBM',      description: 'Enterprise batch scheduler (formerly TWS/z).',                   requires: ['zos'] },

  // ── Analytics ───────────────────────────────────────────────────────────────
  idaa:      { id: 'idaa',      name: 'IBM Integrated Analytics',  version: '2.3',    category: 'Analytics',        vendor: 'IBM',      description: 'In-situ analytics on Db2 data via zIIP offload.',                requires: ['db2'] },

  // ── Container & Dev ─────────────────────────────────────────────────────────
  ocp:       { id: 'ocp',       name: 'OpenShift Container Plat.', version: '4.16',   category: 'Container Orch.',  vendor: 'Red Hat',  description: 'Kubernetes-based container orchestration on Linux on Z.',        requires: ['rhel'] },
  wazi:      { id: 'wazi',      name: 'IBM Wazi for Dev Spaces',   version: '3.2',    category: 'Dev Tools',        vendor: 'IBM',      description: 'Cloud-native IDE for z/OS development inside OCP.',              requires: ['ocp'] },
}

// ── LPAR software assignments ─────────────────────────────────────────────────
// Listed in dependency order: base → subsystems → applications → monitoring

const MILAN_PROD01_SW = [
  'zos','gdps',
  'cics','db2',
  'mq',
  'zcon','apic',
  'omegamon','omegadb2','omegacics','omegamq',
  'netview','wla','guardian',
]

const MILAN_PROD02_SW = [
  'zos',
  'cics','db2','ims',
  'mq',
  'zcon',
  'wla','zdt',
  'omegamon','omegadb2','omegacics','omegamq',
]

const MILAN_TEST01_SW = [
  'zos',
  'cics','db2',
  'mq',
  'omegamon',
]

const MILAN_LINUX1_SW = [
  'rhel','ocp','wazi','instana',
]

const MILAN_DB2PRD_SW = [
  'zos',
  'db2','idaa',
  'omegamon','omegadb2',
  'wla',
]

const MILAN_DEVENV_SW = [
  'rhel','ocp','wazi','instana',
]

const ROME_DR01_SW = [
  'zos','gdps',
  'cics','db2',
  'mq',
  'zcon',
  'omegamon','omegadb2','omegacics','omegamq',
  'netview','wla','guardian',
]

const ROME_DR02_SW = [
  'zos',
  'cics','db2','ims',
  'mq',
  'zdt',
  'omegamon','omegadb2','omegacics',
]

const ROME_DRLIN_SW = [
  'rhel','ocp','instana',
]

const ROME_DRDB2_SW = [
  'zos',
  'db2',
  'omegamon','omegadb2',
  'wla',
]

export const sites = {
  milan: {
    id: 'milan',
    city: 'Milano',
    role: 'Primary',
    model: 'IBM z16 A01',
    accent: '#0f62fe',
    accentLight: '#d0e2ff',
    status: 'online',
    msu: {
      median: 3240,
      peak: 5800,
      billable: 3410,
      utilPct: 68,
      ziipOffloadPct: 34,
      mlcPrograms: 14,
      period: 'Jul 2026',
      trend: [2900, 3050, 3100, 3180, 3220, 3240, 3260, 3300, 3350, 3280, 3240, 3210],
      trendPeak: [4800, 5000, 5100, 5200, 5300, 5400, 5500, 5600, 5700, 5600, 5750, 5800],
    },
    engines: [
      { type: 'CP',   label: 'General Purpose', count: 8 },
      { type: 'zIIP', label: 'Integrated Info Proc', count: 6 },
      { type: 'IFL',  label: 'Integrated Facility Linux', count: 4 },
      { type: 'ICF',  label: 'Internal Coupling Facility', count: 2 },
    ],
    lpars: [
      { name: 'PROD01', type: 'z/OS',  msuMedian: 1200, pct: 37, status: 'active',  software: MILAN_PROD01_SW },
      { name: 'PROD02', type: 'z/OS',  msuMedian: 880,  pct: 27, status: 'active',  software: MILAN_PROD02_SW },
      { name: 'TEST01', type: 'z/OS',  msuMedian: 420,  pct: 13, status: 'active',  software: MILAN_TEST01_SW },
      { name: 'LINUX1', type: 'Linux', msuMedian: 340,  pct: 10, status: 'active',  software: MILAN_LINUX1_SW },
      { name: 'DB2PRD', type: 'z/OS',  msuMedian: 280,  pct: 9,  status: 'active',  software: MILAN_DB2PRD_SW },
      { name: 'DEVENV', type: 'Linux', msuMedian: 120,  pct: 4,  status: 'standby', software: MILAN_DEVENV_SW },
    ],
    power: {
      siteKw: 42,
      totalKw: 680,
      pue: 1.38,
      sharePct: 6.2,
    },
    link: { label: 'GDPS Sync', latency: '≤ 10 ms', target: 'rome' },
  },
  rome: {
    id: 'rome',
    city: 'Roma',
    role: 'DR',
    model: 'IBM z15 T02',
    accent: '#7c3aed',
    accentLight: '#ede9fe',
    status: 'standby',
    msu: {
      median: 1640,
      peak: 4200,
      billable: 1720,
      utilPct: 34,
      ziipOffloadPct: 28,
      mlcPrograms: 11,
      period: 'Jul 2026',
      trend: [1500, 1520, 1540, 1580, 1600, 1620, 1640, 1650, 1660, 1640, 1630, 1640],
      trendPeak: [3600, 3700, 3800, 3900, 4000, 4050, 4100, 4150, 4200, 4100, 4150, 4200],
    },
    engines: [
      { type: 'CP',   label: 'General Purpose', count: 6 },
      { type: 'zIIP', label: 'Integrated Info Proc', count: 4 },
      { type: 'IFL',  label: 'Integrated Facility Linux', count: 2 },
      { type: 'ICF',  label: 'Internal Coupling Facility', count: 2 },
    ],
    lpars: [
      { name: 'DR01',  type: 'z/OS',  msuMedian: 720, pct: 44, status: 'standby', software: ROME_DR01_SW },
      { name: 'DR02',  type: 'z/OS',  msuMedian: 560, pct: 34, status: 'standby', software: ROME_DR02_SW },
      { name: 'DRLIN', type: 'Linux', msuMedian: 220, pct: 13, status: 'standby', software: ROME_DRLIN_SW },
      { name: 'DRDB2', type: 'z/OS',  msuMedian: 140, pct: 9,  status: 'standby', software: ROME_DRDB2_SW },
    ],
    power: {
      siteKw: 24,
      totalKw: 420,
      pue: 1.42,
      sharePct: 5.7,
    },
  },
}

export const months = ['Ago', 'Set', 'Ott', 'Nov', 'Dic', 'Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug']
