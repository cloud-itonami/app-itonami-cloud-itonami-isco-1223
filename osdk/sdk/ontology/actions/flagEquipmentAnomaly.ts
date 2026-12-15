import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEquipmentAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibrationDue: {
      displayName: 'CalibrationDue';
      multiplicity: false;
      nullable: false;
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
    equipmentName: {
      displayName: 'EquipmentName';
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
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastCheckAt: {
      displayName: 'LastCheckAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    operationalStatus: {
      displayName: 'OperationalStatus';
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
   * Mark an equipment item as degraded or offline based on robot walkthrough findings.
   */
  export interface Params {
    readonly calibrationDue: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastCheckAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly operationalStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an equipment item as degraded or offline based on robot walkthrough findings.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEquipmentAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEquipmentAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an equipment item as degraded or offline based on robot walkthrough findings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} calibrationDue
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCheckAt]
 * @param {ActionParam.PrimitiveType<"string">} operationalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagEquipmentAnomaly extends ActionDefinition<flagEquipmentAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEquipmentAnomaly';
    description: 'Mark an equipment item as degraded or offline based on robot walkthrough findings.';
    displayName: 'Flag Equipment Anomaly';
    modifiedEntities: {
      LabEquipment: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEquipmentAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-equipment-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-equipment-anomaly';

    signatures: flagEquipmentAnomaly.Signatures;
  };
  apiName: 'flagEquipmentAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-equipment-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEquipmentAnomaly: flagEquipmentAnomaly = {
  apiName: 'flagEquipmentAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-equipment-anomaly',
  osdkMetadata: $osdkMetadata,
};
