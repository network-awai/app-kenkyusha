import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objResearchWork = defineObject({
  apiName: "ResearchWork",
  displayName: "Research Work",
  pluralDisplayName: "Research Works",
  description: "A unit of scholarly investigation tracked through the Kenkyusha research loop, encompassing scope, methodology, and current phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    researchPhase: str(),
    methodology: str(),
    startedAt: ts(),
    completedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceArtifact = defineObject({
  apiName: "EvidenceArtifact",
  displayName: "Evidence Artifact",
  pluralDisplayName: "Evidence Artifacts",
  description: "A published evidence artifact (WASM, EDN, or JSON-LD) bound to a research work, carrying a validation digest and publication provenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactUri: str(),
    publishedAt: ts(),
    artifactFormat: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFundingObservation = defineObject({
  apiName: "FundingObservation",
  displayName: "Funding Observation",
  pluralDisplayName: "Funding Observations",
  description: "An observation record capturing funding events, allocations, and disbursements tied to a research work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fundingSource: str(),
    amount: dbl(),
    currency: str(),
    observedAt: ts(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImpactClaim = defineObject({
  apiName: "ImpactClaim",
  displayName: "Impact Claim",
  pluralDisplayName: "Impact Claims",
  description: "A claim about the societal or scientific impact of a research work, subject to verification against evidence artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimStatement: str(),
    impactMetric: dbl(),
    verificationStatus: str(),
    claimedAt: ts(),
    verifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEventObservation = defineObject({
  apiName: "EventObservation",
  displayName: "Event Observation",
  pluralDisplayName: "Event Observations",
  description: "A captured event within the research loop lifecycle, used to trigger state transitions and audit trails.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    payloadDigest: str(),
    occurredAt: ts(),
    isProcessed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoverageObservation = defineObject({
  apiName: "CoverageObservation",
  displayName: "Coverage Observation",
  pluralDisplayName: "Coverage Observations",
  description: "An observation measuring the completeness and coverage of data collection or analysis within a research work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    coverageRatio: dbl(),
    dataSourcesCount: int(),
    observedAt: ts(),
    isAdequate: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkResearchWorkHasEvidenceArtifact = defineLink({
  apiName: "researchWorkHasEvidenceArtifact",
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

export const linkResearchWorkHasFundingObservation = defineLink({
  apiName: "researchWorkHasFundingObservation",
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

export const linkResearchWorkHasImpactClaim = defineLink({
  apiName: "researchWorkHasImpactClaim",
  one: {
    object: objResearchWork,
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
      apiName: "researchWork",
      displayName: "researchWork",
      pluralDisplayName: "researchWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceArtifactSupportsImpactClaim = defineLink({
  apiName: "evidenceArtifactSupportsImpactClaim",
  one: {
    object: objEvidenceArtifact,
    metadata: {
      apiName: "supportedImpactClaims",
      displayName: "supportedImpactClaims",
      pluralDisplayName: "supportedImpactClaims",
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

export const linkResearchWorkHasEventObservation = defineLink({
  apiName: "researchWorkHasEventObservation",
  one: {
    object: objResearchWork,
    metadata: {
      apiName: "eventObservations",
      displayName: "eventObservations",
      pluralDisplayName: "eventObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventObservation,
    metadata: {
      apiName: "researchWork",
      displayName: "researchWork",
      pluralDisplayName: "researchWork",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kenkyushaResearchEvidenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kenkyushaResearchEvidenceGovernedRecords",
      displayName: "kenkyushaResearchEvidenceGovernedRecords",
      pluralDisplayName: "kenkyushaResearchEvidenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchWork,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kenkyushaResearchEvidenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kenkyushaResearchEvidenceDomainItems",
      displayName: "kenkyushaResearchEvidenceDomainItems",
      pluralDisplayName: "kenkyushaResearchEvidenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objResearchWork,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdvanceResearchLoop = defineCreateObjectAction({
  objectType: objResearchWork,
  apiName: "advance-research-loop",
  displayName: "Advance Research Loop",
  description: "Transitions a research work to the next phase in the research loop (ideation → collection → analysis → publication).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    researchPhase: reqStr(),
    methodology: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishEvidenceArtifact = defineCreateObjectAction({
  objectType: objEvidenceArtifact,
  apiName: "publish-evidence-artifact",
  displayName: "Publish Evidence Artifact",
  description: "Publishes an evidence artifact with validation digest computation and egress policy enforcement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactUri: reqStr(),
    publishedAt: reqTs(),
    artifactFormat: reqStr(),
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
  description: "Marks a funding observation as confirmed, locking the amount and currency for downstream impact analysis.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fundingSource: reqStr(),
    amount: reqDbl(),
    currency: reqStr(),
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
  description: "Verifies an impact claim against linked evidence artifacts, updating verification status and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimStatement: reqStr(),
    impactMetric: reqDbl(),
    verificationStatus: reqStr(),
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
  description: "Processes a captured event observation through the pipeline, triggering state transitions and audit logging.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    payloadDigest: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
