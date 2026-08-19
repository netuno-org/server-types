import {com, java, org} from '../types';
import Values from './Values';

interface Client {
	cancel: {
		(): boolean;
	}
	cancelStream: {
		(key: string): boolean;
	}
	chat: {
		(model: string, messages: Values): Values;
		(model: string, messages: Values, options: Values): Values;
		(model: string, messages: Values, options: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
		(model: string, messages: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
		(messages: Values): Values;
		(messages: Values, options: Values): Values;
		(messages: Values, options: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
		(messages: Values, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): Values;
	}
	embeddings: {
		(input: string): Values;
		(model: string, input: string): Values;
		(model: string, input: string, options: Values): Values;
		(model: string, inputs: Values): Values;
		(model: string, inputs: Values, options: Values): Values;
		(inputs: Values): Values;
		(inputs: Values, options: Values): Values;
	}
	getMaxToolLoops: {
		(): int;
	}
	getStreamKey: {
		(): string;
	}
	instance: {
		(): com.openai.client.OpenAIClient;
	}
	invokeTool: {
		(toolName: string, arguments: Values): Values;
	}
	isCancelled: {
		(): boolean;
	}
	isInitialized: {
		(): boolean;
	}
	isStreaming: {
		(key: string): boolean;
	}
	isUsageTracking: {
		(): boolean;
	}
	maxToolLoops: {
		(maxLoops: int): boolean;
	}
	mcp: {
		(configs: Values): void;
	}
	model: {
		(model: string): boolean;
	}
	models: {
		(): Values;
	}
	provider: {
		(provider: string): boolean;
	}
	stream: {
		(model: string, messages: Values, onToken: java.util.function.Consumer): void;
		(model: string, messages: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
		(model: string, messages: Values, options: Values, onToken: java.util.function.Consumer): void;
		(model: string, messages: Values, options: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
		(messages: Values, onToken: java.util.function.Consumer): void;
		(messages: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
		(messages: Values, options: Values, onToken: java.util.function.Consumer): void;
		(messages: Values, options: Values, onToken: java.util.function.Consumer, toolCallback: org.netuno.tritao.ai.client.Client$ToolCallback): void;
	}
	streamKey: {
		(key: string): Client;
	}
	usage: {
		(): Values;
		(response: Values): Values;
	}
	usageTracking: {
		(enabled: boolean): Client;
	}
}
export default Client;