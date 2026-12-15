import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace expireSafetyProtocol {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    approvedBy: {
      displayName: 'ApprovedBy';
      multiplicity: false;
      nullable: false;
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
    isExpired: {
      displayName: 'IsExpired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    protocolName: {
      displayName: 'ProtocolName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskAssessment: {
      displayName: 'RiskAssessment';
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
   * Mark a safety protocol as expired, blocking further gated experiments under that protocol.
   */
  export interface Params {
    readonly approvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly approvedBy: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExpired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly protocolName: ActionParam.PrimitiveType<'string'>;

    readonly riskAssessment: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a safety protocol as expired, blocking further gated experiments under that protocol.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: expireSafetyProtocol.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<expireSafetyProtocol.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a safety protocol as expired, blocking further gated experiments under that protocol.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvedAt]
 * @param {ActionParam.PrimitiveType<"string">} approvedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isExpired]
 * @param {ActionParam.PrimitiveType<"string">} protocolName
 * @param {ActionParam.PrimitiveType<"string">} riskAssessment
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface expireSafetyProtocol extends ActionDefinition<expireSafetyProtocol.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'expireSafetyProtocol';
    description: 'Mark a safety protocol as expired, blocking further gated experiments under that protocol.';
    displayName: 'Expire Safety Protocol';
    modifiedEntities: {
      SafetyProtocol: {
        created: true;
        modified: false;
      };
    };
    parameters: expireSafetyProtocol.ParamsDefinition;
    rid: 'ri.action.expire-safety-protocol';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'expire-safety-protocol';

    signatures: expireSafetyProtocol.Signatures;
  };
  apiName: 'expireSafetyProtocol';
  type: 'action';
  unsanitizedApiName: 'expire-safety-protocol';
  osdkMetadata: typeof $osdkMetadata;
}

export const expireSafetyProtocol: expireSafetyProtocol = {
  apiName: 'expireSafetyProtocol',
  type: 'action',
  unsanitizedApiName: 'expire-safety-protocol',
  osdkMetadata: $osdkMetadata,
};
