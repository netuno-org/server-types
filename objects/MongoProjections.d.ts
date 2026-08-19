import {java, org} from '../types';

interface MongoProjections {
	computed: {
		(fieldName: string, expression: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	elemMatch: {
		(fieldName: string): org.bson.conversions.Bson;
		(fieldName: string, filter: org.bson.conversions.Bson): org.bson.conversions.Bson;
	}
	exclude: {
		(fieldNames: string[]): org.bson.conversions.Bson;
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	excludeId: {
		(): org.bson.conversions.Bson;
	}
	fields: {
		(projections: org.bson.conversions.Bson[]): org.bson.conversions.Bson;
		(projections: any[]): org.bson.conversions.Bson;
	}
	include: {
		(fieldNames: string[]): org.bson.conversions.Bson;
		(fieldNames: java.lang.String[]): org.bson.conversions.Bson;
	}
	slice: {
		(fieldName: string, limit: int): org.bson.conversions.Bson;
		(fieldName: string, skip: int, limit: int): org.bson.conversions.Bson;
	}
}
export default MongoProjections;