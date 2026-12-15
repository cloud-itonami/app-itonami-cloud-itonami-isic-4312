export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-431-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.sitepreparation4312" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4312" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 4312 Site Preparation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Coordination-only ontology for site-preparation project operations covering excavation planning, utility locate, soil sampling, and governor-gated proposal workflows for ISIC Rev.5 4312." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/site-preparation-4312-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SitePreparationProject": "entityId",
  "ExcavationProposal": "entityId",
  "UtilityLocateRecord": "entityId",
  "SoilSampleRecord": "entityId",
  "GovernorGateDecision": "entityId",
  "OperatorNotification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-excavation-proposal": {
    "objectType": "ExcavationProposal",
    "primaryKey": "entityId"
  },
  "record-utility-locate": {
    "objectType": "UtilityLocateRecord",
    "primaryKey": "entityId"
  },
  "log-soil-sample": {
    "objectType": "SoilSampleRecord",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorGateDecision",
    "primaryKey": "entityId"
  },
  "dispatch-operator-notification": {
    "objectType": "OperatorNotification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
