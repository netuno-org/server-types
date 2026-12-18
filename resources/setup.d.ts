import {org} from '../types';

/**
 * Setup
 * 
 * Configuration management and definition of the database structure.
*/
interface Setup {
	autoCreateSchema: {
		(): boolean;
	}
	createSchema: {
		(): boolean;
	}
	getSecret: {
		(): string;
	}
	isAutoCreateSchema: {
		(): boolean;
	}
	isRunning: {
		(): boolean;
	}
	run: {
		(): org.netuno.tritao.resource.Setup$RunResult;
	}
	running: {
		(): boolean;
	}
	secret: {
		(): string;
	}
}
declare const _setup: Setup;
export default _setup;