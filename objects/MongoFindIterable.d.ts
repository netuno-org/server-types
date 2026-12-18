import {java, org} from '../types';
import Values from './Values';

/**
 * MongoFindIterable
 * 
 * Processes search interactions across MongoDB collections.
*/
interface MongoFindIterable {
	all: {
		/**
		 * Returns all matching documents as a list.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().all();
		 * ```
		 *
		 * @returns The list of all documents found.
		 */
		(): Values[];
	}
	first: {
		/**
		 * Returns the first document found or null if no document is found.
		 *
		 * @example
		 * ```javascript
		 * const doc = collection.find().first();
		 * ```
		 *
		 * @returns The first document found, or null.
		 */
		(): Values;
	}
	forEach: {
		/**
		 * Iterates over the results using a Java Consumer.
		 *
		 * @example
		 * ```javascript
		 * collection.find().forEach((doc) => _out.println(doc.getString('name')));
		 * ```
		 *
		 * @param consumer - The consumer to be called for each document.
		 */
		(consumer: java.util.function.Consumer): MongoFindIterable;
		/**
		 * Iterates over the results using a GraalVM polyglot function.
		 *
		 * @example
		 * ```javascript
		 * collection.find().forEach((doc) => _out.println(doc));
		 * ```
		 *
		 * @param func - The function to be called for each document.
		 */
		(func: org.graalvm.polyglot.Value): MongoFindIterable;
	}
	hint: {
		/**
		 * Provides an index hint to optimize the query.
		 *
		 * @param hint - The index hint document.
		 */
		(hint: org.bson.conversions.Bson): MongoFindIterable;
	}
	limit: {
		/**
		 * Sets the maximum number of results returned by the query.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().limit(10).all();
		 * ```
		 *
		 * @param limit - The maximum number of results.
		 */
		(limit: int): MongoFindIterable;
	}
	max: {
		/**
		 * Sets the exclusive upper bound for a specific index. A null value means no max is set.
		 *
		 * @example
		 * ```javascript
		 * collection.createIndex(_mongo.indexes().compoundIndex(
		 *   _mongo.indexes().descending('price'),
		 *   _mongo.indexes().ascending('quantity')
		 * ));
		 * 
		 * const indexHint = _mongo.valToDoc(_val.map().set('price', 1)).append('quantity', -1);
		 * const maxBound = _mongo.valToDoc(_val.map().set('price', 200)).append('quantity', 23);
		 * 
		 * const docs = collection.find().hint(indexHint).max(maxBound).all();
		 * 
		 * ```
		 *
		 * @param max - The max.
		 */
		(max: org.bson.conversions.Bson): MongoFindIterable;
	}
	min: {
		/**
		 * Sets the inclusive lower bound for a specific index. A null value means no min is set.
		 *
		 * @example
		 * ```javascript
		 * collection.createIndex(_mongo.indexes().compoundIndex(
		 *   _mongo.indexes().descending('price'),
		 *   _mongo.indexes().ascending('quantity')
		 * ));
		 * 
		 * const indexHint = _mongo.valToDoc(_val.map().set('price', 1)).append('quantity', -1);
		 * const minBound = _mongo.valToDoc(_val.map().set('price', 50)).append('quantity', 10);
		 * 
		 * const docs = collection.find().hint(indexHint).min(minBound).all();
		 * 
		 * ```
		 *
		 * @param min - The min.
		 */
		(min: org.bson.conversions.Bson): MongoFindIterable;
	}
	projection: {
		/**
		 * Sets a document describing the fields to return for all matching documents.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().projection(_mongo.projections().include('name', 'quantity')).all();
		 * ```
		 *
		 * @param projection - The project document, which may be null.
		 */
		(projection: org.bson.conversions.Bson): MongoFindIterable;
	}
	skip: {
		/**
		 * Sets the number of results to skip before returning documents.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().skip(5).limit(10).all();
		 * ```
		 *
		 * @param skip - The number of results to skip.
		 */
		(skip: int): MongoFindIterable;
	}
	sort: {
		/**
		 * Sets the sort order of the query results.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.find().sort(_mongo.sorts().ascending('name')).all();
		 * ```
		 *
		 * @param sort - The sort document.
		 */
		(sort: org.bson.conversions.Bson): MongoFindIterable;
	}
}
export default MongoFindIterable;