import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BrowserSession } from './BrowserSession.js';
import type { RecoveryRequest } from './RecoveryRequest.js';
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

export namespace PasskeyCredential {
  export type PropertyKeys =
    | 'active'
    | 'cloneDetected'
    | 'createdAt'
    | 'credentialId'
    | 'egressPermitted'
    | 'enrolledAt'
    | 'executionMode'
    | 'governanceStatus'
    | 'keyType'
    | 'lastUsedAt'
    | 'rawId'
    | 'requestId'
    | 'sessionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly recoveryRecord: $SingleLinkAccessor<RecoveryRequest>;
    readonly sessionRecord: $SingleLinkAccessor<BrowserSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CloneDetected'
     */
    readonly cloneDetected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CredentialId'
     */
    readonly credentialId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrolledAt'
     */
    readonly enrolledAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'KeyType'
     */
    readonly keyType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUsedAt'
     */
    readonly lastUsedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RawId'
     */
    readonly rawId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequestId'
     */
    readonly requestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PasskeyCredential, PasskeyCredential.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PasskeyCredential.Props = keyof PasskeyCredential.Props,
  > = $Osdk.Instance<PasskeyCredential, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PasskeyCredential.Props = keyof PasskeyCredential.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PasskeyCredential extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PasskeyCredential';
  primaryKeyApiName: 'credentialId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PasskeyCredential.ObjectSet;
    props: PasskeyCredential.Props;
    linksType: PasskeyCredential.Links;
    strictProps: PasskeyCredential.StrictProps;
    requiredProps: 'credentialId';
    apiName: 'PasskeyCredential';
    description: 'A registered WebAuthn passkey credential bound to an itonami identity, stored in the Durable Object store.';
    displayName: 'Passkey Credential';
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
      recoveryRecord: $ObjectMetadata.Link<RecoveryRequest, false>;
      sessionRecord: $ObjectMetadata.Link<BrowserSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'credentialId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CloneDetected'
       */
      cloneDetected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CredentialId'
       */
      credentialId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrolledAt'
       */
      enrolledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'KeyType'
       */
      keyType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUsedAt'
       */
      lastUsedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RawId'
       */
      rawId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequestId'
       */
      requestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.PasskeyCredential';
    status: 'ACTIVE';
    titleProperty: 'credentialId';
    type: 'object';
    visibility: undefined;
  };
}

export const PasskeyCredential = {
  type: 'object',
  apiName: 'PasskeyCredential',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'credentialId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PasskeyCredential',
  },
} satisfies PasskeyCredential & { internalDoNotUseMetadata: { rid: string } } as PasskeyCredential;
