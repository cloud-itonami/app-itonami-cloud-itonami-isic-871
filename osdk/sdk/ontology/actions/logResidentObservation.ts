import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logResidentObservation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activityLevel: {
      displayName: 'ActivityLevel';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hygieneStatus: {
      displayName: 'HygieneStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    logDate: {
      displayName: 'LogDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    loggedByStaffId: {
      displayName: 'LoggedByStaffId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    mealStatus: {
      displayName: 'MealStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    moodObservation: {
      displayName: 'MoodObservation';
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
   * Creates a new routine daily observation log entry for a resident covering meals, mood, activity, and hygiene. Strictly non-clinical.
   */
  export interface Params {
    readonly activityLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hygieneStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly logDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly loggedByStaffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly mealStatus: ActionParam.PrimitiveType<'string'>;

    readonly moodObservation: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new routine daily observation log entry for a resident covering meals, mood, activity, and hygiene. Strictly non-clinical.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logResidentObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logResidentObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new routine daily observation log entry for a resident covering meals, mood, activity, and hygiene. Strictly non-clinical.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [activityLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hygieneStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} logDate
 * @param {ActionParam.PrimitiveType<"string">} [loggedByStaffId]
 * @param {ActionParam.PrimitiveType<"string">} mealStatus
 * @param {ActionParam.PrimitiveType<"string">} moodObservation
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logResidentObservation extends ActionDefinition<logResidentObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logResidentObservation';
    description: 'Creates a new routine daily observation log entry for a resident covering meals, mood, activity, and hygiene. Strictly non-clinical.';
    displayName: 'Log Resident Observation';
    modifiedEntities: {
      DailyObservationLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logResidentObservation.ParamsDefinition;
    rid: 'ri.action.log-resident-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-resident-observation';

    signatures: logResidentObservation.Signatures;
  };
  apiName: 'logResidentObservation';
  type: 'action';
  unsanitizedApiName: 'log-resident-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logResidentObservation: logResidentObservation = {
  apiName: 'logResidentObservation',
  type: 'action',
  unsanitizedApiName: 'log-resident-observation',
  osdkMetadata: $osdkMetadata,
};
