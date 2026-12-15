import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PasskeyCredential } from './PasskeyCredential.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace RecoveryRequest {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'eligibleAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'identityRef'
    | 'requestedAt'
    | 'requestId'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly recoveryCredentials: PasskeyCredential.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EligibleAt'
     */
    readonly eligibleAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentityRef'
     */
    readonly identityRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestedAt'
     */
    readonly requestedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RecoveryRequest, RecoveryRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecoveryRequest.Props = keyof RecoveryRequest.Props,
  > = $Osdk.Instance<RecoveryRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RecoveryRequest.Props = keyof RecoveryRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RecoveryRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RecoveryRequest';
  primaryKeyApiName: 'requestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RecoveryRequest.ObjectSet;
    props: RecoveryRequest.Props;
    linksType: RecoveryRequest.Links;
    strictProps: RecoveryRequest.StrictProps;
    requiredProps: 'requestId';
    apiName: 'RecoveryRequest';
    description: 'A delayed account recovery request per ADR-0001, which defers passkey recovery until a cooling-off period elapses.';
    displayName: 'Recovery Request';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      recoveryCredentials: $ObjectMetadata.Link<PasskeyCredential, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'requestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EligibleAt'
       */
      eligibleAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentityRef'
       */
      identityRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestedAt'
       */
      requestedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RecoveryRequest';
    status: 'ACTIVE';
    titleProperty: 'requestId';
    type: 'object';
    visibility: undefined;
  };
}

export const RecoveryRequest = {
  type: 'object',
  apiName: 'RecoveryRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'requestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RecoveryRequest',
  },
} satisfies RecoveryRequest & { internalDoNotUseMetadata: { rid: string } } as RecoveryRequest;
