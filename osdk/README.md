<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-auth — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-auth-v1`
- **Display Name**: Itonami Auth Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAuthToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAuthToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BrowserSession` (PK: `entityId`) — An opaque session issued after successful passkey verification, bound to a browser fingerprint and subject to revocation.
- `PasskeyCredential` (PK: `entityId`) — A WebAuthn passkey credential registered by a user, used for passwordless authentication.
- `SignInChallenge` (PK: `entityId`) — A single-use WebAuthn challenge issued to a browser, valid for one minute, consumed exactly once.
- `NativeAppToken` (PK: `entityId`) — An RFC 8707 resource-bound token issued via Authorization Code + PKCE exchange, valid for five minutes.
- `RecoveryRequest` (PK: `entityId`) — A delayed-recovery request initiated when a user cannot authenticate via passkey, subject to ADR-0001 cooldown.
- `ReturnToTarget` (PK: `entityId`) — A validated redirect target for post-authentication flow, used by the return-to module.
