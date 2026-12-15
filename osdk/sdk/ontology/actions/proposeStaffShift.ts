import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeStaffShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalTimestamp: {
      displayName: 'ApprovalTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedEndDate: {
      displayName: 'ProposedEndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedStaffId: {
      displayName: 'ProposedStaffId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedStartDate: {
      displayName: 'ProposedStartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftRole: {
      displayName: 'ShiftRole';
      multiplicity: false;
      nullable: true;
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
   * Creates a shift proposal for human supervisor review. Proposal-only; finalization is performed by human shift supervisors.
   */
  export interface Params {
    readonly approvalTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedEndDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedStaffId: ActionParam.PrimitiveType<'string'>;

    readonly proposedStartDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftRole?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a shift proposal for human supervisor review. Proposal-only; finalization is performed by human shift supervisors.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeStaffShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeStaffShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a shift proposal for human supervisor review. Proposal-only; finalization is performed by human shift supervisors.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedEndDate
 * @param {ActionParam.PrimitiveType<"string">} proposedStaffId
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedStartDate
 * @param {ActionParam.PrimitiveType<"string">} [shiftRole]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeStaffShift extends ActionDefinition<proposeStaffShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeStaffShift';
    description: 'Creates a shift proposal for human supervisor review. Proposal-only; finalization is performed by human shift supervisors.';
    displayName: 'Propose Staff Shift';
    modifiedEntities: {
      ShiftProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeStaffShift.ParamsDefinition;
    rid: 'ri.action.propose-staff-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-staff-shift';

    signatures: proposeStaffShift.Signatures;
  };
  apiName: 'proposeStaffShift';
  type: 'action';
  unsanitizedApiName: 'propose-staff-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeStaffShift: proposeStaffShift = {
  apiName: 'proposeStaffShift',
  type: 'action',
  unsanitizedApiName: 'propose-staff-shift',
  osdkMetadata: $osdkMetadata,
};
