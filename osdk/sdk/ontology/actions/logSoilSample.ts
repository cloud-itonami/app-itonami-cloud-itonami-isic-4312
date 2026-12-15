import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSoilSample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    contaminationFlag: {
      displayName: 'ContaminationFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    labReportRef: {
      displayName: 'LabReportRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleType: {
      displayName: 'SampleType';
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
   * Log a geotechnical sample (core, borehole, or bulk) with optional contamination flag.
   */
  export interface Params {
    readonly collectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly contaminationFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly depthMeters: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly labReportRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a geotechnical sample (core, borehole, or bulk) with optional contamination flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSoilSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSoilSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a geotechnical sample (core, borehole, or bulk) with optional contamination flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [collectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} contaminationFlag
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} depthMeters
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [labReportRef]
 * @param {ActionParam.PrimitiveType<"string">} sampleType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSoilSample extends ActionDefinition<logSoilSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSoilSample';
    description: 'Log a geotechnical sample (core, borehole, or bulk) with optional contamination flag.';
    displayName: 'Log Soil Sample';
    modifiedEntities: {
      SoilSampleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logSoilSample.ParamsDefinition;
    rid: 'ri.action.log-soil-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-soil-sample';

    signatures: logSoilSample.Signatures;
  };
  apiName: 'logSoilSample';
  type: 'action';
  unsanitizedApiName: 'log-soil-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSoilSample: logSoilSample = {
  apiName: 'logSoilSample',
  type: 'action',
  unsanitizedApiName: 'log-soil-sample',
  osdkMetadata: $osdkMetadata,
};
