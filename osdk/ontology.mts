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
  description: "Common governed interface for cloud-itonami/app-itonami-auth under ADR-2608130100 and ADR-0093.",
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

export const objPasskeyCredential = defineObject({
  apiName: "PasskeyCredential",
  displayName: "Passkey Credential",
  pluralDisplayName: "Passkey Credentials",
  description: "A registered WebAuthn passkey credential bound to an itonami identity, stored in the Durable Object store.",
  primaryKeyPropertyApiName: "credentialId",
  titlePropertyApiName: "credentialId",
  implementsInterfaces: interfaceMapping,
  properties: {
    credentialId: str(),
    rawId: str(),
    keyType: str(),
    enrolledAt: ts(),
    lastUsedAt: ts(),
    cloneDetected: bool(),
    active: bool(),
    sessionId: str(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBrowserSession = defineObject({
  apiName: "BrowserSession",
  displayName: "Browser Session",
  pluralDisplayName: "Browser Sessions",
  description: "An opaque browser session issued after successful passkey verification, revocable at any time.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    revoked: bool(),
    ipAddress: str(),
    userAgent: str(),
    challengeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignInChallenge = defineObject({
  apiName: "SignInChallenge",
  displayName: "Sign-In Challenge",
  pluralDisplayName: "Sign-In Challenges",
  description: "A single-use WebAuthn challenge for passkey sign-in, stored in the Durable Object with read-your-writes guarantees.",
  primaryKeyPropertyApiName: "challengeId",
  titlePropertyApiName: "challengeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    challengeId: str(),
    expiresAt: ts(),
    consumed: bool(),
    rpIdHash: str(),
    challengeBytes: str(),
    tokenId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNativeAppToken = defineObject({
  apiName: "NativeAppToken",
  displayName: "Native App Token",
  pluralDisplayName: "Native App Tokens",
  description: "A short-lived OAuth 2.0 token issued to a native app via Authorization Code + PKCE exchange, bound to a single RFC 8707 resource.",
  primaryKeyPropertyApiName: "tokenId",
  titlePropertyApiName: "tokenId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tokenId: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    resourceUri: str(),
    revoked: bool(),
    audience: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryRequest = defineObject({
  apiName: "RecoveryRequest",
  displayName: "Recovery Request",
  pluralDisplayName: "Recovery Requests",
  description: "A delayed account recovery request per ADR-0001, which defers passkey recovery until a cooling-off period elapses.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    requestedAt: ts(),
    eligibleAt: ts(),
    status: str(),
    identityRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReturnToTarget = defineObject({
  apiName: "ReturnToTarget",
  displayName: "Return-To Target",
  pluralDisplayName: "Return-To Targets",
  description: "A validated return-to URL target for post-authentication redirect, stored as a Kotoba S-form block.",
  primaryKeyPropertyApiName: "targetId",
  titlePropertyApiName: "targetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    targetId: str(),
    url: str(),
    expiresAt: ts(),
    used: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPasskeyBelongsToSession = defineLink({
  apiName: "passkeyBelongsToSession",
  one: {
    object: objBrowserSession,
    metadata: {
      apiName: "sessionCredentials",
      displayName: "sessionCredentials",
      pluralDisplayName: "sessionCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasskeyCredential,
    metadata: {
      apiName: "sessionRecord",
      displayName: "sessionRecord",
      pluralDisplayName: "sessionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkChallengeIssuedSession = defineLink({
  apiName: "challengeIssuedSession",
  one: {
    object: objSignInChallenge,
    metadata: {
      apiName: "challengeSessions",
      displayName: "challengeSessions",
      pluralDisplayName: "challengeSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserSession,
    metadata: {
      apiName: "challengeRecord",
      displayName: "challengeRecord",
      pluralDisplayName: "challengeRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "challengeId",
});

export const linkTokenExchangeChallenge = defineLink({
  apiName: "tokenExchangeChallenge",
  one: {
    object: objNativeAppToken,
    metadata: {
      apiName: "tokenChallenges",
      displayName: "tokenChallenges",
      pluralDisplayName: "tokenChallenges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSignInChallenge,
    metadata: {
      apiName: "tokenRecord",
      displayName: "tokenRecord",
      pluralDisplayName: "tokenRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "tokenId",
});

export const linkRecoveryIdentityRef = defineLink({
  apiName: "recoveryIdentityRef",
  one: {
    object: objRecoveryRequest,
    metadata: {
      apiName: "recoveryCredentials",
      displayName: "recoveryCredentials",
      pluralDisplayName: "recoveryCredentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasskeyCredential,
    metadata: {
      apiName: "recoveryRecord",
      displayName: "recoveryRecord",
      pluralDisplayName: "recoveryRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkSessionReturnToTarget = defineLink({
  apiName: "sessionReturnToTarget",
  one: {
    object: objBrowserSession,
    metadata: {
      apiName: "sessionTargets",
      displayName: "sessionTargets",
      pluralDisplayName: "sessionTargets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnToTarget,
    metadata: {
      apiName: "sessionRecord",
      displayName: "sessionRecord",
      pluralDisplayName: "sessionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionVerifyPasskeyAssertion = defineCreateObjectAction({
  objectType: objPasskeyCredential,
  apiName: "verify-passkey-assertion",
  displayName: "Verify Passkey Assertion",
  description: "Verifies a WebAuthn assertion against the stored credential, updating lastUsedAt and clone-detection baseline.",
  status: "active",
  parameterConfiguration: {
    credentialId: reqStr(),
    rawId: reqStr(),
    keyType: reqStr(),
    enrolledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueBrowserSession = defineCreateObjectAction({
  objectType: objBrowserSession,
  apiName: "issue-browser-session",
  displayName: "Issue Browser Session",
  description: "Issues a new opaque browser session after successful passkey verification, recording IP and user-agent.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    revoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeBrowserSession = defineCreateObjectAction({
  objectType: objBrowserSession,
  apiName: "revoke-browser-session",
  displayName: "Revoke Browser Session",
  description: "Revokes an active browser session, marking it as revoked and preventing further use.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    revoked: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExchangeAuthCodePkce = defineCreateObjectAction({
  objectType: objNativeAppToken,
  apiName: "exchange-auth-code-pkce",
  displayName: "Exchange Auth Code PKCE",
  description: "Exchanges a one-minute Authorization Code with PKCE verifier for a five-minute native-app token bound to an RFC 8707 resource.",
  status: "active",
  parameterConfiguration: {
    tokenId: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    resourceUri: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRecoveryRequest = defineCreateObjectAction({
  objectType: objRecoveryRequest,
  apiName: "initiate-recovery-request",
  displayName: "Initiate Recovery Request",
  description: "Creates a delayed recovery request per ADR-0001, setting eligibleAt after the cooling-off period.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    requestedAt: reqTs(),
    eligibleAt: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateReturnToTarget = defineCreateObjectAction({
  objectType: objReturnToTarget,
  apiName: "validate-return-to-target",
  displayName: "Validate Return-To Target",
  description: "Validates and stores a return-to URL target as a Kotoba S-form block for post-authentication redirect.",
  status: "active",
  parameterConfiguration: {
    targetId: reqStr(),
    url: reqStr(),
    expiresAt: reqTs(),
    used: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
