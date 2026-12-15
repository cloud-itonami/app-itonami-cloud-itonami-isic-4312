import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitExcavationProposal {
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
    equipmentType: {
      displayName: 'EquipmentType';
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
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    proposedAreaSquareMeters: {
      displayName: 'ProposedAreaSquareMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    proposedDepthMeters: {
      displayName: 'ProposedDepthMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    utilityClearanceConfirmed: {
      displayName: 'UtilityClearanceConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Submit a new excavation or earth-moving proposal for governor review. Proposal-only; no equipment dispatch authority.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly proposedAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly proposedDepthMeters: ActionParam.PrimitiveType<'double'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly utilityClearanceConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a new excavation or earth-moving proposal for governor review. Proposal-only; no equipment dispatch authority.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitExcavationProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitExcavationProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a new excavation or earth-moving proposal for governor review. Proposal-only; no equipment dispatch authority.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"double">} proposedAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"double">} proposedDepthMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [utilityClearanceConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitExcavationProposal extends ActionDefinition<submitExcavationProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitExcavationProposal';
    description: 'Submit a new excavation or earth-moving proposal for governor review. Proposal-only; no equipment dispatch authority.';
    displayName: 'Submit Excavation Proposal';
    modifiedEntities: {
      ExcavationProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitExcavationProposal.ParamsDefinition;
    rid: 'ri.action.submit-excavation-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-excavation-proposal';

    signatures: submitExcavationProposal.Signatures;
  };
  apiName: 'submitExcavationProposal';
  type: 'action';
  unsanitizedApiName: 'submit-excavation-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitExcavationProposal: submitExcavationProposal = {
  apiName: 'submitExcavationProposal',
  type: 'action',
  unsanitizedApiName: 'submit-excavation-proposal',
  osdkMetadata: $osdkMetadata,
};
