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
    audience: {
      displayName: 'Audience';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: false;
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
    tokenId: {
      displayName: 'TokenId';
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
   * Exchanges a one-minute Authorization Code with PKCE verifier for a five-minute native-app token bound to an RFC 8707 resource.
   */
  export interface Params {
    readonly audience?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly resourceUri: ActionParam.PrimitiveType<'string'>;

    readonly revoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly tokenId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Exchanges a one-minute Authorization Code with PKCE verifier for a five-minute native-app token bound to an RFC 8707 resource.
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
 * Exchanges a one-minute Authorization Code with PKCE verifier for a five-minute native-app token bound to an RFC 8707 resource.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [audience]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} resourceUri
 * @param {ActionParam.PrimitiveType<"boolean">} [revoked]
 * @param {ActionParam.PrimitiveType<"string">} tokenId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface exchangeAuthCodePkce extends ActionDefinition<exchangeAuthCodePkce.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'exchangeAuthCodePkce';
    description: 'Exchanges a one-minute Authorization Code with PKCE verifier for a five-minute native-app token bound to an RFC 8707 resource.';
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
