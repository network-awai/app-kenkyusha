import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace processEventObservation {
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
    eventPayload: {
      displayName: 'EventPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventType: {
      displayName: 'EventType';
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
    isProcessed: {
      displayName: 'IsProcessed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    observationSource: {
      displayName: 'ObservationSource';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    processedAt: {
      displayName: 'ProcessedAt';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks an event observation as processed and records the processing timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventPayload: ActionParam.PrimitiveType<'string'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isProcessed: ActionParam.PrimitiveType<'boolean'>;

    readonly observationSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly processedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an event observation as processed and records the processing timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: processEventObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<processEventObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an event observation as processed and records the processing timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventPayload
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isProcessed
 * @param {ActionParam.PrimitiveType<"string">} [observationSource]
 * @param {ActionParam.PrimitiveType<"timestamp">} [processedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface processEventObservation extends ActionDefinition<processEventObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'processEventObservation';
    description: 'Marks an event observation as processed and records the processing timestamp.';
    displayName: 'Process Event Observation';
    modifiedEntities: {
      EventObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: processEventObservation.ParamsDefinition;
    rid: 'ri.action.process-event-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'process-event-observation';

    signatures: processEventObservation.Signatures;
  };
  apiName: 'processEventObservation';
  type: 'action';
  unsanitizedApiName: 'process-event-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const processEventObservation: processEventObservation = {
  apiName: 'processEventObservation',
  type: 'action',
  unsanitizedApiName: 'process-event-observation',
  osdkMetadata: $osdkMetadata,
};
