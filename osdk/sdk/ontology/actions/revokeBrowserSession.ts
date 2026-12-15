import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeBrowserSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    challengeId: {
      displayName: 'ChallengeId';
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
    ipAddress: {
      displayName: 'IpAddress';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revoked: {
      displayName: 'Revoked';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sessionId: {
      displayName: 'SessionId';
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
    userAgent: {
      displayName: 'UserAgent';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Revokes an active browser session, marking it as revoked and preventing further use.
   */
  export interface Params {
    readonly challengeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly revoked: ActionParam.PrimitiveType<'boolean'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly userAgent?: ActionParam.PrimitiveType<'string'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Revokes an active browser session, marking it as revoked and preventing further use.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeBrowserSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeBrowserSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Revokes an active browser session, marking it as revoked and preventing further use.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [challengeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ipAddress]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"boolean">} revoked
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [userAgent]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeBrowserSession extends ActionDefinition<revokeBrowserSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeBrowserSession';
    description: 'Revokes an active browser session, marking it as revoked and preventing further use.';
    displayName: 'Revoke Browser Session';
    modifiedEntities: {
      BrowserSession: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeBrowserSession.ParamsDefinition;
    rid: 'ri.action.revoke-browser-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-browser-session';

    signatures: revokeBrowserSession.Signatures;
  };
  apiName: 'revokeBrowserSession';
  type: 'action';
  unsanitizedApiName: 'revoke-browser-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeBrowserSession: revokeBrowserSession = {
  apiName: 'revokeBrowserSession',
  type: 'action',
  unsanitizedApiName: 'revoke-browser-session',
  osdkMetadata: $osdkMetadata,
};
