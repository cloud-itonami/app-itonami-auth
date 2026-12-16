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

export const objBrowserSession = defineObject({
  apiName: "BrowserSession",
  displayName: "Browser Session",
  pluralDisplayName: "Browser Sessions",
  description: "An opaque session issued after successful passkey verification, bound to a browser fingerprint and subject to revocation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionToken: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    revoked: bool(),
    fingerprintHash: str(),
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

export const objPasskeyCredential = defineObject({
  apiName: "PasskeyCredential",
  displayName: "Passkey Credential",
  pluralDisplayName: "Passkey Credentials",
  description: "A WebAuthn passkey credential registered by a user, used for passwordless authentication.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    credentialId: str(),
    publicKeyBase64: str(),
    registeredAt: ts(),
    counter: int(),
    active: bool(),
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

export const objSignInChallenge = defineObject({
  apiName: "SignInChallenge",
  displayName: "Sign-In Challenge",
  pluralDisplayName: "Sign-In Challenges",
  description: "A single-use WebAuthn challenge issued to a browser, valid for one minute, consumed exactly once.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    challengeBytes: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    consumed: bool(),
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

export const objNativeAppToken = defineObject({
  apiName: "NativeAppToken",
  displayName: "Native App Token",
  pluralDisplayName: "Native App Tokens",
  description: "An RFC 8707 resource-bound token issued via Authorization Code + PKCE exchange, valid for five minutes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tokenValue: str(),
    resourceUri: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    revoked: bool(),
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

export const objRecoveryRequest = defineObject({
  apiName: "RecoveryRequest",
  displayName: "Recovery Request",
  pluralDisplayName: "Recovery Requests",
  description: "A delayed-recovery request initiated when a user cannot authenticate via passkey, subject to ADR-0001 cooldown.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    status: str(),
    requestedAt: ts(),
    cooldownUntil: ts(),
    approved: bool(),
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

export const objReturnToTarget = defineObject({
  apiName: "ReturnToTarget",
  displayName: "Return-To Target",
  pluralDisplayName: "Return-To Targets",
  description: "A validated redirect target for post-authentication flow, used by the return-to module.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetUrl: str(),
    validatedAt: ts(),
    isValid: bool(),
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

export const linkSessionBelongsToCredential = defineLink({
  apiName: "sessionBelongsToCredential",
  one: {
    object: objBrowserSession,
    metadata: {
      apiName: "credentials",
      displayName: "credentials",
      pluralDisplayName: "credentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasskeyCredential,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChallengeIssuedForSession = defineLink({
  apiName: "challengeIssuedForSession",
  one: {
    object: objSignInChallenge,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserSession,
    metadata: {
      apiName: "challenge",
      displayName: "challenge",
      pluralDisplayName: "challenge",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTokenDerivedFromSession = defineLink({
  apiName: "tokenDerivedFromSession",
  one: {
    object: objNativeAppToken,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserSession,
    metadata: {
      apiName: "token",
      displayName: "token",
      pluralDisplayName: "token",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRecoveryLinkedToCredential = defineLink({
  apiName: "recoveryLinkedToCredential",
  one: {
    object: objRecoveryRequest,
    metadata: {
      apiName: "credentials",
      displayName: "credentials",
      pluralDisplayName: "credentials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPasskeyCredential,
    metadata: {
      apiName: "recoveryRequest",
      displayName: "recoveryRequest",
      pluralDisplayName: "recoveryRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSessionRedirectsToTarget = defineLink({
  apiName: "sessionRedirectsToTarget",
  one: {
    object: objBrowserSession,
    metadata: {
      apiName: "targets",
      displayName: "targets",
      pluralDisplayName: "targets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReturnToTarget,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiAuthToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAuthGovernedRecords",
      displayName: "itonamiAuthGovernedRecords",
      pluralDisplayName: "itonamiAuthGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserSession,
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
  apiName: "itonamiAuthToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAuthDomainItems",
      displayName: "itonamiAuthDomainItems",
      pluralDisplayName: "itonamiAuthDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBrowserSession,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionVerifyPasskeyAssertion = defineCreateObjectAction({
  objectType: objPasskeyCredential,
  apiName: "verify-passkey-assertion",
  displayName: "Verify Passkey Assertion",
  description: "Verifies a WebAuthn assertion against the stored public key and sign counter, updating the counter and marking the credential active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    credentialId: reqStr(),
    publicKeyBase64: reqStr(),
    registeredAt: reqTs(),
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
  description: "Creates a new opaque browser session bound to the verified passkey credential and browser fingerprint hash.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionToken: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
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
  description: "Marks an existing browser session as revoked, invalidating the session token immediately.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionToken: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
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
  description: "Exchanges a one-minute authorization code with a PKCE verifier for a five-minute resource-bound native app token.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tokenValue: reqStr(),
    resourceUri: reqStr(),
    issuedAt: reqTs(),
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
  description: "Creates a delayed recovery request for a user who cannot authenticate via passkey, enforcing the ADR-0001 cooldown window.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    status: reqStr(),
    requestedAt: reqTs(),
    cooldownUntil: reqTs(),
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
  description: "Validates a redirect URL against the allowlist and marks the target as valid or invalid.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetUrl: reqStr(),
    validatedAt: reqTs(),
    isValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
