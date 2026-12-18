import {java, org} from '../types';
import Values from '../objects/Values';

/**
 * MCP - Model Context Protocol
 * 
 * Resource to implement the Model Context Protocol (MCP) that allows exposing tools through scripts dynamically loaded from the `app/mcp/` folder. Each script can register one or more tools that can be executed remotely, following the MCP pattern for integration with AI assistants.
 * 
 * MCP automatically loads all JavaScript scripts from the `app/mcp/` folder and makes the registered tools available for execution. It supports middlewares to intercept calls before execution, enabling validations, logs, authorization, etc.
 * 
 * MCP server configuration is done in the `_app/config.json` file in the `mcp.server` section.
 * 
 * @example
 * ```javascript
 * // Example script in app/mcp/calculator.js
 * // Register an addition tool
 * _mcp.registerTool(
 *     'add',
 *     'Adds two integer numbers',
 *     _val.map()
 *         .set('type', 'object')
 *         .set('properties', _val.map()
 *             .set('a', _val.map().set('type', 'number').set('description', 'First number'))
 *             .set('b', _val.map().set('type', 'number').set('description', 'Second number'))
 *         )
 *         .set('required', _val.list().add('a').add('b')),
 *     (input) => {
 *         const result = input.get('a') + input.get('b');
 *         return _val.map().set('success', true).set('result', result);
 *     }
 * );
 * 
 * // Register a multiplication tool
 * _mcp.registerTool(
 *     'multiply',
 *     'Multiplies two integer numbers',
 *     _val.map()
 *         .set('type', 'object')
 *         .set('properties', _val.map()
 *             .set('a', _val.map().set('type', 'number').set('description', 'First number'))
 *             .set('b', _val.map().set('type', 'number').set('description', 'Second number'))
 *         )
 *         .set('required', _val.list().add('a').add('b')),
 *     (input) => {
 *         const result = input.get('a') * input.get('b');
 *         return _val.map().set('success', true).set('result', result);
 *     }
 * );
 * ```
 * ```javascript
 * // Example of listing and executing tools
 * // List all available tools
 * const tools = _mcp.listAvailableTools();
 * for (const tool of tools) {
 *     _log.info('Tool: ' + tool.get('name') + ' - ' + tool.get('description'));
 * }
 * 
 * // Execute a tool
 * const result = _mcp.executeTool('add', _val.map().set('a', 5).set('b', 3));
 * if (result.get('success')) {
 *     _log.info('Result: ' + result.get('result'));
 * }
 * ```
*/
interface MCP {
	addMiddlewares: {
		/**
		 * Adds middlewares that will be executed before each tool. If a middleware returns a non-null result, the tool execution is interrupted and that result is returned.
		 *
		 * @example
		 * ```javascript
		 * // Example middleware for logging
		 * _mcp.addMiddlewares((tool) => {
		 *     _log.info('Executing tool: ' + tool.name);
		 *     return null; // Continues execution
		 * });
		 * ```
		 *
		 * @param middlewares - One or more middlewares to add.
		 */
		(middlewares: org.netuno.tritao.resource.MCP$MCPMiddleware[]): void;
	}
	containsTool: {
		/**
		 * Checks if a tool with the specified name is registered.
		 *
		 * @example
		 * ```javascript
		 * if (_mcp.containsTool('add')) {
		 *     _log.info('Addition tool is available');
		 * }
		 * ```
		 *
		 * @param name - Name of the tool to check.
		 * @returns True if the tool exists, false otherwise.
		 */
		(name: string): boolean;
	}
	executeTool: {
		/**
		 * Executes a registered tool with the provided parameters. If the tool does not exist, returns an object with `success: false` and an error message. If any middleware interrupts execution, returns the middleware's result. If an error occurs during execution, returns an object with `success: false` and the error message.
		 *
		 * @example
		 * ```javascript
		 * const result = _mcp.executeTool('add', _val.map().set('a', 10).set('b', 20));
		 * if (result.get('success')) {
		 *     _log.info('Result: ' + result.get('result'));
		 * } else {
		 *     _log.error('Error: ' + result.get('error'));
		 * }
		 * ```
		 *
		 * @param name - Name of the tool to execute.
		 * @param input - Object with input parameters according to the schema defined when registering the tool.
		 * @returns Execution result. On success, contains `success: true` and the data returned by the tool. On error, contains `success: false` and `error` with the error message.
		 */
		(name: string, input: Values): Values;
	}
	getServerInfo: {
		/**
		 * Gets the MCP server information, including configured name and version.
		 *
		 * @example
		 * ```javascript
		 * const info = _mcp.getServerInfo();
		 * _log.info('Server: ' + info.get('name') + ' v' + info.get('version'));
		 * ```
		 *
		 * @returns Object with the fields `name` (server name) and `version` (server version).
		 */
		(): Values;
	}
	init: {
		(): void;
	}
	isEnabled: {
		/**
		 * Checks if the MCP server is active and available to process requests.
		 *
		 * @example
		 * ```javascript
		 * if (_mcp.isEnabled()) {
		 *     _log.info('MCP server is active');
		 * }
		 * ```
		 *
		 * @returns True if the MCP server is active, false otherwise.
		 */
		(): boolean;
	}
	listAvailableTools: {
		/**
		 * Lists all tools registered in the MCP server, including name, description and input schema.
		 *
		 * @example
		 * ```javascript
		 * const tools = _mcp.listAvailableTools();
		 * for (const tool of tools) {
		 *     _log.info('Name: ' + tool.get('name'));
		 *     _log.info('Description: ' + tool.get('description'));
		 *     _log.info('Schema: ' + JSON.stringify(tool.get('inputSchema')));
		 * }
		 * ```
		 *
		 * @returns List of objects, each containing the fields: `name` (tool name), `description` (description) and `inputSchema` (JSON schema of parameters).
		 */
		(): Values;
	}
	registerTool: {
		/**
		 * Registers a new tool in the MCP server, making it available for remote execution. The schema must follow the JSON Schema format for input parameter validation.
		 *
		 * @example
		 * ```javascript
		 * _mcp.registerTool(
		 *     'greeting',
		 *     'Returns a personalized greeting',
		 *     _val.map()
		 *         .set('type', 'object')
		 *         .set('properties', _val.map()
		 *             .set('name', _val.map().set('type', 'string').set('description', 'Person\'s name'))
		 *         )
		 *         .set('required', _val.list().add('name')),
		 *     (input) => {
		 *         return _val.map()
		 *             .set('success', true)
		 *             .set('message', 'Hello, ' + input.get('name') + '!');
		 *     }
		 * );
		 * ```
		 *
		 * @param name - Unique name of the tool. Must be used to execute the tool later.
		 * @param description - Textual description of the tool's functionality.
		 * @param schema - JSON schema that defines the tool's input parameters.
		 * @param execute - Function that implements the tool's logic. Receives input parameters and returns the result.
		 */
		(name: string, description: string, schema: Values, execute: java.util.function.Function): void;
	}
}
declare const _mcp: MCP;
export default _mcp;