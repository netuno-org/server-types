import {} from '../types';

/**
 * Env
 * 
 * Allows you to consult the development environment that is configured in the `config.js` file which is found in the root of Netuno.
 * 
 * The configuration of the application that has its environment name is used.
 * 
 * @example
 * ```javascript
 * // Configured in $NETUNO_HOME/config.js:
 * config.env = 'development'
 * ```
*/
interface Env {
	current: {
		/**
		 * Name of the environment that is configured in Netuno.
		 *
		 * @example
		 * ```javascript
		 * _out.println(`Current Environment: ${_env.current()}`)
		 * ```
		 *
		 * @returns The name of the current environment.
		 */
		(): string;
	}
	is: {
		/**
		 * Serves to check the current environment, useful in `if` conditions.
		 *
		 * @param name - Compares whether the configured environment name in use is the same as the value passed.
		 * @returns Whether the configured environment has the same name.
		 */
		(name: string): boolean;
	}
	isGraal: {
		/**
		 * Serves to check if you are using Graal.
		 *
		 * @returns If Graal is in use, true will be returned.
		 */
		(): boolean;
	}
}
declare const _env: Env;
export default _env;