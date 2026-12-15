import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1223 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResearchProject = defineObject({
  apiName: "ResearchProject",
  displayName: "Research Project",
  pluralDisplayName: "Research Projects",
  description: "A discrete R&D initiative tracked by the independent manager, containing experiments and equipment assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectTitle: str(),
    status: str(),
    budgetAllocated: dbl(),
    startDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExperimentRecord = defineObject({
  apiName: "ExperimentRecord",
  displayName: "Experiment Record",
  pluralDisplayName: "Experiment Records",
  description: "A single experimental run with captured evidence, linked to a research project and equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hypothesis: str(),
    evidenceHash: str(),
    hazardLevel: str(),
    capturedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabEquipment = defineObject({
  apiName: "LabEquipment",
  displayName: "Lab Equipment",
  pluralDisplayName: "Lab Equipments",
  description: "Physical laboratory instrument tracked for status, calibration, and availability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    equipmentName: str(),
    calibrationDue: ts(),
    operationalStatus: str(),
    lastCheckAt: ts(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An approval or rejection record issued by the R&D Management Governor for a gated action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    rationale: str(),
    decidedAt: ts(),
    requiresHumanSignoff: bool(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotWalkthrough = defineObject({
  apiName: "RobotWalkthrough",
  displayName: "Robot Walkthrough",
  pluralDisplayName: "Robot Walkthroughs",
  description: "A single autonomous lab-walkthrough session performed by the robot to check equipment and capture evidence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStart: ts(),
    sessionEnd: ts(),
    equipmentCheckedCount: int(),
    anomaliesDetected: int(),
    isAutonomous: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyProtocol = defineObject({
  apiName: "SafetyProtocol",
  displayName: "Safety Protocol",
  pluralDisplayName: "Safety Protocols",
  description: "A hazardous-material or safety-critical procedure requiring governor approval before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    protocolName: str(),
    riskAssessment: str(),
    approvedBy: str(),
    approvedAt: ts(),
    isExpired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsExperiment = defineLink({
  apiName: "projectContainsExperiment",
  one: {
    object: objResearchProject,
    metadata: {
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExperimentRecord,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExperimentUsesEquipment = defineLink({
  apiName: "experimentUsesEquipment",
  one: {
    object: objExperimentRecord,
    metadata: {
      apiName: "equipmentUsed",
      displayName: "equipmentUsed",
      pluralDisplayName: "equipmentUsed",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabEquipment,
    metadata: {
      apiName: "experiments",
      displayName: "experiments",
      pluralDisplayName: "experiments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWalkthroughInspectsEquipment = defineLink({
  apiName: "walkthroughInspectsEquipment",
  one: {
    object: objRobotWalkthrough,
    metadata: {
      apiName: "inspectedEquipment",
      displayName: "inspectedEquipment",
      pluralDisplayName: "inspectedEquipment",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLabEquipment,
    metadata: {
      apiName: "walkthroughs",
      displayName: "walkthroughs",
      pluralDisplayName: "walkthroughs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorDecidesOnProtocol = defineLink({
  apiName: "governorDecidesOnProtocol",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedProtocol",
      displayName: "governedProtocol",
      pluralDisplayName: "governedProtocol",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyProtocol,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProtocolGatesExperiment = defineLink({
  apiName: "protocolGatesExperiment",
  one: {
    object: objSafetyProtocol,
    metadata: {
      apiName: "gatedExperiments",
      displayName: "gatedExperiments",
      pluralDisplayName: "gatedExperiments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExperimentRecord,
    metadata: {
      apiName: "governingProtocol",
      displayName: "governingProtocol",
      pluralDisplayName: "governingProtocol",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveExperimentEvidence = defineCreateObjectAction({
  objectType: objExperimentRecord,
  apiName: "approve-experiment-evidence",
  displayName: "Approve Experiment Evidence",
  description: "Approve captured experiment evidence for inclusion in the project record. Safety-critical evidence requires governor sign-off.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hypothesis: reqStr(),
    evidenceHash: reqStr(),
    hazardLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagEquipmentAnomaly = defineCreateObjectAction({
  objectType: objLabEquipment,
  apiName: "flag-equipment-anomaly",
  displayName: "Flag Equipment Anomaly",
  description: "Mark an equipment item as degraded or offline based on robot walkthrough findings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    equipmentName: reqStr(),
    calibrationDue: reqTs(),
    operationalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRobotWalkthrough = defineCreateObjectAction({
  objectType: objRobotWalkthrough,
  apiName: "initiate-robot-walkthrough",
  displayName: "Initiate Robot Walkthrough",
  description: "Dispatch the lab-walkthrough robot to perform an autonomous equipment-status check and evidence capture session.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStart: reqTs(),
    sessionEnd: reqTs(),
    equipmentCheckedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-governor-decision",
  displayName: "Escalate Governor Decision",
  description: "Escalate a governor decision to human review when it involves high or safety-critical actions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExpireSafetyProtocol = defineCreateObjectAction({
  objectType: objSafetyProtocol,
  apiName: "expire-safety-protocol",
  displayName: "Expire Safety Protocol",
  description: "Mark a safety protocol as expired, blocking further gated experiments under that protocol.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    protocolName: reqStr(),
    riskAssessment: reqStr(),
    approvedBy: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
