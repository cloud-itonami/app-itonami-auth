import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SignInChallenge } from './SignInChallenge.js';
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

export namespace NativeAppToken {
  export type PropertyKeys =
    | 'audience'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'issuedAt'
    | 'resourceUri'
    | 'revoked'
    | 'tokenId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly tokenChallenges: SignInChallenge.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Audience'
     */
    readonly audience: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuedAt'
     */
    readonly issuedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResourceUri'
     */
    readonly resourceUri: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Revoked'
     */
    readonly revoked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenId'
     */
    readonly tokenId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<NativeAppToken, NativeAppToken.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NativeAppToken.Props = keyof NativeAppToken.Props,
  > = $Osdk.Instance<NativeAppToken, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof NativeAppToken.Props = keyof NativeAppToken.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface NativeAppToken extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'NativeAppToken';
  primaryKeyApiName: 'tokenId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: NativeAppToken.ObjectSet;
    props: NativeAppToken.Props;
    linksType: NativeAppToken.Links;
    strictProps: NativeAppToken.StrictProps;
    requiredProps: 'tokenId';
    apiName: 'NativeAppToken';
    description: 'A short-lived OAuth 2.0 token issued to a native app via Authorization Code + PKCE exchange, bound to a single RFC 8707 resource.';
    displayName: 'Native App Token';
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
      tokenChallenges: $ObjectMetadata.Link<SignInChallenge, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tokenId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Audience'
       */
      audience: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuedAt'
       */
      issuedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResourceUri'
       */
      resourceUri: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Revoked'
       */
      revoked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenId'
       */
      tokenId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.NativeAppToken';
    status: 'ACTIVE';
    titleProperty: 'tokenId';
    type: 'object';
    visibility: undefined;
  };
}

export const NativeAppToken = {
  type: 'object',
  apiName: 'NativeAppToken',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tokenId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.NativeAppToken',
  },
} satisfies NativeAppToken & { internalDoNotUseMetadata: { rid: string } } as NativeAppToken;
