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
  description: "Common governed interface for network-awai/app-kenkyusha under ADR-2608130100 and ADR-0093.",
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

export const objResearchWork = defineObject({
  apiName: "ResearchWork",
  displayName: "Research Work",
  pluralDisplayName: "Research Works",
  description: "A unit of scholarly investigation tracked through the Kenkyusha research loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    abstractText: str(),
    researchLoopIteration: int(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A verifiable evidence artifact (WASM, EDN, or CLJK) supporting a research claim.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    publicationStatus: str(),
    provenanceHash: str(),
    isPublished: bool(),
    publishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFundingObservation = defineObject({
  apiName: "FundingObservation",
  displayName: "Funding Observation",
  pluralDisplayName: "Funding Observations",
  description: "An observed funding event or allocation tied to research activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fundingSource: str(),
    amount: dbl(),
    currencyCode: str(),
    isConfirmed: bool(),
    observedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImpactClaim = defineObject({
  apiName: "ImpactClaim",
  displayName: "Impact Claim",
  pluralDisplayName: "Impact Claims",
  description: "A claim about the societal or scientific impact of research output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimStatement: str(),
    confidenceScore: dbl(),
    isVerified: bool(),
    verificationTimestamp: ts(),
    impactCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventObservation = defineObject({
  apiName: "EventObservation",
  displayName: "Event Observation",
  pluralDisplayName: "Event Observations",
  description: "A recorded event in the Kenkyusha observation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    eventPayload: str(),
    isProcessed: bool(),
    processedAt: ts(),
    observationSource: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageObservation = defineObject({
  apiName: "CoverageObservation",
  displayName: "Coverage Observation",
  pluralDisplayName: "Coverage Observations",
  description: "An observation tracking research coverage or reach metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageMetric: str(),
    coverageValue: dbl(),
    isAboveThreshold: bool(),
    measuredAt: ts(),
    observationWindow: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResearchWorkHasEvidence = defineLink({
  apiName: "researchWorkHasEvidence",
  one: {
    object: objResearchWork,
    metadata: {
      apiName: "evidenceArtifacts",
      displayName: "evidenceArtifacts",
      pluralDisplayName: "evidenceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "researchWork",
      displayName: "researchWork",
      pluralDisplayName: "researchWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResearchWorkHasFunding = defineLink({
  apiName: "researchWorkHasFunding",
  one: {
    object: objResearchWork,
    metadata: {
      apiName: "fundingObservations",
      displayName: "fundingObservations",
      pluralDisplayName: "fundingObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFundingObservation,
    metadata: {
      apiName: "researchWork",
      displayName: "researchWork",
      pluralDisplayName: "researchWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceSupportsImpact = defineLink({
  apiName: "evidenceSupportsImpact",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "impactClaims",
      displayName: "impactClaims",
      pluralDisplayName: "impactClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImpactClaim,
    metadata: {
      apiName: "evidenceArtifact",
      displayName: "evidenceArtifact",
      pluralDisplayName: "evidenceArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventObservationCoversResearch = defineLink({
  apiName: "eventObservationCoversResearch",
  one: {
    object: objEventObservation,
    metadata: {
      apiName: "researchWorks",
      displayName: "researchWorks",
      pluralDisplayName: "researchWorks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchWork,
    metadata: {
      apiName: "eventObservation",
      displayName: "eventObservation",
      pluralDisplayName: "eventObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoverageObservationTracksWork = defineLink({
  apiName: "coverageObservationTracksWork",
  one: {
    object: objCoverageObservation,
    metadata: {
      apiName: "researchWorks",
      displayName: "researchWorks",
      pluralDisplayName: "researchWorks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchWork,
    metadata: {
      apiName: "coverageObservation",
      displayName: "coverageObservation",
      pluralDisplayName: "coverageObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "publish-evidence-artifact",
  displayName: "Publish Evidence Artifact",
  description: "Marks an evidence artifact as published and records the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    publicationStatus: reqStr(),
    provenanceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmFundingObservation = defineCreateObjectAction({
  objectType: objFundingObservation,
  apiName: "confirm-funding-observation",
  displayName: "Confirm Funding Observation",
  description: "Confirms a funding observation and sets the confirmed flag to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fundingSource: reqStr(),
    amount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyImpactClaim = defineCreateObjectAction({
  objectType: objImpactClaim,
  apiName: "verify-impact-claim",
  displayName: "Verify Impact Claim",
  description: "Marks an impact claim as verified and records the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimStatement: reqStr(),
    confidenceScore: reqDbl(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessEventObservation = defineCreateObjectAction({
  objectType: objEventObservation,
  apiName: "process-event-observation",
  displayName: "Process Event Observation",
  description: "Marks an event observation as processed and records the processing timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    eventPayload: reqStr(),
    isProcessed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceResearchLoop = defineCreateObjectAction({
  objectType: objResearchWork,
  apiName: "advance-research-loop",
  displayName: "Advance Research Loop",
  description: "Increments the research loop iteration counter and updates the last modified timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    abstractText: reqStr(),
    researchLoopIteration: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
