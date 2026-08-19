import {java, org} from '../types';
import Values from './Values';

interface MongoAggregateIterable {
	all: {
		(): Values[];
	}
	first: {
		(): Values;
	}
	forEach: {
		(consumer: java.util.function.Consumer): MongoAggregateIterable;
		(func: org.graalvm.polyglot.Value): MongoAggregateIterable;
	}
}
export default MongoAggregateIterable;