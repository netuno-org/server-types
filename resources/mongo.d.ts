import {com, org} from '../types';
import MongoAccumulators from '../objects/MongoAccumulators';
import MongoAggregates from '../objects/MongoAggregates';
import MongoDatabase from '../objects/MongoDatabase';
import Values from '../objects/Values';
import MongoFilters from '../objects/MongoFilters';
import MongoIndexes from '../objects/MongoIndexes';
import MongoProjections from '../objects/MongoProjections';
import MongoSorts from '../objects/MongoSorts';
import MongoUpdates from '../objects/MongoUpdates';

/**
 * MongoDB - Client
 * 
 * Resource for MongoDB integrations.
*/
interface Mongo {
	accumulators: {
		/**
		 * A factory for defining aggregation accumulators.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().group('$customerId', _mongo.accumulators().sum('total', '$price'));
		 * ```
		 *
		 * @returns The accumulator factory.
		 */
		(): MongoAccumulators;
	}
	aggregates: {
		/**
		 * A factory for defining aggregation stages.
		 *
		 * @example
		 * ```javascript
		 * collection.aggregate(_mongo.aggregates().match(_mongo.filters().eq('status', 'Active')));
		 * ```
		 *
		 * @returns The aggregation factory.
		 */
		(): MongoAggregates;
	}
	close: {
		/**
		 * Closes the MongoDB connection.
		 *
		 * @example
		 * ```javascript
		 * _mongo.close();
		 * ```
		 *
		 */
		(): void;
	}
	countOptions: {
		/**
		 * Creates options for counting documents.
		 *
		 * @returns The count options.
		 */
		(): com.mongodb.client.model.CountOptions;
	}
	database: {
		/**
		 * Gets an instance of a MongoDB database.
		 *
		 * @example
		 * ```javascript
		 * const mongo = _mongo.init('netunoapp');
		 * cont db = mongo.database('mydb');
		 * 
		 * ```
		 *
		 * @param name - The database name.
		 * @returns The MongoDB database instance.
		 */
		(name: string): MongoDatabase;
	}
	deleteOptions: {
		/**
		 * Creates options for delete operations.
		 *
		 * @returns The delete options.
		 */
		(): com.mongodb.client.model.DeleteOptions;
	}
	docToVal: {
		/**
		 * Converts a BSON document to a Values object.
		 *
		 * @example
		 * ```javascript
		 * const values = _mongo.docToVal(doc);
		 * ```
		 *
		 * @param doc - The BSON document to convert.
		 * @returns The resulting Values object.
		 */
		(doc: org.bson.Document): Values;
	}
	document: {
		/**
		 * Creates a new empty document.
		 *
		 * @example
		 * ```javascript
		 * const doc = _mongo.document();
		 * ```
		 *
		 * @returns A new empty document.
		 */
		(): org.bson.Document;
	}
	dropCollectionOptions: {
		/**
		 * Creates options for dropping a collection.
		 *
		 * @returns The drop collection options.
		 */
		(): com.mongodb.client.model.DropCollectionOptions;
	}
	estimatedDocumentCountOptions: {
		/**
		 * Creates options for estimated document count.
		 *
		 * @returns The estimated document count options.
		 */
		(): com.mongodb.client.model.EstimatedDocumentCountOptions;
	}
	filters: {
		/**
		 * A factory for defining query filters.
		 *
		 * @example
		 * ```javascript
		 * collection.find(_mongo.filters().eq('status', 'Active'));
		 * ```
		 *
		 * @returns The filter factory.
		 */
		(): MongoFilters;
	}
	findOneAndDeleteOptions: {
		/**
		 * Creates options for finding and deleting a single document.
		 *
		 * @returns The find one and delete options.
		 */
		(): com.mongodb.client.model.FindOneAndDeleteOptions;
	}
	findOneAndReplaceOptions: {
		/**
		 * Creates options for finding and replacing a single document.
		 *
		 * @returns The find one and replace options.
		 */
		(): com.mongodb.client.model.FindOneAndReplaceOptions;
	}
	findOneAndUpdateOptions: {
		/**
		 * Creates options for finding and updating a single document.
		 *
		 * @returns The find one and update options.
		 */
		(): com.mongodb.client.model.FindOneAndUpdateOptions;
	}
	indexes: {
		/**
		 * A factory for defining index keys.
		 *
		 * @example
		 * ```javascript
		 * collection.createIndex(_mongo.indexes().ascending('quantity', 'price'));
		 * ```
		 *
		 * @returns The index factory.
		 */
		(): MongoIndexes;
	}
	init: {
		/**
		 * Inicializa a conexão com o MongoDB utilizando a configuração padrão.
		 *
		 * @returns The MongoDB client instance.
		 */
		(): Mongo;
		/**
		 * Initializes the connection to MongoDB using a configuration key or connection URL.
		 *
		 * @example
		 * ```javascript
		 * const mongo = _mongo.init('mongodb://localhost:27017/mydb');
		 * ```
		 *
		 * @param configKeyOrUrl - The configuration key or the MongoDB connection URL.
		 * @returns The MongoDB client instance.
		 */
		(configKeyOrUrl: string): Mongo;
	}
	insertManyOptions: {
		/**
		 * Creates options for inserting multiple documents.
		 *
		 * @returns The insert many options.
		 */
		(): com.mongodb.client.model.InsertManyOptions;
	}
	insertOneOptions: {
		/**
		 * Creates options for inserting a single document.
		 *
		 * @returns The insert one options.
		 */
		(): com.mongodb.client.model.InsertOneOptions;
	}
	projections: {
		/**
		 * A factory for defining field projections.
		 *
		 * @example
		 * ```javascript
		 * collection.find().projection(_mongo.projections().include('name', 'quantity')).all();
		 * ```
		 *
		 * @returns The projection factory.
		 */
		(): MongoProjections;
	}
	replaceOptions: {
		/**
		 * Creates options for replace operations.
		 *
		 * @returns The replace options.
		 */
		(): com.mongodb.client.model.ReplaceOptions;
	}
	sorts: {
		/**
		 * A factory for defining sorts.
		 *
		 * @example
		 * ```javascript
		 * collection.find().sort(_mongo.sorts().ascending('name')).all();
		 * ```
		 *
		 * @returns The sort factory.
		 */
		(): MongoSorts;
	}
	textSearchOptions: {
		/**
		 * Creates options for text search.
		 *
		 * @returns The text search options.
		 */
		(): com.mongodb.client.model.TextSearchOptions;
	}
	updateOptions: {
		/**
		 * Creates options for update operations.
		 *
		 * @returns The update options.
		 */
		(): com.mongodb.client.model.UpdateOptions;
	}
	updates: {
		/**
		 * A factory for defining data updates.
		 *
		 * @example
		 * ```javascript
		 * collection.updateOne(filter, _mongo.updates().set('name', 'New Name'));
		 * ```
		 *
		 * @returns The updates factory.
		 */
		(): MongoUpdates;
	}
	valToDoc: {
		/**
		 * Converts a Values object to a BSON document.
		 *
		 * @example
		 * ```javascript
		 * const doc = _mongo.valToDoc(values);
		 * ```
		 *
		 * @param values - The Values object to convert.
		 * @returns The resulting BSON document.
		 */
		(values: Values): org.bson.Document;
	}
}
declare const _mongo: Mongo;
export default _mongo;