import {com, org} from '../types';

/**
 * MongoAggregates
 * 
 * Definition of the aggregation pipeline stages in **Bson** used in MongoDB aggregation operations.
*/
interface MongoAggregates {
	count: {
		/**
		 * Counts the number of input documents.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().count();
		 * ```
		 *
		 * @returns The Bson aggregation stage.
		 */
		(): org.bson.conversions.Bson;
	}
	group: {
		/**
		 * Groups the input documents by the specified field and applies the accumulators to the resulting groups.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().group('$customerId', _mongo.accumulators().sum('total', '$price'));
		 * ```
		 *
		 * @param id - The group field expression.
		 * @param fieldAccumulators - The accumulators to apply to the groups.
		 * @returns The Bson aggregation stage.
		 */
		(id: string, fieldAccumulators: com.mongodb.client.model.BsonField[]): org.bson.conversions.Bson;
		/**
		 * Groups the input documents by the specified field and applies the accumulators to the resulting groups.
		 *
		 * @param id - The group field expression.
		 * @param fieldAccumulators - The accumulators to apply to the groups.
		 * @returns The Bson aggregation stage.
		 */
		(id: string, fieldAccumulators: com.mongodb.client.model.BsonField[]): org.bson.conversions.Bson;
	}
	limit: {
		/**
		 * Limits the input documents to the first N documents.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().limit(5);
		 * ```
		 *
		 * @param limit - The maximum number of documents.
		 * @returns The Bson aggregation stage.
		 */
		(limit: int): org.bson.conversions.Bson;
	}
	lookup: {
		/**
		 * Performs a join with another collection.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().lookup('orders', 'customerId', '_id', 'orders');
		 * ```
		 *
		 * @param from - The collection to join.
		 * @param localField - The field from the input documents.
		 * @param foreignField - The field from the documents of the "from" collection.
		 * @param as - The output field name.
		 * @returns The Bson aggregation stage.
		 */
		(from: string, localField: string, foreignField: string, as: string): org.bson.conversions.Bson;
		/**
		 * Performs a join with another collection using a pipeline.
		 *
		 * @param from - The collection to join.
		 * @param pipeline - The aggregation pipeline to run on the from collection.
		 * @param as - The output field name.
		 * @returns The Bson aggregation stage.
		 */
		(from: string, pipeline: any[], as: string): org.bson.conversions.Bson;
	}
	match: {
		/**
		 * Filters the input documents to select only those that match the specified filter.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().match(_mongo.filters().eq('status', 'Active'));
		 * ```
		 *
		 * @param filter - The query filter.
		 * @returns The Bson aggregation stage.
		 */
		(filter: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	project: {
		/**
		 * Transforms each input document, adding, removing or altering fields.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().project(_mongo.projections().include('name', 'quantity'));
		 * ```
		 *
		 * @param projection - The projection specification.
		 * @returns The Bson aggregation stage.
		 */
		(projection: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	skip: {
		/**
		 * Skips the first N documents of the input.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().skip(10);
		 * ```
		 *
		 * @param skip - The number of documents to skip.
		 * @returns The Bson aggregation stage.
		 */
		(skip: int): org.bson.conversions.Bson;
	}
	sort: {
		/**
		 * Sorts the input documents.
		 *
		 * @example
		 * ```javascript
		 * _mongo.aggregates().sort(_mongo.sorts().descending('date'));
		 * ```
		 *
		 * @param sort - The sort specification.
		 * @returns The Bson aggregation stage.
		 */
		(sort: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
}
export default MongoAggregates;