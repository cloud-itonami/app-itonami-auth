import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace exchangeAuthCodePkce {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resourceUri: {
      displayName: 'ResourceUri';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revoked: {
      displayName: 'Revoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    tokenValue: {
      displayName: 'TokenValue';
      multiplicity: false;
      nullable: false;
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
   * Exchanges a one-minute authorization code with a PKCE verifier for a five-minute resource-bound native app token.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resourceUri: ActionParam.PrimitiveType<'string'>;

    readonly revoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tokenValue: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Exchanges a one-minute authorization code with a PKCE verifier for a five-minute resource-bound native app token.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: exchangeAuthCodePkce.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<exchangeAuthCodePkce.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Exchanges a one-minute authorization code with a PKCE verifier for a five-minute resource-bound native app token.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} resourceUri
 * @param {ActionParam.PrimitiveType<"boolean">} [revoked]
 * @param {ActionParam.PrimitiveType<"string">} tokenValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface exchangeAuthCodePkce extends ActionDefinition<exchangeAuthCodePkce.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'exchangeAuthCodePkce';
    description: 'Exchanges a one-minute authorization code with a PKCE verifier for a five-minute resource-bound native app token.';
    displayName: 'Exchange Auth Code PKCE';
    modifiedEntities: {
      NativeAppToken: {
        created: true;
        modified: false;
      };
    };
    parameters: exchangeAuthCodePkce.ParamsDefinition;
    rid: 'ri.action.exchange-auth-code-pkce';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'exchange-auth-code-pkce';

    signatures: exchangeAuthCodePkce.Signatures;
  };
  apiName: 'exchangeAuthCodePkce';
  type: 'action';
  unsanitizedApiName: 'exchange-auth-code-pkce';
  osdkMetadata: typeof $osdkMetadata;
}

export const exchangeAuthCodePkce: exchangeAuthCodePkce = {
  apiName: 'exchangeAuthCodePkce',
  type: 'action',
  unsanitizedApiName: 'exchange-auth-code-pkce',
  osdkMetadata: $osdkMetadata,
};
