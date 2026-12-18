import {org} from '../types';
import Values from './Values';

/**
 * AI PostgreVectorStore
 * 
 * Vector storage based on PostgreSQL with the pgvector extension.
 * 
 * Allows storing, searching and managing documents with their vector embeddings in provider-isolated collections. Supports cosine similarity search, metadata filtering and batch insertion with atomic transaction.
 * 
 * The `pgvector` extension is verified and installed automatically if not present. Support tables are created automatically on first initialization.
 * 
 * @example
 * ```javascript
 * const vector = _ai.vector('default')
 * const client = _ai.client()
 * const chunker = _ai.contextRetrievalChunker()
 * 
 * // Create the collection if it does not yet exist
 * if (!vector.collectionExists('netuno')) {
 *     vector.createCollection('netuno', 768)
 * }
 * 
 * // Recursively collect all Markdown files
 * const files = collectFiles(_app.folder(_app.pathStorage() + '/netuno_docs'))
 * 
 * for (const path of files) {
 *     const file = _app.file(path)
 *     if (file.exists()) {
 *         const content = file.input().readAllAndClose()
 *         const chunks = chunker.markdown(content, 1500 * 3, 400)
 *         for (const chunk of chunks) {
 *             const options = _val.init()
 *                 .set('encoding_format', 'float')
 *                 .set('dimensions', 768)
 *             const embeddingResponse = client.embeddings(
 *                 'embeddinggemma:latest',
 *                 chunk.get('text'),
 *                 options
 *             )
 *             const embedding = embeddingResponse.get('data').get(0).get('embedding')
 *             vector.add('netuno', embedding, chunk.get('text'), null)
 *         }
 *     }
 * }
 * 
 * function collectFiles(folder) {
 *     const list = _val.list()
 *     folder.list().forEach(item => {
 *         if (item.isDirectory()) {
 *             collectFiles(item).forEach(f => list.add(f))
 *         } else {
 *             const path = item.fullPath()
 *             if (path.endsWith('.md') || path.endsWith('.mdx')) {
 *                 list.add(path)
 *             }
 *         }
 *     })
 *     return list
 * }
 * ```
*/
interface PostgreVectorStore {
	add: {
		/**
		 * Inserts or updates a document in a collection with an explicit ID. If the collection does not yet exist, it is created automatically with the dimensions of the provided embedding. If a document with the same ID already exists, the content, embedding and metadata are updated.
		 *
		 * @example
		 * ```javascript
		 * const options = _val.init()
		 *     .set('encoding_format', 'float')
		 *     .set('dimensions', 768)
		 * 
		 * const embeddingResponse = client.embeddings('embeddinggemma:latest', 'Document text.', options)
		 * const embedding = embeddingResponse.get('data').get(0).get('embedding')
		 * 
		 * vector.add('netuno', 'doc-001', embedding, 'Document text.', _val.map().set('source', 'web'))
		 * ```
		 *
		 * @param collection - Name of the collection where the document will be inserted.
		 * @param id - Unique identifier of the document. If null or empty, a UUID is auto-generated.
		 * @param embedding - List of numeric values representing the document vector.
		 * @param text - Textual content of the document to store.
		 * @param metadata - Object with arbitrary metadata associated with the document, usable for filtering in searches. Can be null.
		 */
		(collection: string, id: string, embedding: Values, text: string, metadata: Values): void;
		/**
		 * Inserts or updates a document in a collection with an auto-generated ID. If the collection does not yet exist, it is created automatically with the dimensions of the provided embedding. If a document with the same ID already exists, the content, embedding and metadata are updated.
		 *
		 * @example
		 * ```javascript
		 * const options = _val.init()
		 *     .set('encoding_format', 'float')
		 *     .set('dimensions', 768)
		 * 
		 * const embeddingResponse = client.embeddings('embeddinggemma:latest', 'Document text.', options)
		 * const embedding = embeddingResponse.get('data').get(0).get('embedding')
		 * 
		 * vector.add('netuno', embedding, 'Document text.', _val.map().set('source', 'web'))
		 * ```
		 *
		 * @param collection - Name of the collection where the document will be inserted.
		 * @param embedding - List of numeric values representing the document vector.
		 * @param text - Textual content of the document to store.
		 * @param metadata - Object with arbitrary metadata associated with the document, usable for filtering in searches. Can be null.
		 */
		(collection: string, embedding: Values, text: string, metadata: Values): void;
	}
	addBatch: {
		/**
		 * Inserts or updates multiple documents in a collection in a single atomic transaction. If any document fails, the entire operation is rolled back. Each item in the list must be an object with the fields `text` (required), `embedding` (required), `id` (optional, auto-generated if absent) and `metadata` (optional).
		 *
		 * @example
		 * ```javascript
		 * const options = _val.init().set('encoding_format', 'float').set('dimensions', 768)
		 * 
		 * const documents = _val.list()
		 * 
		 * const texts = _val.list().add('First document.').add('Second document.')
		 * const embeddingResponse = client.embeddings('embeddinggemma:latest', texts, options)
		 * 
		 * const data = embeddingResponse.get('data')
		 * for (let i = 0; i < data.size(); i++) {
		 *     const item = data.get(i)
		 *     documents.add(
		 *         _val.map()
		 *             .set('text', texts.get(i))
		 *             .set('embedding', item.get('embedding'))
		 *             .set('metadata', _val.map().set('index', i))
		 *     )
		 * }
		 * 
		 * vector.addBatch('netuno', documents)
		 * ```
		 *
		 * @param collection - Name of the collection where the documents will be inserted.
		 * @param documents - List of documents. Each item must contain: `text` (document text), `embedding` (numeric vector), `id` (optional) and `metadata` (optional).
		 */
		(collection: string, documents: Values): void;
	}
	collectionExists: {
		/**
		 * Checks whether a collection exists for the configured provider.
		 *
		 * @example
		 * ```javascript
		 * if (!store.collectionExists('articles')) {
		 *     store.createCollection('articles', 1536)
		 * }
		 * ```
		 *
		 * @param collection - Name of the collection to check.
		 * @returns True if the collection exists, false otherwise.
		 */
		(collection: string): boolean;
	}
	count: {
		/**
		 * Returns the total number of documents in a collection for the configured provider.
		 *
		 * @example
		 * ```javascript
		 * const total = store.count('articles')
		 * _log.info('Total documents: ' + total)
		 * ```
		 *
		 * @param collection - Name of the collection to count.
		 * @returns Total number of documents in the collection. Returns 0 if the collection does not exist or is empty.
		 */
		(collection: string): int;
	}
	createCollection: {
		/**
		 * Explicitly creates a collection with a fixed number of dimensions. If the collection already exists, the operation is silently ignored and returns `false`. Normally there is no need to call this method directly, as the collection is created automatically on the first call to `add` or `addBatch`.
		 *
		 * @example
		 * ```javascript
		 * const created = store.createCollection('articles', 1536)
		 * if (created) {
		 *     _log.info('Collection created successfully.')
		 * }
		 * ```
		 *
		 * @param collection - Name of the collection to create.
		 * @param dimensions - Number of dimensions of the vectors in this collection. Must be greater than zero and consistent with the embeddings model used.
		 * @returns True if the collection was created, false if it already existed.
		 */
		(collection: string, dimensions: int): boolean;
	}
	delete: {
		/**
		 * Removes a specific document from a collection by its ID. If the ID does not exist, the operation is silently ignored.
		 *
		 * @example
		 * ```javascript
		 * store.delete('articles', 'doc-001')
		 * ```
		 *
		 * @param collection - Name of the collection containing the document.
		 * @param id - Unique identifier of the document to remove.
		 */
		(collection: string, id: string): void;
	}
	deleteByMetadata: {
		/**
		 * Removes all documents from a collection that match the provided metadata filter. The filter is mandatory and cannot be null or empty, to prevent accidental deletion of the entire collection. To delete the entire collection use `deleteCollection`.
		 *
		 * @example
		 * ```javascript
		 * const filter = _val.map().set('source', 'web')
		 * 
		 * store.deleteByMetadata('articles', filter)
		 * _log.info('Documents with source=web removed.')
		 * ```
		 *
		 * @param collection - Name of the collection from which documents will be removed.
		 * @param metadataFilter - Object with key-value pairs identifying the documents to remove. Cannot be null or empty.
		 */
		(collection: string, metadataFilter: Values): void;
	}
	deleteCollection: {
		/**
		 * Removes an entire collection and all its documents. The operation is cascading: deleting the collection automatically deletes all associated documents.
		 *
		 * @example
		 * ```javascript
		 * store.deleteCollection('articles')
		 * ```
		 *
		 * @param collection - Name of the collection to remove.
		 */
		(collection: string): void;
	}
	getAll: {
		/**
		 * Returns all documents in a collection, without any filtering.
		 *
		 * @example
		 * ```javascript
		 * const documents = store.getAll('articles')
		 * 
		 * for (const doc of documents) {
		 *     _log.info(doc.get('id') + ' | ' + doc.get('text'))
		 * }
		 * ```
		 *
		 * @param collection - Name of the collection to query.
		 * @returns List of all documents in the collection. Each item contains: `id`, `text`, `embedding`, `metadata` and `timestamp`.
		 */
		(collection: string): Values;
		/**
		 * Returns all documents in a collection that match the provided metadata filter. The filter is applied as exact JSON subset matching (PostgreSQL `@>` operator). For list values, `= ANY()` is used instead of the subset operator.
		 *
		 * @example
		 * ```javascript
		 * const filter = _val.map().set('source', 'web')
		 * 
		 * const documents = store.getAll('articles', filter)
		 * 
		 * for (const doc of documents) {
		 *     _log.info(doc.get('id') + ' | ' + doc.get('text'))
		 * }
		 * ```
		 *
		 * @param collection - Name of the collection to query.
		 * @param metadataFilter - Object with key-value pairs to filter documents by their metadata. If null or empty, all documents are returned.
		 * @returns List of matching documents. Each item contains: `id`, `text`, `embedding`, `metadata` and `timestamp`.
		 */
		(collection: string, metadataFilter: Values): Values;
	}
	getProvider: {
		(): string;
	}
	init: {
		(): void;
	}
	isInitialized: {
		(): boolean;
	}
	listCollections: {
		/**
		 * Lists all existing collections for the configured provider, including the number of dimensions and the total number of documents in each one.
		 *
		 * @example
		 * ```javascript
		 * const collections = store.listCollections()
		 * 
		 * for (const c of collections) {
		 *     _log.info(c.get('name') + ' | dims: ' + c.get('dimensions') + ' | docs: ' + c.get('count'))
		 * }
		 * ```
		 *
		 * @returns List of collections, each with the fields: `name` (collection name), `dimensions` (number of dimensions) and `count` (total number of documents).
		 */
		(): Values;
	}
	provider: {
		(provider: string): org.netuno.tritao.ai.vector.VectorStore;
	}
	search: {
		/**
		 * Searches for the most similar documents to the provided embedding in a collection, using cosine distance. Returns the `topK` closest documents, ordered by descending similarity score.
		 *
		 * @example
		 * ```javascript
		 * const results = store.search('articles', embedding, 5)
		 * 
		 * for (const r of results) {
		 *     _log.info('Score: ' + r.get('score') + ' | ' + r.get('text'))
		 * }
		 * ```
		 *
		 * @param collection - Name of the collection where the search will be performed.
		 * @param embedding - Query vector to compare against stored documents.
		 * @param topK - Maximum number of results to return.
		 * @returns List of matching documents, each with the fields: `id`, `text`, `embedding`, `metadata`, `score` (0.0–1.0) and `timestamp`.
		 */
		(collection: string, embedding: Values, topK: int): Values;
		/**
		 * Searches for the most similar documents to the provided embedding in a collection, with additional metadata filtering. The filter is applied as exact JSON subset matching (PostgreSQL `@>` operator). Returns the `topK` closest documents that satisfy the filter, ordered by descending similarity score.
		 *
		 * @example
		 * ```javascript
		 * const filter = _val.map().set('source', 'pdf')
		 * 
		 * const results = store.search('articles', embedding, 5, filter)
		 * 
		 * for (const r of results) {
		 *     _log.info('Score: ' + r.get('score') + ' | ' + r.get('text'))
		 * }
		 * ```
		 *
		 * @param collection - Name of the collection where the search will be performed.
		 * @param embedding - Query vector to compare against stored documents.
		 * @param topK - Maximum number of results to return.
		 * @param filter - Metadata object to filter results. Only documents whose metadata contains all key-value pairs of the filter are returned.
		 * @returns List of matching documents, each with the fields: `id`, `text`, `embedding`, `metadata`, `score` (0.0–1.0) and `timestamp`.
		 */
		(collection: string, embedding: Values, topK: int, filter: Values): Values;
	}
}
export default PostgreVectorStore;