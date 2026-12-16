<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-kenkyusha — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-kenkyusha-v1`
- **Display Name**: Kenkyusha Research Evidence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kenkyushaResearchEvidenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kenkyushaResearchEvidenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ResearchWork` (PK: `entityId`) — A unit of scholarly investigation tracked through the Kenkyusha research loop, encompassing scope, methodology, and current phase.
- `EvidenceArtifact` (PK: `entityId`) — A published evidence artifact (WASM, EDN, or JSON-LD) bound to a research work, carrying a validation digest and publication provenance.
- `FundingObservation` (PK: `entityId`) — An observation record capturing funding events, allocations, and disbursements tied to a research work.
- `ImpactClaim` (PK: `entityId`) — A claim about the societal or scientific impact of a research work, subject to verification against evidence artifacts.
- `EventObservation` (PK: `entityId`) — A captured event within the research loop lifecycle, used to trigger state transitions and audit trails.
- `CoverageObservation` (PK: `entityId`) — An observation measuring the completeness and coverage of data collection or analysis within a research work.
