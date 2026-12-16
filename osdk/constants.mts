export const REPO_FULL_NAME = "cloud-itonami/app-itonami-auth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-auth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiauth" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAuth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Auth Ontology" as const;
export const ONTOLOGY_SUMMARY = "Passkey sign-in, browser session lifecycle, and native-app OAuth PKCE authorization for the itonami app plane." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiAuthToRepositoryAnchor",
    "fromObject": "BrowserSession",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiAuthToCanonicalParent",
    "fromObject": "BrowserSession",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-auth-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BrowserSession": "entityId",
  "PasskeyCredential": "entityId",
  "SignInChallenge": "entityId",
  "NativeAppToken": "entityId",
  "RecoveryRequest": "entityId",
  "ReturnToTarget": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-passkey-assertion": {
    "objectType": "PasskeyCredential",
    "primaryKey": "entityId"
  },
  "issue-browser-session": {
    "objectType": "BrowserSession",
    "primaryKey": "entityId"
  },
  "revoke-browser-session": {
    "objectType": "BrowserSession",
    "primaryKey": "entityId"
  },
  "exchange-auth-code-pkce": {
    "objectType": "NativeAppToken",
    "primaryKey": "entityId"
  },
  "initiate-recovery-request": {
    "objectType": "RecoveryRequest",
    "primaryKey": "entityId"
  },
  "validate-return-to-target": {
    "objectType": "ReturnToTarget",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
