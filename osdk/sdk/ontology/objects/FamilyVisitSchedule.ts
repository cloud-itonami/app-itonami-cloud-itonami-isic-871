import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ResidentRecord } from './ResidentRecord.js';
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

export namespace FamilyVisitSchedule {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'expectedDurationMinutes'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'updatedAt'
    | 'validationDigest'
    | 'visitDate'
    | 'visitorName'
    | 'visitPurpose';

  export interface Links {
    readonly resident: $SingleLinkAccessor<ResidentRecord>;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedDurationMinutes'
     */
    readonly expectedDurationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VisitDate'
     */
    readonly visitDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VisitorName'
     */
    readonly visitorName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VisitPurpose'
     */
    readonly visitPurpose: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FamilyVisitSchedule, FamilyVisitSchedule.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FamilyVisitSchedule.Props = keyof FamilyVisitSchedule.Props,
  > = $Osdk.Instance<FamilyVisitSchedule, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FamilyVisitSchedule.Props = keyof FamilyVisitSchedule.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FamilyVisitSchedule extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FamilyVisitSchedule';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FamilyVisitSchedule.ObjectSet;
    props: FamilyVisitSchedule.Props;
    linksType: FamilyVisitSchedule.Links;
    strictProps: FamilyVisitSchedule.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FamilyVisitSchedule';
    description: 'Coordination record for scheduling family or guardian visits to the facility.';
    displayName: 'Family Visit Schedule';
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
      resident: $ObjectMetadata.Link<ResidentRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedDurationMinutes'
       */
      expectedDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VisitDate'
       */
      visitDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VisitorName'
       */
      visitorName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VisitPurpose'
       */
      visitPurpose: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FamilyVisitSchedule';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FamilyVisitSchedule = {
  type: 'object',
  apiName: 'FamilyVisitSchedule',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FamilyVisitSchedule',
  },
} satisfies FamilyVisitSchedule & { internalDoNotUseMetadata: { rid: string } } as FamilyVisitSchedule;
