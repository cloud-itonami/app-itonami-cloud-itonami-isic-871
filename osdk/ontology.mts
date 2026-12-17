import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objResidentRecord = defineObject({
  apiName: "ResidentRecord",
  displayName: "Resident Record",
  pluralDisplayName: "Resident Records",
  description: "A resident living in the skilled nursing care facility, tracked for coordination purposes only. Excludes clinical assessments and care-plan decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    residentName: str(),
    admissionDate: ts(),
    roomNumber: str(),
    guardianContact: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDailyObservationLog = defineObject({
  apiName: "DailyObservationLog",
  displayName: "Daily Observation Log",
  pluralDisplayName: "Daily Observation Logs",
  description: "Routine daily observation entry covering meals, mood, activity, and hygiene. Strictly non-clinical; never constitutes a nursing assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logDate: ts(),
    mealStatus: str(),
    moodObservation: str(),
    activityLevel: str(),
    hygieneStatus: str(),
    loggedByStaffId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFamilyVisitSchedule = defineObject({
  apiName: "FamilyVisitSchedule",
  displayName: "Family Visit Schedule",
  pluralDisplayName: "Family Visit Schedules",
  description: "Coordination record for scheduling family or guardian visits to the facility.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    visitDate: ts(),
    visitorName: str(),
    visitPurpose: str(),
    isConfirmed: bool(),
    expectedDurationMinutes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyRequest = defineObject({
  apiName: "SupplyRequest",
  displayName: "Supply Request",
  pluralDisplayName: "Supply Requests",
  description: "Non-medication consumable supply request covering linens, mobility aids, food, and incontinence supplies. Strictly excludes pharmaceuticals, medical devices, and clinical supplies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requestDate: ts(),
    supplyCategory: str(),
    itemDescription: str(),
    quantity: int(),
    isFulfilled: bool(),
    requestedByStaffId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiftProposal = defineObject({
  apiName: "ShiftProposal",
  displayName: "Shift Proposal",
  pluralDisplayName: "Shift Proposals",
  description: "Proposal-only record for staff shift scheduling. Finalization requires human shift supervisor approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedStartDate: ts(),
    proposedEndDate: ts(),
    proposedStaffId: str(),
    shiftRole: str(),
    isApproved: bool(),
    approvalTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernFlag = defineObject({
  apiName: "SafetyConcernFlag",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "Safety incident or wellbeing concern flag (falls, wellbeing concerns). Always escalates to human review; no automated resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    flaggedAt: ts(),
    concernType: str(),
    description: str(),
    severityLevel: str(),
    isEscalated: bool(),
    escalatedToStaffId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResidentObservationLog = defineLink({
  apiName: "residentObservationLog",
  one: {
    object: objResidentRecord,
    metadata: {
      apiName: "observationLogs",
      displayName: "observationLogs",
      pluralDisplayName: "observationLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDailyObservationLog,
    metadata: {
      apiName: "resident",
      displayName: "resident",
      pluralDisplayName: "resident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResidentVisitSchedule = defineLink({
  apiName: "residentVisitSchedule",
  one: {
    object: objResidentRecord,
    metadata: {
      apiName: "visitSchedules",
      displayName: "visitSchedules",
      pluralDisplayName: "visitSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFamilyVisitSchedule,
    metadata: {
      apiName: "resident",
      displayName: "resident",
      pluralDisplayName: "resident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResidentSupplyRequest = defineLink({
  apiName: "residentSupplyRequest",
  one: {
    object: objResidentRecord,
    metadata: {
      apiName: "supplyRequests",
      displayName: "supplyRequests",
      pluralDisplayName: "supplyRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyRequest,
    metadata: {
      apiName: "resident",
      displayName: "resident",
      pluralDisplayName: "resident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResidentSafetyConcern = defineLink({
  apiName: "residentSafetyConcern",
  one: {
    object: objResidentRecord,
    metadata: {
      apiName: "safetyConcerns",
      displayName: "safetyConcerns",
      pluralDisplayName: "safetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "resident",
      displayName: "resident",
      pluralDisplayName: "resident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftProposalStaff = defineLink({
  apiName: "shiftProposalStaff",
  one: {
    object: objShiftProposal,
    metadata: {
      apiName: "relatedSafetyConcerns",
      displayName: "relatedSafetyConcerns",
      pluralDisplayName: "relatedSafetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernFlag,
    metadata: {
      apiName: "shiftProposal",
      displayName: "shiftProposal",
      pluralDisplayName: "shiftProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogResidentObservation = defineCreateObjectAction({
  objectType: objDailyObservationLog,
  apiName: "log-resident-observation",
  displayName: "Log Resident Observation",
  description: "Creates a new routine daily observation log entry for a resident covering meals, mood, activity, and hygiene. Strictly non-clinical.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logDate: reqTs(),
    mealStatus: reqStr(),
    moodObservation: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFamilyVisit = defineCreateObjectAction({
  objectType: objFamilyVisitSchedule,
  apiName: "schedule-family-visit",
  displayName: "Schedule Family Visit",
  description: "Proposes a new family or guardian visit schedule for a resident. Coordination only; no clinical decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    visitDate: reqTs(),
    visitorName: reqStr(),
    visitPurpose: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCoordinateSupplyRequest = defineCreateObjectAction({
  objectType: objSupplyRequest,
  apiName: "coordinate-supply-request",
  displayName: "Coordinate Supply Request",
  description: "Initiates a non-medication consumable supply request. Validates that no pharmaceuticals, medical devices, or clinical supplies are included.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requestDate: reqTs(),
    supplyCategory: reqStr(),
    itemDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeStaffShift = defineCreateObjectAction({
  objectType: objShiftProposal,
  apiName: "propose-staff-shift",
  displayName: "Propose Staff Shift",
  description: "Creates a shift proposal for human supervisor review. Proposal-only; finalization is performed by human shift supervisors.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedStartDate: reqTs(),
    proposedEndDate: reqTs(),
    proposedStaffId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernFlag,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Flags a safety incident or wellbeing concern. Always escalates to human review; no automated resolution is permitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    flaggedAt: reqTs(),
    concernType: reqStr(),
    description: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveShiftProposal = defineCreateObjectAction({
  objectType: objShiftProposal,
  apiName: "approve-shift-proposal",
  displayName: "Approve Shift Proposal",
  description: "Marks a shift proposal as approved by a human shift supervisor. Only human actors may execute this action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedStartDate: reqTs(),
    proposedEndDate: reqTs(),
    proposedStaffId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
