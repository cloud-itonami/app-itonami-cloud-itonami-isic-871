export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-871" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-871-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialnursingcareops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic871" as const;
export const ONTOLOGY_DISPLAY_NAME = "Residential Nursing Care Facility Operations" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for skilled nursing care facilities (ISIC 871) covering resident observation logging, visit scheduling, supply coordination, shift proposals, and safety escalation with prop" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-nursing-care-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentRecord": "entityId",
  "DailyObservationLog": "entityId",
  "FamilyVisitSchedule": "entityId",
  "SupplyRequest": "entityId",
  "ShiftProposal": "entityId",
  "SafetyConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-resident-observation": {
    "objectType": "DailyObservationLog",
    "primaryKey": "entityId"
  },
  "schedule-family-visit": {
    "objectType": "FamilyVisitSchedule",
    "primaryKey": "entityId"
  },
  "coordinate-supply-request": {
    "objectType": "SupplyRequest",
    "primaryKey": "entityId"
  },
  "propose-staff-shift": {
    "objectType": "ShiftProposal",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "approve-shift-proposal": {
    "objectType": "ShiftProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
