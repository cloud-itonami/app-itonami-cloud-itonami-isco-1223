export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1223" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-122-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rdmanagementisco1223" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1223" as const;
export const ONTOLOGY_DISPLAY_NAME = "R&D Management Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent R&D management practice where a lab-walkthrough robot performs equipment checks and experiment-evidence capture under a governor-gated actor model." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rd-management-isco-1223-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResearchProject": "entityId",
  "ExperimentRecord": "entityId",
  "LabEquipment": "entityId",
  "GovernorDecision": "entityId",
  "RobotWalkthrough": "entityId",
  "SafetyProtocol": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-experiment-evidence": {
    "objectType": "ExperimentRecord",
    "primaryKey": "entityId"
  },
  "flag-equipment-anomaly": {
    "objectType": "LabEquipment",
    "primaryKey": "entityId"
  },
  "initiate-robot-walkthrough": {
    "objectType": "RobotWalkthrough",
    "primaryKey": "entityId"
  },
  "escalate-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "expire-safety-protocol": {
    "objectType": "SafetyProtocol",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
