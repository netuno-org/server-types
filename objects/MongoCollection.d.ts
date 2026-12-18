import {com, java, org} from '../types';
import MongoAggregateIterable from './MongoAggregateIterable';
import MongoFindIterable from './MongoFindIterable';
import Values from './Values';

/**
 * MongoCollection
 * 
 * Allows you to interact with MongoDB collections.
*/
interface MongoCollection {
	aggregate: {
		/**
		 * Aggregates documents according to the specified aggregation pipeline.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.aggregate(
		 *   _mongo.aggregates().match(
		 *     _mongo.filters().eq('status', 'Active')
		 *   ),
		 *   _mongo.aggregates().group(
		 *     '$customerId',
		 *     _mongo.accumulators().sum('total', '$price')
		 *   ),
		 *   _mongo.aggregates().project(
		 *     _mongo.projections().fields(
		 *       _mongo.projections().include('total'),
		 *       _mongo.projections().excludeId()
		 *     )
		 *   )
		 * ).all();
		 * 
		 * ```
		 *
		 * @param pipeline - The aggregation pipeline.
		 * @returns An iterable containing the result of the aggregation operation.
		 */
		(pipeline: org.bson.conversions.Bson[]): MongoAggregateIterable;
		/**
		 * Aggregates documents according to the specified aggregation pipeline.
		 *
		 * @param pipeline - The aggregation pipeline.
		 * @returns An iterable containing the result of the aggregation operation.
		 */
		(pipeline: any[]): MongoAggregateIterable;
	}
	countDocuments: {
		/**
		 * Counts the number of documents in the collection.
		 *
		 * @example
		 * ```javascript
		 * collection.countDocuments();
		 * ```
		 *
		 * @returns The number of documents in the collection.
		 */
		(): long;
		/**
		 * Counts the number of documents in the collection.
		 *
		 * @example
		 * ```javascript
		 * collection.countDocuments(_mongo.filters().eq('category', 'main'));
		 * ```
		 *
		 * @param filter - The query filter.
		 * @returns The number of documents in the collection.
		 */
		(filter: org.bson.conversions.Bson): long;
		/**
		 * Counts the number of documents in the collection.
		 *
		 * @param filter - The query filter.
		 * @param options - The options describing the count.
		 * @returns The number of documents in the collection.
		 */
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.CountOptions): long;
	}
	createIndex: {
		/**
		 * Create an index with the given keys.
		 *
		 * @example
		 * ```javascript
		 * collection.createIndex(_mongo.indexes().ascending('quantity', 'price'));
		 * ```
		 *
		 * @param keys - An object describing the index key(s), which may not be null.
		 * @returns The index name.
		 */
		(keys: org.bson.conversions.Bson): string;
	}
	deleteMany: {
		/**
		 * Deletes multiple documents from the collection.
		 *
		 * @example
		 * ```javascript
		 * collection.deleteMany(_mongo.filters().eq('status', 'Inactive'));
		 * ```
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 */
		(filter: org.bson.conversions.Bson): void;
		/**
		 * Deletes multiple documents from the collection with the specified options.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param options - The options to apply to the delete operation.
		 */
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.DeleteOptions): void;
	}
	deleteOne: {
		/**
		 * Deletes a single document from the collection.
		 *
		 * @example
		 * ```javascript
		 * collection.deleteOne(_mongo.filters().eq('name', 'Product'));
		 * ```
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 */
		(filter: org.bson.conversions.Bson): void;
		/**
		 * Deletes a single document from the collection with the specified options.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param options - The options to apply to the delete operation.
		 */
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.DeleteOptions): void;
	}
	drop: {
		/**
		 * Drops this collection from the Database.
		 *
		 */
		(): void;
		/**
		 * Drops this collection from the Database.
		 *
		 * @param options - Various options for dropping the collection.
		 */
		(options: com.mongodb.client.model.DropCollectionOptions): void;
	}
	estimatedDocumentCount: {
		/**
		 * Gets an estimate of the count of documents in a collection using collection metadata.
		 *
		 * @example
		 * ```javascript
		 * collection.();
		 * ```
		 *
		 * @returns The number of documents in the collection.
		 */
		(): long;
		/**
		 * Gets an estimate of the count of documents in a collection using collection metadata.
		 *
		 * @param options - The options describing the count.
		 * @returns The number of documents in the collection.
		 */
		(options: com.mongodb.client.model.EstimatedDocumentCountOptions): long;
	}
	find: {
		/**
		 * Finds all documents in the collection.
		 *
		 * @returns The find iterable interface.
		 */
		(): MongoFindIterable;
		/**
		 * Finds all documents in the collection.
		 *
		 * @param filter - The query filter.
		 * @returns The find iterable interface.
		 */
		(filter: org.bson.conversions.Bson): MongoFindIterable;
	}
	findOneAndDelete: {
		/**
		 * Atomically find a document and delete it.
		 *
		 * @example
		 * ```javascript
		 * const old = collection.findOneAndDelete(_mongo.filters().eq('name', 'Product'));
		 * ```
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @returns The found document, or null if no document matched.
		 */
		(filter: org.bson.conversions.Bson): Values;
		/**
		 * Atomically find a document and delete it.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param options - The options to apply to the delete operation.
		 * @returns The found document, or null if no document matched.
		 */
		(filter: org.bson.conversions.Bson, options: com.mongodb.client.model.FindOneAndDeleteOptions): Values;
	}
	findOneAndReplace: {
		/**
		 * Atomically find a document and replace it.
		 *
		 * @example
		 * ```javascript
		 * const old = collection.findOneAndReplace(
		 *   _mongo.filters().eq('name', 'Product'),
		 *   _val.map()
		 *     .set('quantity', 200)
		 *     .set('price', 12.99)
		 *     .set('category', 'food')
		 * );
		 * 
		 * ```
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param data - The replacement document, which must not contain update operators.
		 * @returns The found document, or null if no document matched.
		 */
		(filter: org.bson.conversions.Bson, data: Values): Values;
		/**
		 * Atomically find a document and replace it.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param data - The replacement document, which must not contain update operators.
		 * @param options - The options to apply to the replace operation.
		 * @returns The found document, or null if no document matched.
		 */
		(filter: org.bson.conversions.Bson, data: Values, options: com.mongodb.client.model.FindOneAndReplaceOptions): Values;
	}
	findOneAndUpdate: {
		/**
		 * Atomically find a document and update it.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A pipeline describing the update, which may not be null.
		 * @returns The document that was updated before the update was applied. If no documents matched the query filter, then null will be returned.
		 */
		(filter: org.bson.conversions.Bson, update: any[]): Values;
		/**
		 * Atomically find a document and update it.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A pipeline describing the update, which may not be null.
		 * @param options - The options to apply to the update operation.
		 * @returns The found document, or null if no document matched.
		 */
		(filter: org.bson.conversions.Bson, update: any[], options: com.mongodb.client.model.FindOneAndUpdateOptions): Values;
		/**
		 * Atomically find a document and update it.
		 *
		 * @example
		 * ```javascript
		 * const setUpdate = _mongo.updates().set('quantity', 42);
		 * const renameUpdate = _mongo.updates().rename('other', 'more');
		 * 
		 * const combinedUpdates = _mongo.updates().combine(setUpdate, renameUpdate);
		 * 
		 * collection.findOneAndUpdate(
		 *   _mongo.filters().eq('name', 'Abc'),
		 *   combinedUpdates
		 * );
		 * 
		 * ```
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A document describing the update, which may not be null. The update to apply must include at least one update operator.
		 * @returns The found document, or null if no document matched.
		 */
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson): Values;
		/**
		 * Atomically find a document and update it.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A document describing the update, which may not be null. The update to apply must include at least one update operator.
		 * @param options - The options to apply to the update operation.
		 * @returns The found document, or null if no document matched.
		 */
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson, options: com.mongodb.client.model.FindOneAndUpdateOptions): Values;
	}
	insertMany: {
		/**
		 * Inserts multiple documents into the collection.
		 *
		 * @param data - The data of the documents to insert.
		 * @returns The list of IDs of the inserted documents.
		 */
		(data: Values): java.lang.String[];
		/**
		 * Inserts multiple documents into the collection with the specified options.
		 *
		 * @param data - The data of the documents to insert.
		 * @param options - The options to apply to the insert operation.
		 * @returns The list of IDs of the inserted documents.
		 */
		(data: Values, options: com.mongodb.client.model.InsertManyOptions): java.lang.String[];
	}
	insertOne: {
		/**
		 * Inserts a single document into the collection.
		 *
		 * @example
		 * ```javascript
		 * const id = collection.insertOne(
		 *     _val.map()
		 *       .set('name', 'Abc')
		 *       .set('quantity', 100)
		 *       .set('price', 9.99)
		 *       .set('category', 'main')
		 * );
		 * 
		 * ```
		 *
		 * @param data - The data of the document to insert.
		 * @returns The ID of the inserted document.
		 */
		(data: Values): string;
		/**
		 * Inserts a single document into the collection with the specified options.
		 *
		 * @param data - The data of the document to insert.
		 * @param options - The options to apply to the insert operation.
		 * @returns The ID of the inserted document.
		 */
		(data: Values, options: com.mongodb.client.model.InsertOneOptions): string;
	}
	renameCollection: {
		/**
		 * Renames the collection to the provided full name.
		 *
		 * @example
		 * ```javascript
		 * collection.renameCollection('database.newCollection');
		 * ```
		 *
		 * @param fullName - The full name of the new collection in the format 'database.collection'.
		 */
		(fullName: string): void;
		/**
		 * Renames the collection to the provided database name and collection name.
		 *
		 * @example
		 * ```javascript
		 * collection.renameCollection('database', 'newCollection');
		 * ```
		 *
		 * @param databaseName - The name of the database.
		 * @param collectionName - The new name of the collection.
		 */
		(databaseName: string, collectionName: string): void;
	}
	replaceOne: {
		/**
		 * Replace a single document in the collection according to the specified filter.
		 *
		 * @example
		 * ```javascript
		 * collection.replaceOne(
		 *   _mongo.filters().eq('name', 'Product'),
		 *   _val.map()
		 *     .set('quantity', 200)
		 *     .set('price', 12.99)
		 *     .set('category', 'food')
		 * );
		 * 
		 * ```
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param data - The replacement document, which must not contain update operators.
		 * @returns The number of modified documents.
		 */
		(filter: org.bson.conversions.Bson, data: Values): long;
		/**
		 * Replace a single document in the collection according to the specified filter.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param data - The replacement document, which must not contain update operators.
		 * @param options - The options to apply to the replace operation.
		 * @returns The number of modified documents.
		 */
		(filter: org.bson.conversions.Bson, data: Values, options: com.mongodb.client.model.ReplaceOptions): long;
	}
	updateMany: {
		/**
		 * Update multiple documents in the collection according to the specified arguments.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A pipeline describing the update, which may not be null.
		 * @returns The number of modified documents.
		 */
		(filter: org.bson.conversions.Bson, update: any[]): long;
		/**
		 * Update multiple documents in the collection according to the specified arguments.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A pipeline describing the update, which may not be null.
		 * @param options - The options to apply to the update operation.
		 * @returns The number of modified documents.
		 */
		(filter: org.bson.conversions.Bson, update: any[], options: com.mongodb.client.model.UpdateOptions): long;
		/**
		 * Update multiple documents in the collection according to the specified arguments.
		 *
		 * @example
		 * ```javascript
		 * collection.updateMany(
		 *   _mongo.filters().eq('status', 'Active'),
		 *   _mongo.updates().set('status', 'Inactive')
		 * );
		 * 
		 * ```
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A document describing the update, which may not be null. The update to apply must include at least one update operator.
		 * @returns The number of modified documents.
		 */
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson): long;
		/**
		 * Update multiple documents in the collection according to the specified arguments.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A document describing the update, which may not be null. The update to apply must include at least one update operator.
		 * @param options - The options to apply to the update operation.
		 * @returns The number of modified documents.
		 */
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson, options: com.mongodb.client.model.UpdateOptions): long;
	}
	updateOne: {
		/**
		 * Update a single document in the collection according to the specified arguments.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A pipeline describing the update, which may not be null.
		 * @returns The result of the update one operation.
		 */
		(filter: org.bson.conversions.Bson, update: any[]): long;
		/**
		 * Update a single document in the collection according to the specified arguments.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A pipeline describing the update, which may not be null.
		 * @param options - The options to apply to the update operation.
		 * @returns The result of the update one operation.
		 */
		(filter: org.bson.conversions.Bson, update: any[], options: com.mongodb.client.model.UpdateOptions): long;
		/**
		 * Update a single document in the collection according to the specified arguments.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A document describing the update, which may not be null. The update to apply must include at least one update operator.
		 * @returns The result of the update one operation.
		 */
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson): long;
		/**
		 * Update a single document in the collection according to the specified arguments.
		 *
		 * @param filter - A document describing the query filter, which may not be null.
		 * @param update - A document describing the update, which may not be null. The update to apply must include at least one update operator.
		 * @param options - The options to apply to the update operation.
		 * @returns The result of the update one operation.
		 */
		(filter: org.bson.conversions.Bson, update: org.bson.conversions.Bson, options: com.mongodb.client.model.UpdateOptions): long;
	}
}
export default MongoCollection;