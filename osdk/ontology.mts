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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4312 under ADR-2608130100 and ADR-0093.",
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

export const objSitePreparationProject = defineObject({
  apiName: "SitePreparationProject",
  displayName: "Site Preparation Project",
  pluralDisplayName: "Site Preparation Projects",
  description: "Top-level coordination record for a site-preparation project covering excavation, earth-moving, land clearing, and test drilling scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    siteAddress: str(),
    isicCode: str(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExcavationProposal = defineObject({
  apiName: "ExcavationProposal",
  displayName: "Excavation Proposal",
  pluralDisplayName: "Excavation Proposals",
  description: "Proposal-only record for potential excavation or earth-moving dispatch; never holds equipment-control authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedDepthMeters: dbl(),
    proposedAreaSquareMeters: dbl(),
    equipmentType: str(),
    governorApproved: bool(),
    utilityClearanceConfirmed: bool(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUtilityLocateRecord = defineObject({
  apiName: "UtilityLocateRecord",
  displayName: "Utility Locate Record",
  pluralDisplayName: "Utility Locate Records",
  description: "Record of underground utility detection and clearance verification for a site.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    utilityType: str(),
    depthMeters: dbl(),
    clearanceStatus: str(),
    surveyorId: str(),
    surveyedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSoilSampleRecord = defineObject({
  apiName: "SoilSampleRecord",
  displayName: "Soil Sample Record",
  pluralDisplayName: "Soil Sample Records",
  description: "Record of geotechnical sampling (boring, core extraction) and lab analysis results.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sampleType: str(),
    depthMeters: dbl(),
    contaminationFlag: bool(),
    labReportRef: str(),
    collectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGateDecision = defineObject({
  apiName: "GovernorGateDecision",
  displayName: "Governor Gate Decision",
  pluralDisplayName: "Governor Gate Decisions",
  description: "Immutable record of a Site Prep Governor hard-gate decision on a proposal; un-overridable by human approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    gateReason: str(),
    siteVerificationPassed: bool(),
    notificationLeadTimeMet: bool(),
    decidedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorNotification = defineObject({
  apiName: "OperatorNotification",
  displayName: "Operator Notification",
  pluralDisplayName: "Operator Notifications",
  description: "Outbound notification record for safety-critical alerts, utility conflicts, or unresolved concerns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    channel: str(),
    severity: str(),
    messageBody: str(),
    delivered: bool(),
    sentAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsProposal = defineLink({
  apiName: "projectContainsProposal",
  one: {
    object: objSitePreparationProject,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExcavationProposal,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalRequiresUtilityClearance = defineLink({
  apiName: "proposalRequiresUtilityClearance",
  one: {
    object: objExcavationProposal,
    metadata: {
      apiName: "utilityRecords",
      displayName: "utilityRecords",
      pluralDisplayName: "utilityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUtilityLocateRecord,
    metadata: {
      apiName: "requiringProposal",
      displayName: "requiringProposal",
      pluralDisplayName: "requiringProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasSoilSamples = defineLink({
  apiName: "projectHasSoilSamples",
  one: {
    object: objSitePreparationProject,
    metadata: {
      apiName: "soilSamples",
      displayName: "soilSamples",
      pluralDisplayName: "soilSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSoilSampleRecord,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalGatedByDecision = defineLink({
  apiName: "proposalGatedByDecision",
  one: {
    object: objExcavationProposal,
    metadata: {
      apiName: "gateDecisions",
      displayName: "gateDecisions",
      pluralDisplayName: "gateDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "gatedProposal",
      displayName: "gatedProposal",
      pluralDisplayName: "gatedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecisionTriggersNotification = defineLink({
  apiName: "decisionTriggersNotification",
  one: {
    object: objGovernorGateDecision,
    metadata: {
      apiName: "notifications",
      displayName: "notifications",
      pluralDisplayName: "notifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorNotification,
    metadata: {
      apiName: "triggeringDecision",
      displayName: "triggeringDecision",
      pluralDisplayName: "triggeringDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitExcavationProposal = defineCreateObjectAction({
  objectType: objExcavationProposal,
  apiName: "submit-excavation-proposal",
  displayName: "Submit Excavation Proposal",
  description: "Submit a new excavation or earth-moving proposal for governor review. Proposal-only; no equipment dispatch authority.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedDepthMeters: reqDbl(),
    proposedAreaSquareMeters: reqDbl(),
    equipmentType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordUtilityLocate = defineCreateObjectAction({
  objectType: objUtilityLocateRecord,
  apiName: "record-utility-locate",
  displayName: "Record Utility Locate",
  description: "Record the results of an underground utility detection survey performed by a licensed surveyor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    utilityType: reqStr(),
    depthMeters: reqDbl(),
    clearanceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSoilSample = defineCreateObjectAction({
  objectType: objSoilSampleRecord,
  apiName: "log-soil-sample",
  displayName: "Log Soil Sample",
  description: "Log a geotechnical sample (core, borehole, or bulk) with optional contamination flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sampleType: reqStr(),
    depthMeters: reqDbl(),
    contaminationFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorGateDecision,
  apiName: "render-governor-decision",
  displayName: "Render Governor Decision",
  description: "Record an immutable Site Prep Governor gate decision on a proposal. Hard-blocks are un-overridable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decision: reqStr(),
    gateReason: reqStr(),
    siteVerificationPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchOperatorNotification = defineCreateObjectAction({
  objectType: objOperatorNotification,
  apiName: "dispatch-operator-notification",
  displayName: "Dispatch Operator Notification",
  description: "Send a safety-critical or operational notification to the responsible operator via configured channel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    channel: reqStr(),
    severity: reqStr(),
    messageBody: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
