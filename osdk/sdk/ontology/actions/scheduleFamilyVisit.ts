import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleFamilyVisit {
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
    expectedDurationMinutes: {
      displayName: 'ExpectedDurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    visitDate: {
      displayName: 'VisitDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    visitorName: {
      displayName: 'VisitorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    visitPurpose: {
      displayName: 'VisitPurpose';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Proposes a new family or guardian visit schedule for a resident. Coordination only; no clinical decisions.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedDurationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly visitDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly visitorName: ActionParam.PrimitiveType<'string'>;

    readonly visitPurpose: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Proposes a new family or guardian visit schedule for a resident. Coordination only; no clinical decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleFamilyVisit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleFamilyVisit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Proposes a new family or guardian visit schedule for a resident. Coordination only; no clinical decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [expectedDurationMinutes]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} visitDate
 * @param {ActionParam.PrimitiveType<"string">} visitorName
 * @param {ActionParam.PrimitiveType<"string">} visitPurpose
 */
export interface scheduleFamilyVisit extends ActionDefinition<scheduleFamilyVisit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleFamilyVisit';
    description: 'Proposes a new family or guardian visit schedule for a resident. Coordination only; no clinical decisions.';
    displayName: 'Schedule Family Visit';
    modifiedEntities: {
      FamilyVisitSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleFamilyVisit.ParamsDefinition;
    rid: 'ri.action.schedule-family-visit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-family-visit';

    signatures: scheduleFamilyVisit.Signatures;
  };
  apiName: 'scheduleFamilyVisit';
  type: 'action';
  unsanitizedApiName: 'schedule-family-visit';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleFamilyVisit: scheduleFamilyVisit = {
  apiName: 'scheduleFamilyVisit',
  type: 'action',
  unsanitizedApiName: 'schedule-family-visit',
  osdkMetadata: $osdkMetadata,
};
