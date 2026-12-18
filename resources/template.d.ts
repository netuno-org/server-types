import {} from '../types';
import Values from '../objects/Values';

/**
 * Template
 * 
 * Template management resource.
 * 
 * This resource allows manipulation of templates based on the [Apache Velocity](https://velocity.apache.org/engine/2.4.1/user-guide.html) templating engine.
*/
interface Template {
	get: {
		(name: string): string;
		(name: string, data: java.util.Map): string;
		(name: string, data: Values): string;
	}
	getOutput: {
		(name: string): string;
		(name: string, data: java.util.Map): string;
		(name: string, data: Values): string;
	}
	init: {
		(): Template;
	}
	initCore: {
		(): Template;
	}
	out: {
		(name: string): void;
		(name: string, data: java.util.Map): void;
		(name: string, data: Values): void;
	}
	output: {
		(name: string): void;
		(name: string, data: java.util.Map): void;
		(name: string, data: Values): void;
	}
}
declare const _template: Template;
export default _template;