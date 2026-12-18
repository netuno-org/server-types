import {java, org} from '../types';
import Values from './Values';

/**
 * MongoAggregateIterable
 * 
 * Processes the results of MongoDB aggregation operations.
*/
interface MongoAggregateIterable {
	all: {
		/**
		 * Returns all documents from the aggregation result.
		 *
		 * @example
		 * ```javascript
		 * const docs = collection.aggregate(...).all();
		 * ```
		 *
		 * @returns The list of documents.
		 */
		(): Values[];
	}
	first: {
		/**
		 * Returns the first document from the aggregation result.
		 *
		 * @example
		 * ```javascript
		 * const doc = collection.aggregate(...).first();
		 * ```
		 *
		 * @returns The first document or null if there are no results.
		 */
		(): Values;
	}
	forEach: {
		/**
		 * Performs an action for each document in the aggregation result.
		 *
		 * @example
		 * ```javascript
		 * collection.aggregate(...).forEach((doc) => { /* process doc */ });
		 * ```
		 *
		 * @param consumer - The action to perform for each document.
		 * @returns This instance for chaining.
		 */
		(consumer: java.util.function.Consumer): MongoAggregateIterable;
		/**
		 * Executes a function for each document in the aggregation result.
		 *
		 * @example
		 * ```javascript
		 * collection.aggregate(...).forEach((doc) => { /* process doc */ });
		 * ```
		 *
		 * @param func - The function to execute for each document.
		 * @returns This instance for chaining.
		 */
		(func: org.graalvm.polyglot.Value): MongoAggregateIterable;
	}
}
export default MongoAggregateIterable;