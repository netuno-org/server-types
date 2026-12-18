import {java} from '../types';

/**
 * DBBatch
 * 
 * Manages the execution of massive batch commands to the database.
*/
interface DBBatch {
	add: {
		(sql: string): DBBatch;
	}
	clear: {
		(): void;
	}
	close: {
		(): void;
	}
	execute: {
		(): int[];
	}
	put: {
		(params: java.lang.Object[]): DBBatch;
	}
}
export default DBBatch;