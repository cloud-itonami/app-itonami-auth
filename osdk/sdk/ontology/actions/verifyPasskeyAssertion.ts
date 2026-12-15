import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyPasskeyAssertion {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    cloneDetected: {
      displayName: 'CloneDetected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    credentialId: {
      displayName: 'CredentialId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrolledAt: {
      displayName: 'EnrolledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    keyType: {
      displayName: 'KeyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUsedAt: {
      displayName: 'LastUsedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rawId: {
      displayName: 'RawId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Verifies a WebAuthn assertion against the stored credential, updating lastUsedAt and clone-detection baseline.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly cloneDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly credentialId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrolledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly keyType: ActionParam.PrimitiveType<'string'>;

    readonly lastUsedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rawId: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies a WebAuthn assertion against the stored credential, updating lastUsedAt and clone-detection baseline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyPasskeyAssertion.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyPasskeyAssertion.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies a WebAuthn assertion against the stored credential, updating lastUsedAt and clone-detection baseline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"boolean">} [cloneDetected]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} credentialId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrolledAt
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} keyType
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUsedAt]
 * @param {ActionParam.PrimitiveType<"string">} rawId
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyPasskeyAssertion extends ActionDefinition<verifyPasskeyAssertion.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyPasskeyAssertion';
    description: 'Verifies a WebAuthn assertion against the stored credential, updating lastUsedAt and clone-detection baseline.';
    displayName: 'Verify Passkey Assertion';
    modifiedEntities: {
      PasskeyCredential: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyPasskeyAssertion.ParamsDefinition;
    rid: 'ri.action.verify-passkey-assertion';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-passkey-assertion';

    signatures: verifyPasskeyAssertion.Signatures;
  };
  apiName: 'verifyPasskeyAssertion';
  type: 'action';
  unsanitizedApiName: 'verify-passkey-assertion';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyPasskeyAssertion: verifyPasskeyAssertion = {
  apiName: 'verifyPasskeyAssertion',
  type: 'action',
  unsanitizedApiName: 'verify-passkey-assertion',
  osdkMetadata: $osdkMetadata,
};
