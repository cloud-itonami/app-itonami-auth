export const REPO_FULL_NAME = "cloud-itonami/app-itonami-auth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-auth-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiauth" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAuth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami App Auth Ontology" as const;
export const ONTOLOGY_SUMMARY = "Passkey sign-in, session lifecycle, and native-app OAuth PKCE authorization for the itonami app plane, modeled as a Cloudflare Worker ontology with Durable Object-backed state." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-auth-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PasskeyCredential": "credentialId",
  "BrowserSession": "sessionId",
  "SignInChallenge": "challengeId",
  "NativeAppToken": "tokenId",
  "RecoveryRequest": "requestId",
  "ReturnToTarget": "targetId"
} as const;
export const ACTION_BINDINGS = {
  "verify-passkey-assertion": {
    "objectType": "PasskeyCredential",
    "primaryKey": "credentialId"
  },
  "issue-browser-session": {
    "objectType": "BrowserSession",
    "primaryKey": "sessionId"
  },
  "revoke-browser-session": {
    "objectType": "BrowserSession",
    "primaryKey": "sessionId"
  },
  "exchange-auth-code-pkce": {
    "objectType": "NativeAppToken",
    "primaryKey": "tokenId"
  },
  "initiate-recovery-request": {
    "objectType": "RecoveryRequest",
    "primaryKey": "requestId"
  },
  "validate-return-to-target": {
    "objectType": "ReturnToTarget",
    "primaryKey": "targetId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
