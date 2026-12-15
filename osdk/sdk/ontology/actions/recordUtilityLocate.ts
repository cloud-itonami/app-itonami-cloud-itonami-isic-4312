import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordUtilityLocate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clearanceStatus: {
      displayName: 'ClearanceStatus';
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
    depthMeters: {
      displayName: 'DepthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    surveyedAt: {
      displayName: 'SurveyedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    surveyorId: {
      displayName: 'SurveyorId';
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
    utilityType: {
      displayName: 'UtilityType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Record the results of an underground utility detection survey performed by a licensed surveyor.
   */
  export interface Params {
    readonly clearanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depthMeters: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly surveyedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly surveyorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly utilityType: ActionParam.PrimitiveType<'string'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the results of an underground utility detection survey performed by a licensed surveyor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordUtilityLocate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordUtilityLocate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the results of an underground utility detection survey performed by a licensed surveyor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} clearanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} depthMeters
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [surveyedAt]
 * @param {ActionParam.PrimitiveType<"string">} [surveyorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} utilityType
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordUtilityLocate extends ActionDefinition<recordUtilityLocate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordUtilityLocate';
    description: 'Record the results of an underground utility detection survey performed by a licensed surveyor.';
    displayName: 'Record Utility Locate';
    modifiedEntities: {
      UtilityLocateRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordUtilityLocate.ParamsDefinition;
    rid: 'ri.action.record-utility-locate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-utility-locate';

    signatures: recordUtilityLocate.Signatures;
  };
  apiName: 'recordUtilityLocate';
  type: 'action';
  unsanitizedApiName: 'record-utility-locate';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordUtilityLocate: recordUtilityLocate = {
  apiName: 'recordUtilityLocate',
  type: 'action',
  unsanitizedApiName: 'record-utility-locate',
  osdkMetadata: $osdkMetadata,
};
