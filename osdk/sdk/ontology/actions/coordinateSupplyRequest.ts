import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateSupplyRequest {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requestedByStaffId: {
      displayName: 'RequestedByStaffId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplyCategory: {
      displayName: 'SupplyCategory';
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
   * Initiates a non-medication consumable supply request. Validates that no pharmaceuticals, medical devices, or clinical supplies are included.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly quantity?: ActionParam.PrimitiveType<'integer'> | null;

    readonly requestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly requestedByStaffId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplyCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a non-medication consumable supply request. Validates that no pharmaceuticals, medical devices, or clinical supplies are included.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateSupplyRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateSupplyRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a non-medication consumable supply request. Validates that no pharmaceuticals, medical devices, or clinical supplies are included.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"integer">} [quantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} requestDate
 * @param {ActionParam.PrimitiveType<"string">} [requestedByStaffId]
 * @param {ActionParam.PrimitiveType<"string">} supplyCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateSupplyRequest extends ActionDefinition<coordinateSupplyRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateSupplyRequest';
    description: 'Initiates a non-medication consumable supply request. Validates that no pharmaceuticals, medical devices, or clinical supplies are included.';
    displayName: 'Coordinate Supply Request';
    modifiedEntities: {
      SupplyRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateSupplyRequest.ParamsDefinition;
    rid: 'ri.action.coordinate-supply-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-supply-request';

    signatures: coordinateSupplyRequest.Signatures;
  };
  apiName: 'coordinateSupplyRequest';
  type: 'action';
  unsanitizedApiName: 'coordinate-supply-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateSupplyRequest: coordinateSupplyRequest = {
  apiName: 'coordinateSupplyRequest',
  type: 'action',
  unsanitizedApiName: 'coordinate-supply-request',
  osdkMetadata: $osdkMetadata,
};
