import {com, org} from '../types';

interface MongoAccumulators {
	avg: {
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	bottom: {
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string): com.mongodb.client.model.BsonField;
	}
	bottomN: {
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	first: {
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	firstN: {
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	last: {
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	lastN: {
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	max: {
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	maxN: {
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	min: {
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	minN: {
		(fieldName: string, inExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
	sum: {
		(fieldName: string, expression: string): com.mongodb.client.model.BsonField;
	}
	top: {
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string): com.mongodb.client.model.BsonField;
	}
	topN: {
		(fieldName: string, sortBy: org.bson.conversions.Bson, outExpression: string, nExpression: long): com.mongodb.client.model.BsonField;
	}
}
export default MongoAccumulators;