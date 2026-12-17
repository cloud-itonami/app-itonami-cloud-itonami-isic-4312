<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-isic-4312 — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-431-v1`
- **Display Name**: ISIC-4312 Canonical Taxonomy
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.BunruiTaikeiScheme`
- **Cross-Ontology Links (2)**: `isic4312ToRepositoryAnchor` -> `gov.RepositoryAnchor`, `isic4312ToCanonicalParent` -> `oac.BunruiTaikeiScheme`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (4)
- `Isic4312SchemeEntry` (PK: `schemeEntryId`) — Confirmed canonical scheme entry aligned to oac.BunruiTaikeiScheme (ISIC-4312).
- `Isic4312ConceptNode` (PK: `conceptNodeId`) — Deterministic classification node implementing oac.SangyoKeizaiBunrui.
- `Isic4312CrosswalkEdge` (PK: `crosswalkEdgeId`) — Deterministic typed crosswalk link connecting ISIC-4312 concepts to external registries.
- `Isic4312Receipt` (PK: `receiptId`) — Content-addressed CARv2 / B2 persistence receipt for ISIC-4312.
