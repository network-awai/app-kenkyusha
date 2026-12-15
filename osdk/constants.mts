export const REPO_FULL_NAME = "network-awai/app-kenkyusha" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-kenkyusha-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.kenkyushaevidencegraph" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppKenkyusha" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kenkyusha Evidence Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking research evidence, funding observations, and impact claims within the Kenkyusha research loop pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kenkyusha-evidence-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResearchWork": "entityId",
  "EvidenceArtifact": "entityId",
  "FundingObservation": "entityId",
  "ImpactClaim": "entityId",
  "EventObservation": "entityId",
  "CoverageObservation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-evidence-artifact": {
    "objectType": "EvidenceArtifact",
    "primaryKey": "entityId"
  },
  "confirm-funding-observation": {
    "objectType": "FundingObservation",
    "primaryKey": "entityId"
  },
  "verify-impact-claim": {
    "objectType": "ImpactClaim",
    "primaryKey": "entityId"
  },
  "process-event-observation": {
    "objectType": "EventObservation",
    "primaryKey": "entityId"
  },
  "advance-research-loop": {
    "objectType": "ResearchWork",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
