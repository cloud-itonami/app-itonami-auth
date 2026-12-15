import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BrowserSession } from './BrowserSession.js';
import type { NativeAppToken } from './NativeAppToken.js';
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

export namespace SignInChallenge {
  export type PropertyKeys =
    | 'challengeBytes'
    | 'challengeId'
    | 'consumed'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'rpIdHash'
    | 'tokenId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly challengeSessions: BrowserSession.ObjectSet;
    readonly tokenRecord: $SingleLinkAccessor<NativeAppToken>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChallengeBytes'
     */
    readonly challengeBytes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChallengeId'
     */
    readonly challengeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Consumed'
     */
    readonly consumed: $PropType['boolean'] | undefined;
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
     *   display name: 'RpIdHash'
     */
    readonly rpIdHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TokenId'
     */
    readonly tokenId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SignInChallenge, SignInChallenge.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SignInChallenge.Props = keyof SignInChallenge.Props,
  > = $Osdk.Instance<SignInChallenge, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SignInChallenge.Props = keyof SignInChallenge.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SignInChallenge extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SignInChallenge';
  primaryKeyApiName: 'challengeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SignInChallenge.ObjectSet;
    props: SignInChallenge.Props;
    linksType: SignInChallenge.Links;
    strictProps: SignInChallenge.StrictProps;
    requiredProps: 'challengeId';
    apiName: 'SignInChallenge';
    description: 'A single-use WebAuthn challenge for passkey sign-in, stored in the Durable Object with read-your-writes guarantees.';
    displayName: 'Sign-In Challenge';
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
      challengeSessions: $ObjectMetadata.Link<BrowserSession, true>;
      tokenRecord: $ObjectMetadata.Link<NativeAppToken, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'challengeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChallengeBytes'
       */
      challengeBytes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChallengeId'
       */
      challengeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Consumed'
       */
      consumed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RpIdHash'
       */
      rpIdHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TokenId'
       */
      tokenId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SignInChallenge';
    status: 'ACTIVE';
    titleProperty: 'challengeId';
    type: 'object';
    visibility: undefined;
  };
}

export const SignInChallenge = {
  type: 'object',
  apiName: 'SignInChallenge',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'challengeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SignInChallenge',
  },
} satisfies SignInChallenge & { internalDoNotUseMetadata: { rid: string } } as SignInChallenge;
