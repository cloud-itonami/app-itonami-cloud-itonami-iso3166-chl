export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-chl" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chlmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Chl" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chile Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Chile's public-sector market-entry and procurement compliance domain, covering supplier registration, statute compliance, regional-culture catalog, and market-entry phase governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chl-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SupplierRegistration": "entityId",
  "StatuteComplianceRecord": "entityId",
  "RegionalCultureEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "ComplianceGovernor": "entityId",
  "MarketEntryRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-rut": {
    "objectType": "SupplierRegistration",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "record-statute-check": {
    "objectType": "StatuteComplianceRecord",
    "primaryKey": "entityId"
  },
  "register-culture-entry": {
    "objectType": "RegionalCultureEntry",
    "primaryKey": "entityId"
  },
  "activate-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
