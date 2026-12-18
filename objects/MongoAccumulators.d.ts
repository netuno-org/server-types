import {com, org} from '../types';

/**
 * MongoAccumulators
 * 
 * Definition of the accumulators in **Bson** that are used in MongoDB aggregation operations.
*/
interface MongoAccumulators {
	avg: {
		/**
		 * Creates an accumulator that calculates the average of the values of a field.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().avg('averagePrice', '$price');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param expression - The input field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	bottom: {
		/**
		 * Returns the bottom document based on the specified sort.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().bottom('loser', _mongo.sorts().ascending('score'), '$playerId');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param sortBy - The sort to apply.
		 * @param outExpression - The output field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string): com.mongodb.client.model.BsonField;
	}
	bottomN: {
		/**
		 * Returns the bottom N documents based on the specified sort.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().bottomN('bottomThree', _mongo.sorts().ascending('score'), '$playerId', 3);
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param sortBy - The sort to apply.
		 * @param outExpression - The output field expression.
		 * @param nExpression - The number of values to return.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	first: {
		/**
		 * Gets the field value from the first document in the ordered list.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().first('latestTotal', '$totalAmount');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param expression - The input field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	firstN: {
		/**
		 * Gets the first N values of the field from the first documents in the ordered list.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().firstN('topThreeOrders', '$totalAmount', 3);
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param inExpression - The input field expression.
		 * @param nExpression - The number of values to return.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	last: {
		/**
		 * Gets the field value from the last document in the ordered list.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().last('lastTotal', '$totalAmount');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param expression - The input field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	lastN: {
		/**
		 * Gets the last N values of the field from the last documents in the ordered list.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().lastN('lastThreeOrders', '$totalAmount', 3);
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param inExpression - The input field expression.
		 * @param nExpression - The number of values to return.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	max: {
		/**
		 * Creates an accumulator that returns the maximum value of the field.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().max('maxPrice', '$price');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param expression - The input field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	maxN: {
		/**
		 * Returns the top N values of the field.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().maxN('topThreePrices', '$price', 3);
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param inExpression - The input field expression.
		 * @param nExpression - The number of values to return.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	min: {
		/**
		 * Creates an accumulator that returns the minimum value of the field.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().min('minPrice', '$price');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param expression - The input field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	minN: {
		/**
		 * Returns the bottom N values of the field.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().minN('bottomThreePrices', '$price', 3);
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param inExpression - The input field expression.
		 * @param nExpression - The number of values to return.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	sum: {
		/**
		 * Creates an accumulator that calculates the sum of the values of a field.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().sum('totalPrice', '$price');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param expression - The input field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	top: {
		/**
		 * Returns the top document based on the specified sort.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().top('winner', _mongo.sorts().descending('score'), '$playerId');
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param sortBy - The sort to apply.
		 * @param outExpression - The output field expression.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string): com.mongodb.client.model.BsonField;
	}
	topN: {
		/**
		 * Returns the top N documents based on the specified sort.
		 *
		 * @example
		 * ```javascript
		 * _mongo.accumulators().topN('topThree', _mongo.sorts().descending('score'), '$playerId', 3);
		 * ```
		 *
		 * @param fieldName - The output field name.
		 * @param sortBy - The sort to apply.
		 * @param outExpression - The output field expression.
		 * @param nExpression - The number of values to return.
		 * @returns The BsonField accumulator.
		 */
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
}
export default MongoAccumulators;