import {com, org} from '../types';

interface MongoAggregates {
	count: {
		(): org.bson.conversions.Bson;
	}
	group: {
		(id: string, fieldAccumulators: com.mongodb.client.model.BsonField[]): org.bson.conversions.Bson;
		(id: string, fieldAccumulators: com.mongodb.client.model.BsonField[]): org.bson.conversions.Bson;
	}
	limit: {
		(limit: int): org.bson.conversions.Bson;
	}
	lookup: {
		(from: string, localField: string, foreignField: string, as: string): org.bson.conversions.Bson;
		(from: string, pipeline: any[], as: string): org.bson.conversions.Bson;
	}
	match: {
		(filter: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	project: {
		(projection: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	skip: {
		(skip: int): org.bson.conversions.Bson;
	}
	sort: {
		(sort: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
}
export default MongoAggregates;