import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateReturnToTarget {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetId: {
      displayName: 'TargetId';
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
    url: {
      displayName: 'Url';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    used: {
      displayName: 'Used';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Validates and stores a return-to URL target as a Kotoba S-form block for post-authentication redirect.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly url: ActionParam.PrimitiveType<'string'>;

    readonly used: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates and stores a return-to URL target as a Kotoba S-form block for post-authentication redirect.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateReturnToTarget.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateReturnToTarget.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates and stores a return-to URL target as a Kotoba S-form block for post-authentication redirect.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiresAt
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"string">} targetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} url
 * @param {ActionParam.PrimitiveType<"boolean">} used
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateReturnToTarget extends ActionDefinition<validateReturnToTarget.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateReturnToTarget';
    description: 'Validates and stores a return-to URL target as a Kotoba S-form block for post-authentication redirect.';
    displayName: 'Validate Return-To Target';
    modifiedEntities: {
      ReturnToTarget: {
        created: true;
        modified: false;
      };
    };
    parameters: validateReturnToTarget.ParamsDefinition;
    rid: 'ri.action.validate-return-to-target';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-return-to-target';

    signatures: validateReturnToTarget.Signatures;
  };
  apiName: 'validateReturnToTarget';
  type: 'action';
  unsanitizedApiName: 'validate-return-to-target';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateReturnToTarget: validateReturnToTarget = {
  apiName: 'validateReturnToTarget',
  type: 'action',
  unsanitizedApiName: 'validate-return-to-target',
  osdkMetadata: $osdkMetadata,
};
