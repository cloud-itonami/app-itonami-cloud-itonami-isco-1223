import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateRobotWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anomaliesDetected: {
      displayName: 'AnomaliesDetected';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    equipmentCheckedCount: {
      displayName: 'EquipmentCheckedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isAutonomous: {
      displayName: 'IsAutonomous';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionEnd: {
      displayName: 'SessionEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sessionStart: {
      displayName: 'SessionStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Dispatch the lab-walkthrough robot to perform an autonomous equipment-status check and evidence capture session.
   */
  export interface Params {
    readonly anomaliesDetected?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentCheckedCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAutonomous?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly sessionStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch the lab-walkthrough robot to perform an autonomous equipment-status check and evidence capture session.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateRobotWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateRobotWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch the lab-walkthrough robot to perform an autonomous equipment-status check and evidence capture session.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [anomaliesDetected]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} equipmentCheckedCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAutonomous]
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} sessionStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateRobotWalkthrough extends ActionDefinition<initiateRobotWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateRobotWalkthrough';
    description: 'Dispatch the lab-walkthrough robot to perform an autonomous equipment-status check and evidence capture session.';
    displayName: 'Initiate Robot Walkthrough';
    modifiedEntities: {
      RobotWalkthrough: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateRobotWalkthrough.ParamsDefinition;
    rid: 'ri.action.initiate-robot-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-robot-walkthrough';

    signatures: initiateRobotWalkthrough.Signatures;
  };
  apiName: 'initiateRobotWalkthrough';
  type: 'action';
  unsanitizedApiName: 'initiate-robot-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateRobotWalkthrough: initiateRobotWalkthrough = {
  apiName: 'initiateRobotWalkthrough',
  type: 'action',
  unsanitizedApiName: 'initiate-robot-walkthrough',
  osdkMetadata: $osdkMetadata,
};
