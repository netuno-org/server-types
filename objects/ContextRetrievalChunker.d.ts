import {} from '../types';
import Values from './Values';
import Client from './Client';

interface ContextRetrievalChunker {
	chunk: {
		(content: string): Values;
		(content: string, chunkSize: int, overlap: int): Values;
		(content: string, options: Values): Values;
	}
	chunkSize: {
		(chunkSize: int): ContextRetrievalChunker;
	}
	contextualize: {
		(client: Client, document: string, chunks: Values): Values;
		(client: Client, document: string, chunks: Values, options: Values): Values;
	}
	countTokens: {
		(text: string): int;
		(text: string, encoding: string): int;
	}
	embed: {
		(embed: string): ContextRetrievalChunker;
	}
	encoding: {
		(encoding: string): ContextRetrievalChunker;
	}
	getChunkSize: {
		(): int;
	}
	getEmbed: {
		(): string;
	}
	getEncoding: {
		(): string;
	}
	getMetadata: {
		(): Values;
	}
	getMinChunkSize: {
		(): int;
	}
	getOverlap: {
		(): int;
	}
	getSource: {
		(): string;
	}
	getUnit: {
		(): string;
	}
	headingPath: {
		(headingPath: boolean): ContextRetrievalChunker;
	}
	isHeadingPath: {
		(): boolean;
	}
	isPrependHeading: {
		(): boolean;
	}
	isSplitOnHeadings: {
		(): boolean;
	}
	isStripDataUri: {
		(): boolean;
	}
	isStripHtmlComments: {
		(): boolean;
	}
	markdown: {
		(markdown: string): Values;
		(markdown: string, chunkSize: int, overlap: int): Values;
		(markdown: string, options: Values): Values;
	}
	metadata: {
		(metadata: Values): ContextRetrievalChunker;
	}
	minChunkSize: {
		(minChunkSize: int): ContextRetrievalChunker;
	}
	overlap: {
		(overlap: int): ContextRetrievalChunker;
	}
	pdf: {
		(pdfText: string): Values;
		(pdfText: string, chunkSize: int, overlap: int): Values;
		(pdfText: string, options: Values): Values;
	}
	prependHeading: {
		(prependHeading: boolean): ContextRetrievalChunker;
	}
	source: {
		(source: string): ContextRetrievalChunker;
	}
	splitOnHeadings: {
		(splitOnHeadings: boolean): ContextRetrievalChunker;
	}
	stripDataUri: {
		(stripDataUri: boolean): ContextRetrievalChunker;
	}
	stripHtmlComments: {
		(stripHtmlComments: boolean): ContextRetrievalChunker;
	}
	text: {
		(text: string): Values;
		(text: string, chunkSize: int, overlap: int): Values;
		(text: string, options: Values): Values;
	}
	unit: {
		(unit: string): ContextRetrievalChunker;
	}
}
export default ContextRetrievalChunker;