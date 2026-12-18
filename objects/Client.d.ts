import {com, java, org} from '../types';
import Values from './Values';

/**
 * AI Client
 * 
 * Artificial intelligence client resource.
 * 
 * Allows integration with AI providers compatible with the OpenAI API, supporting chat, streaming, embeddings and MCP (Model Context Protocol) tools.
 * 
 * @example
 * ```javascript
 * const client = _ai.client('openai')
 * client.model('gpt-4o')
 * 
 * const messages = _val.list()
 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
 * 
 * const result = client.chat(messages)
 * _out.json(result)
 * ```
*/
interface Client {
	cancel: {
		/**
		 * Cancels the ongoing streaming of this client. It can be invoked inside the callback that receives the tokens or from another process that has access to this instance. The streaming is interrupted immediately, the connection is closed and no more tool calls are executed.
		 *
		 * @example
		 * ```javascript
		 * // Interrupts the streaming from the callback itself
		 * let total = 0
		 * 
		 * client.stream(messages, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * 
		 *     total++
		 *     if (total > 100) {
		 *         client.cancel()
		 *     }
		 * })
		 * ```
		 *
		 * @returns True if the cancellation was registered now, false if the streaming was already cancelled.
		 */
		(): boolean;
	}
	cancelStream: {
		/**
		 * Cancels the streaming registered with the given key, even if it is running in another request. The key is defined with the `streamKey` method before starting the streaming.
		 *
		 * @example
		 * ```javascript
		 * // Service that stops the streaming started in another request
		 * const cancelled = _ai.client().cancelStream('conversation-'+ _user.code())
		 * _out.json(_val.map().set('cancelled', cancelled))
		 * ```
		 *
		 * @param key - Streaming key previously defined with `streamKey`.
		 * @returns True if there was an active streaming with that key and the cancellation was registered now.
		 */
		(key: string): boolean;
	}
	chat: {
		/**
		 * Runs a conversation explicitly specifying the model to use, overriding the default configured model.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const response = client.chat('gpt-4o-mini', messages)
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @returns Object with the full API response.
		 */
		(model: string, messages: Values): Values;
		/**
		 * Runs a conversation explicitly specifying the model to use, with additional options, overriding the default configured model.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map().set('temperature', 0.7)
		 * 
		 * const response = client.chat('gpt-4o-mini', messages, options)
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @returns Object with the full API response.
		 */
		(model: string, messages: Values, options: Values): Values;
		/**
		 * Runs a conversation explicitly specifying the model to use, with additional options and MCP tool support via callback, overriding the default configured model.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map().set('temperature', 0.7)
		 * 
		 * const response = client.chat('gpt-4o-mini', messages, options, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null
		 * })
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 * @returns Object with the full API response.
		 */
		(model: string, messages: Values, options: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
		/**
		 * Runs a conversation explicitly specifying the model to use, with MCP tool support via callback, overriding the default configured model.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'What time is it?'))
		 * 
		 * const response = client.chat('gpt-4o-mini', messages, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null
		 * })
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 * @returns Object with the full API response.
		 */
		(model: string, messages: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
		/**
		 * Runs a conversation with the configured AI model, sending a list of messages and returning the full response.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'system').set('content', 'You are a helpful assistant.'))
		 *     .add(_val.map().set('role', 'user').set('content', 'What is the capital of Portugal?'))
		 * 
		 * const response = client.chat(messages)
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param messages - List of conversation messages. Each message must have the fields `role` (system, user, assistant) and `content`.
		 *   The `content` is usually text, but on the `user` messages it can be a list of parts, which is how images, files and audio are sent:
		 *   - `type: 'text'` with the `text` field
		 *   - `type: 'image_url'` with the `image_url` field, which takes the `url` and optionally the `detail` (`low`, `high` or `auto`). The `url` accepts a public address or a data URL with the content in base64
		 *   - `type: 'file'` with the `file` field, which takes the `file_data` in a data URL, a PDF for example, or instead the `file_id` of a file already uploaded to the provider, and optionally the `filename`
		 *   - `type: 'input_audio'` with the `input_audio` field, which takes the `data` in plain base64, without a prefix, and the `format`, `wav` or `mp3`
		 * @returns Object with the full API response, including choices, usage and other metadata.
		 */
		(messages: Values): Values;
		/**
		 * Runs a conversation with the configured AI model, with additional options such as temperature and max_tokens.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map()
		 *     .set('temperature', 0.7)
		 *     .set('max_tokens', 200)
		 * 
		 * const response = client.chat(messages, options)
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @returns Object with the full API response.
		 */
		(messages: Values, options: Values): Values;
		/**
		 * Runs a conversation with the configured AI model, with additional options and MCP tool support via callback.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map().set('temperature', 0.7)
		 * 
		 * const response = client.chat(messages, options, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null
		 * })
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 * @returns Object with the full API response.
		 */
		(messages: Values, options: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
		/**
		 * Runs a conversation with the configured AI model with MCP tool support via callback. The callback is invoked before each tool call, allowing you to intercept or override the result.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'What time is it?'))
		 * 
		 * const response = client.chat(messages, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null // null = let the client execute normally
		 * })
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 * @returns Object with the full API response.
		 */
		(messages: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
	}
	embeddings: {
		/**
		 * Generates a vector embedding for a text input using the configured model.
		 *
		 * @example
		 * ```javascript
		 * const result = client.embeddings('The sky is blue.')
		 * _out.json(result.toJSON())
		 * ```
		 *
		 * @param input - Text input for which the embedding will be generated.
		 * @returns Object with the API response, including the generated vectors and usage metadata.
		 */
		(input: string): Values;
		/**
		 * Generates a vector embedding for a text input by explicitly specifying the model to use.
		 *
		 * @example
		 * ```javascript
		 * const result = client.embeddings('text-embedding-3-small', 'The sky is blue.')
		 * _out.json(result.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the embeddings model to use, for example: `text-embedding-3-small`.
		 * @param input - Text input for which the embedding will be generated.
		 * @returns Object with the API response, including the generated vectors and usage metadata.
		 */
		(model: string, input: string): Values;
		/**
		 * Generates a vector embedding for a text input by explicitly specifying the model and additional options.
		 *
		 * @example
		 * ```javascript
		 * const options = _val.map().set('dimensions', 512)
		 * 
		 * const result = client.embeddings('text-embedding-3-small', 'The sky is blue.', options)
		 * _out.json(result.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the embeddings model to use, for example: `text-embedding-3-small`.
		 * @param input - Text input for which the embedding will be generated.
		 * @param options - Additional options: `dimensions` (number of vector dimensions), `encoding_format` (`float` or `base64`), `user` (end-user identifier).
		 * @returns Object with the API response, including the generated vectors and usage metadata.
		 */
		(model: string, input: string, options: Values): Values;
		/**
		 * Generates vector embeddings for multiple text inputs by explicitly specifying the model to use. The list must contain text values only.
		 *
		 * @example
		 * ```javascript
		 * const texts = _val.list()
		 *     .add('The sky is blue.')
		 *     .add('The grass is green.')
		 * 
		 * const result = client.embeddings('text-embedding-3-small', texts)
		 * _out.json(result.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the embeddings model to use, for example: `text-embedding-3-small`.
		 * @param inputs - List of text inputs. Each element must be a plain text string.
		 * @returns Object with the API response, including the generated vectors for each text and usage metadata.
		 */
		(model: string, inputs: Values): Values;
		/**
		 * Generates vector embeddings for multiple text inputs by explicitly specifying the model to use and additional options. The list must contain text values only.
		 *
		 * @example
		 * ```javascript
		 * const texts = _val.list()
		 *     .add('The sky is blue.')
		 *     .add('The grass is green.')
		 * 
		 * const options = _val.map().set('dimensions', 512)
		 * 
		 * const result = client.embeddings('text-embedding-3-small', texts, options)
		 * _out.json(result.toJSON())
		 * ```
		 *
		 * @param model - Identifier of the embeddings model to use, for example: `text-embedding-3-small`.
		 * @param inputs - List of text inputs. Each element must be a plain text string.
		 * @param options - Additional options: `dimensions` (number of vector dimensions), `encoding_format` (`float` or `base64`), `user` (end-user identifier).
		 * @returns Object with the API response, including the generated vectors for each text and usage metadata.
		 */
		(model: string, inputs: Values, options: Values): Values;
		/**
		 * Generates vector embeddings for multiple text inputs using the configured model. The list must contain text values only.
		 *
		 * @example
		 * ```javascript
		 * const texts = _val.list()
		 *     .add('The sky is blue.')
		 *     .add('The grass is green.')
		 * 
		 * const result = client.embeddings(texts)
		 * _out.json(result.toJSON())
		 * ```
		 *
		 * @param inputs - List of text inputs. Each element must be a plain text string.
		 * @returns Object with the API response, including the generated vectors for each text and usage metadata.
		 */
		(inputs: Values): Values;
		/**
		 * Generates vector embeddings for multiple text inputs using the configured model, with additional options. The list must contain text values only.
		 *
		 * @example
		 * ```javascript
		 * const texts = _val.list()
		 *     .add('The sky is blue.')
		 *     .add('The grass is green.')
		 * 
		 * const options = _val.map().set('dimensions', 512)
		 * 
		 * const result = client.embeddings(texts, options)
		 * _out.json(result.toJSON())
		 * ```
		 *
		 * @param inputs - List of text inputs. Each element must be a plain text string.
		 * @param options - Additional options: `dimensions` (number of vector dimensions), `encoding_format` (`float` or `base64`), `user` (end-user identifier).
		 * @returns Object with the API response, including the generated vectors for each text and usage metadata.
		 */
		(inputs: Values, options: Values): Values;
	}
	getMaxToolLoops: {
		/**
		 * Gets the configured maximum number of tool call loops.
		 *
		 * @example
		 * ```javascript
		 * const maxLoops = client.getMaxToolLoops()
		 * _out.print(maxLoops)
		 * ```
		 *
		 * @returns Maximum number of tool loops.
		 */
		(): int;
	}
	getStreamKey: {
		/**
		 * Gets the key that identifies this client streaming.
		 *
		 * @example
		 * ```javascript
		 * _out.print(client.getStreamKey())
		 * ```
		 *
		 * @returns Streaming key or null if it is not defined.
		 */
		(): string;
	}
	instance: {
		/**
		 * Gets the internal OpenAI client instance for advanced direct use with the underlying library.
		 *
		 * @example
		 * ```javascript
		 * const openAIClient = client.instance()
		 * ```
		 *
		 * @returns OpenAI client instance.
		 */
		(): com.openai.client.OpenAIClient;
	}
	invokeTool: {
		(toolName: string, arguments: Values): Values;
	}
	isCancelled: {
		/**
		 * Checks whether the ongoing streaming of this client was cancelled. The state is reset whenever a new streaming is started.
		 *
		 * @example
		 * ```javascript
		 * if (client.isCancelled()) {
		 *     _log.info('Streaming cancelled.')
		 * }
		 * ```
		 *
		 * @returns True if the streaming was cancelled.
		 */
		(): boolean;
	}
	isInitialized: {
		/**
		 * Checks whether the AI client was successfully initialized for the configured provider.
		 *
		 * @example
		 * ```javascript
		 * if (!client.isInitialized()) {
		 *     _log.error('Client not initialized.')
		 * }
		 * ```
		 *
		 * @returns True if the client is initialized.
		 */
		(): boolean;
	}
	isStreaming: {
		/**
		 * Checks whether there is an active streaming registered with the given key.
		 *
		 * @example
		 * ```javascript
		 * if (client.isStreaming('conversation-'+ _user.code())) {
		 *     _log.info('There is already a streaming running.')
		 * }
		 * ```
		 *
		 * @param key - Streaming key previously defined with `streamKey`.
		 * @returns True if there is an active streaming with that key.
		 */
		(key: string): boolean;
	}
	isUsageTracking: {
		/**
		 * Checks whether the token counting on streaming is enabled.
		 *
		 * @example
		 * ```javascript
		 * if (client.isUsageTracking()) {
		 *     _log.info('The streaming tokens will be counted.')
		 * }
		 * ```
		 *
		 * @returns True if the token counting on streaming is enabled.
		 */
		(): boolean;
	}
	maxToolLoops: {
		/**
		 * Sets the maximum number of tool call cycles (tool loops) during a conversation. Prevents infinite loops when the model keeps invoking tools successively.
		 *
		 * @example
		 * ```javascript
		 * client.maxToolLoops(5)
		 * ```
		 *
		 * @param maxLoops - Maximum number of tool loops. Must be at least 1.
		 * @returns True if the value was applied successfully, false if the value is invalid.
		 */
		(maxLoops: int): boolean;
	}
	mcp: {
		/**
		 * Configures the MCP (Model Context Protocol) servers to use in chat and stream operations. Each server exposes tools that the model can invoke automatically during the conversation. Tools are available with the prefix `serverName__toolName`.
		 * Supported transport types:
		 * - `remote`: connects to an MCP server via HTTP Streamable (SSE/HTTP)
		 * - `stdio`: starts a local process and communicates via stdin/stdout
		 *
		 * @example
		 * ```javascript
		 * // Remote MCP server via HTTP
		 * const servers = _val.list()
		 *     .add(
		 *         _val.map()
		 *             .set('type', 'remote')
		 *             .set('name', 'myServer')
		 *             .set('url', 'https://mcp.example.com')
		 *             .set('endpoint', '/mcp')
		 *             .set('headers',
		 *                 _val.map().set('Authorization', 'Bearer YOUR_TOKEN')
		 *             )
		 *     )
		 * 
		 * client.mcp(servers)
		 * 
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Use the available tool.'))
		 * 
		 * const response = client.chat(messages)
		 * _out.json(response.toJSON())
		 * ```
		 *
		 * @param configs - List of MCP server configurations. Each entry is an object with the following fields:
		 *   **Common fields:**
		 *   - `type` _(required)_: transport type — `remote` or `stdio`
		 *   - `name` _(optional)_: server name, used as a prefix for tools. If omitted, it is auto-generated
		 *   **For `type: remote`:**
		 *   - `url` _(required)_: base URL of the MCP server, e.g. `https://mcp.example.com`
		 *   - `endpoint` _(optional)_: MCP endpoint path. Default: `/mcp`
		 *   - `headers` _(optional)_: object with additional HTTP headers, e.g. `Authorization`
		 *   **For `type: stdio`:**
		 *   - `command` _(required)_: command to execute
		 *   - `args` _(optional)_: list of command arguments
		 *   - `env` _(optional)_: object with environment variables
		 */
		(configs: Values): void;
	}
	model: {
		/**
		 * Sets the AI model to use in chat, stream and embeddings operations. The model is validated against the list of available models on the provider.
		 *
		 * @example
		 * ```javascript
		 * const ok = client.model('gpt-4o')
		 * if (!ok) {
		 *     _log.error('Invalid or unavailable model.')
		 * }
		 * ```
		 *
		 * @param model - Identifier of the model to use, for example: `gpt-4o`.
		 * @returns True if the model is valid and was set, false otherwise.
		 */
		(model: string): boolean;
	}
	models: {
		/**
		 * Lists all models available on the configured AI provider.
		 *
		 * @example
		 * ```javascript
		 * const models = client.models()
		 * _out.json(modelos.toJSON())
		 * ```
		 *
		 * @returns List of available models, each as an object with its metadata.
		 */
		(): Values;
	}
	provider: {
		/**
		 * Switches the AI provider and reinitializes the client with the new provider settings defined in the application configuration file.
		 *
		 * @example
		 * ```javascript
		 * const switched = client.provider('anthropic')
		 * if (switched) {
		 *     _log.info('Provider switched successfully.')
		 * }
		 * ```
		 *
		 * @param provider - Name of the AI provider as defined in the application settings.
		 * @returns True if the provider was switched successfully, false otherwise.
		 */
		(provider: string): boolean;
	}
	stream: {
		/**
		 * Runs a streaming conversation explicitly specifying the model to use, overriding the default configured model, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Tell me a short story.'))
		 * 
		 * client.stream('gpt-4o-mini', messages, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * })
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 */
		(model: string, messages: Values, onToken: java.util.function.Consumer): void;
		/**
		 * Runs a streaming conversation explicitly specifying the model to use, with MCP tool support via callback, overriding the default configured model, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'What time is it?'))
		 * 
		 * client.stream('gpt-4o-mini', messages, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * }, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null
		 * })
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 */
		(model: string, messages: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
		/**
		 * Runs a streaming conversation explicitly specifying the model to use, with additional options, overriding the default configured model, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map().set('temperature', 0.7)
		 * 
		 * client.stream('gpt-4o-mini', messages, options, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * })
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 */
		(model: string, messages: Values, options: Values, onToken: java.util.function.Consumer): void;
		/**
		 * Runs a streaming conversation explicitly specifying the model to use, with additional options and MCP tool support via callback, overriding the default configured model, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map().set('temperature', 0.7)
		 * 
		 * client.stream('gpt-4o-mini', messages, options, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * }, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null
		 * })
		 * ```
		 *
		 * @param model - Identifier of the model to use in this call.
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 */
		(model: string, messages: Values, options: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
		/**
		 * Runs a streaming conversation with the configured AI model, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Tell me a short story.'))
		 * 
		 * client.stream(messages, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * })
		 * ```
		 *
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 */
		(messages: Values, onToken: java.util.function.Consumer): void;
		/**
		 * Runs a streaming conversation with the configured AI model, with MCP tool support via callback, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'What time is it?'))
		 * 
		 * client.stream(messages, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * }, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null
		 * })
		 * ```
		 *
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 */
		(messages: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
		/**
		 * Runs a streaming conversation with the configured AI model, with additional options, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map().set('temperature', 0.7)
		 * 
		 * client.stream(messages, options, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * })
		 * ```
		 *
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 */
		(messages: Values, options: Values, onToken: java.util.function.Consumer): void;
		/**
		 * Runs a streaming conversation with the configured AI model, with additional options and MCP tool support via callback, processing each token as it is generated.
		 *
		 * @example
		 * ```javascript
		 * const messages = _val.list()
		 *     .add(_val.map().set('role', 'user').set('content', 'Hello!'))
		 * 
		 * const options = _val.map().set('temperature', 0.7)
		 * 
		 * client.stream(messages, options, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * }, (toolName, args, mcpClient, tool) => {
		 *     _log.info('Tool invoked: ' + toolName)
		 *     return null
		 * })
		 * ```
		 *
		 * @param messages - List of conversation messages. The `content` can be text or, on the `user` messages, a list of parts with `type` `text`, `image_url`, `file` or `input_audio`.
		 * @param options - Additional options, with the same names as the API:
		 *   - Generation: `temperature` (0.0–2.0), `top_p`, `frequency_penalty` (-2.0–2.0), `presence_penalty` (-2.0–2.0), `seed`, `n`, `stop` (text or list of texts)
		 *   - Limits: `max_tokens`, `max_completion_tokens`
		 *   - Reasoning and format: `reasoning_effort` (`none` to `max`), `verbosity` (`low`, `medium`, `high`), `response_format` for the answer in JSON (`text`, `json_object` or `json_schema`)
		 *   - Tools: `parallel_tool_calls`, ignored when there are no tools configured
		 *   - Diagnostics: `logprobs`, `top_logprobs` (0–20)
		 *   - Identification and infrastructure: `user`, `safety_identifier`, `prompt_cache_key`, `store`, `service_tier`
		 * @param onToken - Callback invoked for each token received, receiving the response chunk as argument.
		 * @param toolCallback - Callback invoked before each tool execution. Return null for normal execution or a Values to override the result.
		 */
		(messages: Values, options: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
	}
	streamKey: {
		/**
		 * Sets the key that identifies this client streaming, allowing it to be cancelled from another request or process through the `cancelStream` method. The key is registered when the streaming starts and removed when it ends. If a streaming is already active with the same key, that previous streaming is cancelled.
		 *
		 * @example
		 * ```javascript
		 * client.streamKey('conversation-'+ _user.code())
		 * 
		 * client.stream(messages, (chunk) => {
		 *     _out.print(chunk.get('choices').get(0).get('delta').get('content'))
		 * })
		 * ```
		 *
		 * @param key - Unique key that identifies the streaming. Use null or empty to not register the streaming.
		 * @returns The client instance itself, allowing chained calls.
		 */
		(key: string): Client;
	}
	usage: {
		/**
		 * Gets the tokens consumed in the last `chat`, `stream` or `embeddings` execution, summing every request made to the provider, including the tool call loops.
		 * The counters are normalized and always have the same meaning, whatever the provider is:
		 * - `input`: input tokens, always including the ones that came from the cache
		 * - `output`: generated tokens
		 * - `cached`: input tokens read from the cache
		 * - `cache_write`: input tokens written to the cache
		 * - `reasoning`: reasoning tokens, already included in `output`
		 * - `audio_input`: audio tokens sent, already included in `input`
		 * - `audio_output`: audio tokens generated, already included in `output`
		 * - `total`: total tokens
		 * - `requests`: number of requests made to the provider
		 * - `raw`: original counters exactly as the provider returned them on the last request
		 * On streaming the counters are only available at the end, because the provider sends them in the last chunk.
		 *
		 * @example
		 * ```javascript
		 * const response = client.chat(messages)
		 * 
		 * const tokens = client.usage()
		 * _log.info('Input: '+ tokens.getLong('input')
		 *     +' | Output: '+ tokens.getLong('output')
		 *     +' | Cache: '+ tokens.getLong('cached'))
		 * ```
		 *
		 * @returns Object with the normalized token counters of the last execution.
		 */
		(): Values;
		/**
		 * Normalizes the token counters of a response returned by any provider, accepting the full `chat` response, a `stream` chunk, the `embeddings` response or just the counters object.
		 * It recognizes the several forms used by the APIs, for example `prompt_tokens` and `completion_tokens` (OpenAI), `input_tokens` and `output_tokens` (Anthropic), `promptTokenCount` and `candidatesTokenCount` (Google) or `prompt_eval_count` and `eval_count` (Ollama), as well as the several forms of reporting the cache: `prompt_tokens_details.cached_tokens`, `cache_read_input_tokens`, `cachedContentTokenCount` or `prompt_cache_hit_tokens`.
		 *
		 * @example
		 * ```javascript
		 * const response = client.chat(messages)
		 * const tokens = client.usage(response)
		 * 
		 * _out.json(tokens.toJSON())
		 * ```
		 *
		 * @param response - Response, streaming chunk or counters object to normalize.
		 * @returns Object with the normalized token counters, all zero if the response does not include them.
		 */
		(response: Values): Values;
	}
	usageTracking: {
		/**
		 * Enables or disables the token counting on streaming, which is enabled by default.
		 * When enabled the `stream_options.include_usage` parameter is sent so that the provider returns the counters in the last chunk. Only disable it if the provider does not support that parameter.
		 *
		 * @example
		 * ```javascript
		 * client.usageTracking(false)
		 * ```
		 *
		 * @param enabled - True to request the token counters on streaming.
		 * @returns The client instance itself, allowing chained calls.
		 */
		(enabled: boolean): Client;
	}
}
export default Client;