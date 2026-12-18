import {java} from '../types';
import Values from '../objects/Values';
import DBBatch from '../objects/DBBatch';
import DBCheckExists from '../objects/DBCheckExists';
import DBColumn from '../objects/DBColumn';
import DBFormOperation from '../objects/DBFormOperation';
import DBFormWhere from '../objects/DBFormWhere';
import DBIndex from '../objects/DBIndex';
import DBFormLink from '../objects/DBFormLink';
import DBFormRelationship from '../objects/DBFormRelationship';
import DBFormPagination from '../objects/DBFormPagination';
import DBSearchResult from '../objects/DBSearchResult';
import DBSequence from '../objects/DBSequence';
import DBTable from '../objects/DBTable';

/**
 * DB
 * 
 * Datasource loading resource.
 * 
 * This resource allows you to load the datasource that suits you best, supports connection to MariaDB, MSSQLServer, PostgreSQL, H2 and Oracle.
 * 
 * @example
 * ```javascript
 * // Be careful when entering parameters in queries,
 * // you must not use the string concatenation
 * // to ensure security against SQL Injection as it follows:
 * 
 * const NOK = _db.query(
 *   'select * from client where id = '+ _req.getString('id')
 * );
 * 
 * // WARNING: The above example is incorrect.
 * // Follow the pattern below to ensure safety
 * // when injecting parameters:
 * 
 * const OK = _db.query(
 *   'select * from client where id = ?', _val.list().add( _req.getString('id') )
 * );
 * ```
*/
interface DB {
	all: {
		/**
		 * Selects all the data from a table.
		 *
		 * @example
		 * ```javascript
		 * _db.all('client');
		 * ```
		 *
		 * @param table - Table's name where the query is going to be executed.
		 * @returns The data found on the table or null if it does not exist.
		 */
		(table: string): Values[];
	}
	batch: {
		/**
		 * Starts batch processing of database executions.
		 *
		 * @example
		 * ```javascript
		 * const batchParameters = _db.batch(`
		 *         insert into product(id, uid, name, price, active)
		 *         values(nextval('product_id'), ?, ?, ?, true)
		 *     `)
		 *     .put(_uid.generate(), "Netuno Batch 1", 3.2)
		 *     .put(_uid.generate(), "Netuno Batch 2", 5.4)
		 * const results = batchParameters.execute()
		 * ```
		 *
		 * @returns Batch execution manager.
		 */
		(): DBBatch;
		/**
		 * Starts the batch processing of executions in the database, based on a single command that will be executed multiple times with variation of the data.
		 *
		 * @example
		 * ```javascript
		 * const batchParameters = _db.batch(`
		 *         insert into product(id, uid, name, price, active)
		 *         values(nextval('product_id'), ?, ?, ?, true)
		 *     `)
		 *     .put(_uid.generate(), "Netuno Batch 1", 3.2)
		 *     .put(_uid.generate(), "Netuno Batch 2", 5.4)
		 * const results = batchParameters.execute()
		 * ```
		 *
		 * @param sqlCommand - SQL command that will be used as the basis for all interactions.
		 * @returns Batch execution manager.
		 */
		(sqlCommand: string): DBBatch;
	}
	checkExists: {
		/**
		 * Checks if sequences, tables, columns and indexes exist in the database.
		 *
		 * @example
		 * ```javascript
		 * if (!_db.checkExists().table("client")) {
		 *     _db.table().create(
		 *         "client",
		 *         _db.column().setName("id").setType("int").setPrimaryKey(true),
		 *         _db.column().setName("name").setType("varchar").setNotNull(true).setDefault()
		 *     );
		 * }
		 * ```
		 *
		 */
		(): DBCheckExists;
	}
	column: {
		/**
		 * Performs the manipulation of columns in the database.
		 *
		 * @example
		 * ```javascript
		 * if (!_db.checkExists().column("client", "description")) {
		 *     _db.column().rename(
		 *         "client", // Table
		 *         "description", // Old Name
		 *         "name" // New Name
		 *     );
		 * }
		 * ```
		 *
		 */
		(): DBColumn;
	}
	config: {
		/**
		 * Gets the connection configuration to the database being used.
		 * The connection details are defined in the application environment configuration document, more information in the [Multiple Databases](/docs/academy/server/database/multiple-databases) tutorial.
		 *
		 * @example
		 * ```javascript
		 * _header.contentTypePlain()
		 * 
		 * const db_DEFAULT_Config = _db.getConfig()
		 * _out.print(`The DEFAULT DB connection is: ${db_DEFAULT_Config.toJSON()}\n`)
		 * 
		 * const db_OTHER_Config = _db.init("countries").getConfig()
		 * _out.print(`The OTHER DB connection is: ${db_OTHER_Config.toJSON()}\n`)
		 * 
		 * ```
		 *
		 * @returns Configuration of the connection to the database being used.
		 */
		(): Values;
	}
	date: {
		/**
		 * Gets the current date to be used in database operations.
		 *
		 * @returns Current date.
		 */
		(): java.sql.Date;
		/**
		 * Through the long number that identifies the exact date, it creates a new Date object to be used in database operations.
		 *
		 * @param time - Long number for the exact date.
		 * @returns New object of type: _java.sql.Date_
		 */
		(time: long): java.sql.Date;
		/**
		 * With the text content you get the date object to be used in database operations.
		 *
		 * @param text - Text containing date in the format: `yyyy-MM-dd`
		 * @returns Date obtained from the text.
		 */
		(text: string): java.sql.Date;
		/**
		 * Using the Instant object, it creates a new Date object with java.sql.**Date.from**, to be used in database operations.
		 *
		 * @param instant - Object of type: _java.time.Instant_
		 * @returns New object of type: _java.util.Date_
		 */
		(instant: java.time.Instant): java.util.Date;
		/**
		 * Using the LocalDateTime object, it creates a new Date object to be used in database operations.
		 *
		 * @param localDate - Object of type: _java.time.LocalDate_
		 * @returns New object of type: _java.sql.Date_
		 */
		(localDate: java.time.LocalDate): java.sql.Date;
	}
	delete: {
		/**
		 * Performs the deletion of records in the database based on the UID.
		 *
		 * @example
		 * ```javascript
		 * // Executa a eliminação através do uid
		 * 
		 * const uid = "1d8722f4-fa28-4a08-8098-6dd5cab1b212";
		 * 
		 * const result = _db.delete(
		 *     "client",
		 *     uid
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table's name in the database.
		 * @param uid - Record's UID to be deleted.
		 * @returns Number of records affected by the deletion.
		 */
		(table: string, uid: string): long;
		/**
		 * Performs the deletion of records in the database based on the ID or UID passed on the data object.
		 *
		 * @example
		 * ```javascript
		 * // Performs data deletion via ID or UID
		 * 
		 * const result = _db.delete(
		 *     "client",
		 *     _val.map().set("id", 1)
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table name in the database.
		 * @param data - Data structure that should be deleted based on your ID or UID.
		 * @returns Number of records affected by deletion.
		 */
		(table: string, data: java.util.Map): long;
		/**
		 * Performs the deletion of records in the database based on the ID.
		 *
		 * @example
		 * ```javascript
		 * // Performs data deletion via ID
		 * 
		 * const id = 1;
		 * 
		 * const result = _db.delete(
		 *     "client",
		 *     id
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table's name in the database.
		 * @param id - Record's ID to be deleted.
		 * @returns Number of records affected by the deletion.
		 */
		(table: string, id: long): long;
		/**
		 * Performs the deletion of records in the database based on the ID or UID passed on the data object.
		 *
		 * @example
		 * ```javascript
		 * // Performs data deletion via ID or UID
		 * 
		 * const result = _db.delete(
		 *     "client",
		 *     _val.map().set("id", 1)
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table name in the database.
		 * @param data - Data structure that should be deleted based on your ID or UID.
		 * @returns Number of records affected by deletion.
		 */
		(table: string, data: Values): long;
	}
	deleteIfExists: {
		/**
		 * Deletes a record if it exists.
		 *
		 * @example
		 * ```javascript
		 * const removed = _db.deleteIfExists(
		 *     'worker',
		 *     _val.map()
		 *         .set('name','Netuno')
		 * );
		 * if (removed) {
		 *   _log.info('There were records, therefore they were successfully removed.');
		 * }
		 * 
		 * ```
		 *
		 * @param table - Name of the table in the database from which the data should be deleted.
		 * @param data - Object with the data structure to be deleted.
		 * @returns If any records were found and deleted.
		 */
		(table: string, data: java.util.Map): boolean;
		/**
		 * Deletes a record if it exists.
		 *
		 * @example
		 * ```javascript
		 * const removed = _db.deleteIfExists(
		 *     'worker',
		 *     _val.map()
		 *         .set('name','Netuno')
		 * );
		 * if (removed) {
		 *   _log.info('There were records, therefore they were successfully removed.');
		 * }
		 * 
		 * ```
		 *
		 * @param table - Name of the table in the database from which the data should be deleted.
		 * @param data - Object with the data structure to be deleted.
		 * @returns If any records were found and deleted.
		 */
		(table: string, data: Values): boolean;
	}
	deleteMany: {
		/**
		 * Executes the deletion of multiple rows from a table using an Array of Objects or a List of Values. It's necessary that each object has the id or uid for the data that will be deleted.
		 *
		 * @example
		 * ```javascript
		 * var deletedData = _db.deleteMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('id', 1)
		 *         )
		 *         .add(_val.map()
		 *             .set('id', 2)
		 *         )
		 * );
		 * _out.json({deletedData: deletedData})
		 * ```
		 *
		 * @param table - Name of the table in the database from which the data will be deleted.
		 * @param dataItems - Array or list of objects identifying the data to be deleted.
		 * @returns Array with number of records affected by the deletion for each object inside the list.
		 */
		(table: string, dataItems: java.lang.Object[]): long[];
		/**
		 * Executes the deletion of multiple rows from a table using an Array of Objects or a List of Values. It's necessary that each object has the id or uid for the data that will be deleted.
		 *
		 * @example
		 * ```javascript
		 * var deletedData = _db.deleteMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('id', 1)
		 *         )
		 *         .add(_val.map()
		 *             .set('id', 2)
		 *         )
		 * );
		 * _out.json({deletedData: deletedData})
		 * ```
		 *
		 * @param table - Name of the table in the database from which the data will be deleted.
		 * @param dataItems - Array or list of objects identifying the data to be deleted.
		 * @returns Array with number of records affected by the deletion for each object inside the list.
		 */
		(table: string, dataItems: java.util.List): long[];
		/**
		 * Executes the deletion of multiple rows from a table using an Array of Objects or a List of Values. It's necessary that each object has the id or uid for the data that will be deleted.
		 *
		 * @example
		 * ```javascript
		 * var deletedData = _db.deleteMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('id', 1)
		 *         )
		 *         .add(_val.map()
		 *             .set('id', 2)
		 *         )
		 * );
		 * _out.json({deletedData: deletedData})
		 * ```
		 *
		 * @param table - Name of the table in the database from which the data will be deleted.
		 * @param dataItems - Array or list of objects identifying the data to be deleted.
		 * @returns Array with number of records affected by the deletion for each object inside the list.
		 */
		(table: string, dataItems: Values): long[];
	}
	escape: {
		/**
		 * It guarantees the encoding to define names in the database, usually quotation marks (**"**).
		 *
		 * @param data - Name that needs to be used in the database, such as table or column name
		 * @returns Safe name to use in databases, as in tables and columns.
		 */
		(data: string): string;
	}
	escapeEnd: {
		/**
		 * Gets the end encoding for defining names in the database, usually quotes (**"**).
		 *
		 * @returns End of names in database.
		 */
		(): string;
	}
	escapeStart: {
		/**
		 * Gets the start encoding for defining names in the database, usually quotes (**"**).
		 *
		 * @returns Beginning of names in database.
		 */
		(): string;
	}
	execute: {
		/**
		 * Execute commands directly on the database, commands such as inserts and updates can be executed as required.
		 *
		 * @example
		 * ```javascript
		 * const rowsAffected = _db.execute(`
		 *     insert into product(id, uid, name, price, active)
		 *     values(nextval('product_id'), '${_uid.generate()}', '${_db.sanitize('Netuno Insert Test 1')}', 3.2, true)
		 * `)
		 * ```
		 *
		 * @param sqlCommand - SQL command that will be executed directly on the database.
		 * @returns Number of lines affected by the executed command.
		 */
		(sqlCommand: string): int;
		/**
		 * Execute commands directly on the database, commands such as inserts and updates can be executed as required.
		 *
		 * @example
		 * ```javascript
		 * const rowsAffected = _db.execute(`
		 *     insert into product(id, uid, name, price, active)
		 *     values(nextval('product_id'), ?, ?, ?, true)
		 * `, _uid.generate(), "Netuno Insert Test 1", 3.2)
		 * ```
		 *
		 * @param sqlCommand - SQL command that will be executed directly on the database.
		 * @param params - The sequence of parameter values that are injected into the command.
		 * @returns Number of lines affected by the executed command.
		 */
		(sqlCommand: string, params: java.lang.Object[]): int;
		/**
		 * Execute commands directly on the database, commands such as inserts and updates can be executed as required.
		 *
		 * @example
		 * ```javascript
		 * const rowsAffected = _db.execute(`
		 *     insert into product(id, uid, name, price, active)
		 *     values(nextval('product_id'), ?, ?, ?, true)
		 *     `, _val.list()
		 *         .add(_uid.generate())
		 *         .add("Netuno Insert Test 1")
		 *         .add(3.2)
		 * )
		 * ```
		 *
		 * @param sqlCommand - SQL command that will be executed directly on the database.
		 * @param params - List of parameter values that are injected into the command.
		 * @returns Number of lines affected by the executed command.
		 */
		(sqlCommand: string, params: java.util.List): int;
		/**
		 * Execute commands directly on the database, commands such as inserts and updates can be executed as required.
		 *
		 * @example
		 * ```javascript
		 * const rowsAffected = _db.execute(`
		 *     insert into product(id, uid, name, price, active)
		 *     values(nextval('product_id'), ?, ?, ?, true)
		 *     `, _val.list()
		 *         .add(_uid.generate())
		 *         .add("Netuno Insert Test 1")
		 *         .add(3.2)
		 * )
		 * ```
		 *
		 * @param sqlCommand - SQL command that will be executed directly on the database.
		 * @param params - List of parameter values that are injected into the command.
		 * @returns Number of lines affected by the executed command.
		 */
		(sqlCommand: string, params: Values): int;
	}
	find: {
		/**
		 * From an object that has the structure similar to an SQL query, you get a list of the data found in the search conditions.
		 * Build the query compatible with any type of database.
		 * Allows conditions, ordering, avoids SQL Injection, among others.
		 * Example that demonstrates how to define columns, conditions, ordering and pagination:
		 *
		 * @example
		 * ```javascript
		 * const list = _db.find(
		 *     "pessoa",
		 *     _val.map()
		 *         .set(
		 *             "columns",
		 *             _val.list()
		 *                 .add("uid")
		 *                 .add(
		 *                     _val.map()
		 *                         .set("name", "John")
		 *                         .set("surname", "Lennon")
		 *                     )
		 *                 .add("email")
		 *         )
		 *         .set(
		 *             "where",
		 *             _val.map()
		 *                 .set("grupo", 1)
		 *                 .set(
		 *                     "email",
		 *                     _val.map()
		 *                         .set("operator", "like")
		 *                         .set("value", "%@e-mail.sample")
		 *                  )
		 *         )
		 *         .set(
		 *             "order",
		 *             _val.list()
		 *                 .add("name")
		 *                 .add("surname")
		 *         )
		 *         .set("limit", 10)
		 *         .set("offset", 5)
		 * )
		 * _out.json(
		 *     list
		 * )
		 * ```
		 *
		 * @param table - Table name.
		 * @param params - Query definition, supports limiting columns (_columns_), adding conditions (_where_), ordering (_order_), among others.
		 * @returns List of data records found.
		 */
		(table: string, params: Values): Values[];
	}
	findFirst: {
		/**
		 * From an object that has the structure similar to an SQL query, you get a list of the data found in the search conditions.
		 * Build the query compatible with any type of database.
		 * Allows conditions, ordering, avoids SQL Injection, among others.
		 * Example that demonstrates how to define columns, conditions, ordering and pagination:
		 *
		 * @example
		 * ```javascript
		 * const record = _db.findFirst(
		 *     "pessoa",
		 *     _val.map()
		 *         .set(
		 *             "where",
		 *             _val.map()
		 *                 .set("email", "pessoa@e-mail.exemplo")
		 *         )
		 * )
		 * _out.json(
		 *     record
		 * )
		 * ```
		 *
		 * @param table - Table name.
		 * @param params - Query definition, supports limiting columns (_columns_), adding conditions (_where_), ordering (_order_), among others.
		 * @returns Record line data found.
		 */
		(table: string, params: Values): Values;
	}
	findQuery: {
		/**
		 * From an object that has the structure similar to an SQL query, it generates a query to make a selection.
		 * Build the query compatible with any type of database.
		 * Allows conditions, ordering, avoids SQL Injection, among others.
		 * Example that demonstrates how to define columns, conditions, ordering and pagination:
		 *
		 * @example
		 * ```javascript
		 * const record = _db.findQuery(
		 *     "pessoa",
		 *     _val.map()
		 *         .set(
		 *             "where",
		 *             _val.map()
		 *                 .set("email", "pessoa@e-mail.exemplo")
		 *         )
		 * )
		 * 
		 * ```
		 *
		 * @param table - Table name.
		 * @param params - Query definition, supports limiting columns (_columns_), adding conditions (_where_), ordering (_order_), among others.
		 * @returns The query with the parameters ready to be used.
		 */
		(table: string, params: Values): string;
	}
	form: {
		/**
		 * Returns a new Operation object ready to be configured.
		 *
		 * @param tableName - Table name.
		 * @returns A new Operation object
		 */
		(tableName: string): DBFormOperation;
		(formName: string, where: DBFormWhere): DBFormOperation;
	}
	get: {
		/**
		 * Obtains the record data from the database through the name of the table and the UID.
		 *
		 * @example
		 * ```javascript
		 * // All registry data with the given UID.
		 * 
		 * const dbClientRecord = _db.get(
		 *     "client",
		 *     "cbe8bd5a-98c9-48b2-bbac-6a11ac46f2a8"
		 * )
		 * 
		 * _out.json(dbClientRecord);
		 * ```
		 *
		 * @param table - Name of the table in the database that should obtain the data.
		 * @param uid - Record UID that should get the data.
		 * @returns The item data found or null if it does not exist.
		 */
		(table: string, uid: string): Values;
		/**
		 * Obtains the record data from the database through the name of the table and the ID.
		 *
		 * @example
		 * ```javascript
		 * // All registry data with the given ID.
		 * 
		 * const dbClientRecord = _db.get(
		 *     "client",
		 *     100
		 * )
		 * 
		 * _out.json(dbClientRecord);
		 * ```
		 *
		 * @param table - Name of the table in the database that should obtain the data.
		 * @param id - Record ID that should get the data.
		 * @returns The item data found or null if it does not exist.
		 */
		(table: string, id: long): Values;
	}
	getConfig: {
		/**
		 * Gets the connection configuration to the database being used.
		 * The connection details are defined in the application environment configuration document, more information in the [Multiple Databases](/docs/academy/server/database/multiple-databases) tutorial.
		 *
		 * @example
		 * ```javascript
		 * _header.contentTypePlain()
		 * 
		 * const db_DEFAULT_Config = _db.getConfig()
		 * _out.print(`The DEFAULT DB connection is: ${db_DEFAULT_Config.toJSON()}\n`)
		 * 
		 * const db_OTHER_Config = _db.init("countries").getConfig()
		 * _out.print(`The OTHER DB connection is: ${db_OTHER_Config.toJSON()}\n`)
		 * 
		 * ```
		 *
		 * @returns Configuration of the connection to the database being used.
		 */
		(): Values;
	}
	getKey: {
		/**
		 * Gets the name of the database connection configuration being used.
		 * The connection details must be defined in the application environment configuration document, more information in the [Multiple Databases](/docs/academy/server/database/multiple-databases) tutorial.
		 *
		 * @example
		 * ```javascript
		 * _header.contentTypePlain()
		 * 
		 * const db_DEFAULT_ConnectionName = _db.getKey()
		 * _out.print(`The DEFAULT DB connection is: ${db_DEFAULT_ConnectionName}\n`)
		 * 
		 * const db_OTHER_ConnectionName = _db.init("countries").getKey()
		 * _out.print(`The OTHER DB connection is: ${db_OTHER_ConnectionName}\n`)
		 * 
		 * ```
		 *
		 * @returns Name of the connection configuration to the database being used.
		 */
		(): string;
	}
	getVersion: {
		/**
		 * Get the database version number.
		 *
		 * @example
		 * ```javascript
		 * if (_db.isMariaDB() && _db.version() > 10.5) {
		 *     // The database is MariaDB and the version is higher than 10.5.
		 * }
		 * ```
		 *
		 * @returns The version of the database in numeric format, for example: 10.5
		 */
		(): float;
	}
	index: {
		/**
		 * Performs the manipulation of indexes in the database.
		 *
		 * @example
		 * ```javascript
		 * if (!_db.checkExists().index("client", "name")) {
		 *    _db.index().create(
		 *        "client", // Table Name
		 *        "name" // Column Name
		 *    ); // The index client_name_idx will be created.
		 * }
		 * ```
		 *
		 */
		(): DBIndex;
	}
	init: {
		/**
		 * Starts a new DB resource for the connection name that is passed.
		 * The connection details must be defined in the application's environment configuration document, more information in the [Multiple Databases](/docs/academy/server/database/multiple-databases) tutorial.
		 *
		 * @example
		 * ```javascript
		 * // Run a query in another database                                                                                              
		 * 
		 * const dbCountries = _db.init('countries')
		 * 
		 * const countries = dbCountries.query('select code, name from country')
		 * 
		 * _out.json(countries)
		 * ```
		 *
		 * @param key - Base connection name defined in the application's environment configurations.
		 * @returns The new database feature that uses another database.
		 */
		(key: string): DB;
	}
	insert: {
		/**
		 * Executes the insertion of new data in the database and returns the id of the same.
		 *
		 * @example
		 * ```javascript
		 * // Executes the insertion of new record and returns the ID
		 * 
		 * const id = _db.insert(
		 *     "client",
		 *     _val.map()
		 *         .set("name", "Sitana"),
		 *         .set("mail", "admin@sitana.pt")
		 * );
		 * 
		 * _out.json(
		 *     _val.map().set("id", id)
		 * );
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param data - Object with the data structure to be inserted.
		 */
		(table: string, data: java.util.Map): long;
		/**
		 * Executes the insertion of new data in the database and returns the id of the same.
		 *
		 * @example
		 * ```javascript
		 * // Executes the insertion of new record and returns the ID
		 * 
		 * const id = _db.insert(
		 *     "client",
		 *     _val.map()
		 *         .set("name", "Sitana"),
		 *         .set("mail", "admin@sitana.pt")
		 * );
		 * 
		 * _out.json(
		 *     _val.map().set("id", id)
		 * );
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param data - Object with the data structure to be inserted.
		 */
		(table: string, data: Values): long;
	}
	insertIfNotExists: {
		/**
		 * Executes the insertion of a value if it does not exist or returns the ID if it already exists.
		 *
		 * @example
		 * ```javascript
		 * var insertedData = _db.insertIfNotExists(
		 *     'worker',
		 *     _val.map()
		 *         .set('name','Netuno')
		 * );
		 * _out.json({insertedData: insertedData})
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param data - Object with the data structure to be inserted.
		 * @returns ID of the data that was inserted or ID of the existing data.
		 */
		(table: string, data: java.util.Map): long;
		/**
		 * Executes the insertion of a value if it does not exist or returns the ID if it already exists.
		 *
		 * @example
		 * ```javascript
		 * var insertedData = _db.insertIfNotExists(
		 *     'worker',
		 *     _val.map()
		 *         .set('name','Netuno')
		 * );
		 * _out.json({insertedData: insertedData})
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param data - Object with the data structure to be inserted.
		 * @returns ID of the data that was inserted or ID of the existing data.
		 */
		(table: string, data: Values): long;
	}
	insertMany: {
		/**
		 * Executes the insertion of multiple rows into a table of an Array of Objects or a List of Values.
		 *
		 * @example
		 * ```javascript
		 * _db.insertMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('name','Netuno')
		 *         )
		 *         .add(_val.map()
		 *             .set('name','Sitana')
		 *         )
		 * );
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param dataItems - Array or list of objects with the data structure to be inserted.
		 * @returns An array with the IDs to the inserted data.
		 */
		(table: string, dataItems: java.lang.Object[]): long[];
		/**
		 * Executes the insertion of multiple rows into a table of an Array of Objects or a List of Values.
		 *
		 * @example
		 * ```javascript
		 * _db.insertMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('name','Netuno')
		 *         )
		 *         .add(_val.map()
		 *             .set('name','Sitana')
		 *         )
		 * );
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param dataItems - Array or list of objects with the data structure to be inserted.
		 * @returns An array with the IDs to the inserted data.
		 */
		(table: string, dataItems: java.util.List): long[];
		/**
		 * Executes the insertion of multiple rows into a table of an Array of Objects or a List of Values.
		 *
		 * @example
		 * ```javascript
		 * _db.insertMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('name','Netuno')
		 *         )
		 *         .add(_val.map()
		 *             .set('name','Sitana')
		 *         )
		 * );
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param dataItems - Array or list of objects with the data structure to be inserted.
		 * @returns An array with the IDs to the inserted data.
		 */
		(table: string, dataItems: Values): long[];
	}
	isH2: {
		/**
		 * Checks whether the connected database is H2 Database.
		 *
		 * @returns If it is H2 Database.
		 */
		(): boolean;
	}
	isH2DataBase: {
		/**
		 * Checks whether the connected database is H2 Database.
		 *
		 * @returns If it is H2 Database.
		 */
		(): boolean;
	}
	isMariaDB: {
		/**
		 * Checks whether the connected database is MariaDB.
		 *
		 * @returns If it is MariaDB.
		 */
		(): boolean;
	}
	isOracle: {
		/**
		 * Checks whether the connected database is Oracle.
		 *
		 * @example
		 * ```javascript
		 * const dbOracle = _db.init('oracle')
		 * 
		 * if (dbOracle.isOracle()) {
		 *     // The database is Oracle
		 * }
		 * ```
		 *
		 * @returns If it is Oracle.
		 */
		(): boolean;
	}
	isPG: {
		/**
		 * Checks whether the connected database is PostgreSQL.
		 *
		 * @returns If it is PostgreSQL.
		 */
		(): boolean;
	}
	isPostgreSQL: {
		/**
		 * Checks whether the connected database is PostgreSQL.
		 *
		 * @returns If it is PostgreSQL.
		 */
		(): boolean;
	}
	key: {
		/**
		 * Gets the name of the database connection configuration being used.
		 * The connection details must be defined in the application environment configuration document, more information in the [Multiple Databases](/docs/academy/server/database/multiple-databases) tutorial.
		 *
		 * @example
		 * ```javascript
		 * _header.contentTypePlain()
		 * 
		 * const db_DEFAULT_ConnectionName = _db.getKey()
		 * _out.print(`The DEFAULT DB connection is: ${db_DEFAULT_ConnectionName}\n`)
		 * 
		 * const db_OTHER_ConnectionName = _db.init("countries").getKey()
		 * _out.print(`The OTHER DB connection is: ${db_OTHER_ConnectionName}\n`)
		 * 
		 * ```
		 *
		 * @returns Name of the connection configuration to the database being used.
		 */
		(): string;
	}
	link: {
		/**
		 * Returns a relationship with a form.
		 *
		 * @param formLink - Name of the form to be related.
		 * @returns Link object.
		 */
		(formLink: string): DBFormLink;
		/**
		 * Returns a relationship with a form using an alias in the join.
		 *
		 * @param formLink - Name of the form to be related.
		 * @param alias - Alias of the related form in the query.
		 * @returns Link object.
		 */
		(formLink: string, alias: string): DBFormLink;
		/**
		 * Returns a relationship with a form using an alias in the join.
		 *
		 * @param formLink - Name of the form to be related.
		 * @param alias - Alias of the related form in the query.
		 * @returns Link object.
		 */
		(formLink: string, alias: DBFormWhere): DBFormLink;
		(formLink: string, where: DBFormWhere, link: DBFormLink): DBFormLink;
	}
	manyToOne: {
		/**
		 * Returns a new Many To One relationship.
		 *
		 * @param tableName - Table name.
		 * @param column - Column name.
		 * @returns Many To One relationship.
		 */
		(tableName: string, column: string): DBFormRelationship;
		(tableName: string, alias: string, column: string): DBFormRelationship;
		(tableName: string, column: string, where: DBFormWhere): DBFormRelationship;
	}
	oneToMany: {
		/**
		 * Returns a new One To Many relationship.
		 *
		 * @param tableName - Table name.
		 * @param column - Column name.
		 * @returns One To Many relationship.
		 */
		(tableName: string, column: string): DBFormRelationship;
		(tableName: string, alias: string, column: string): DBFormRelationship;
		(tableName: string, column: string, where: DBFormWhere): DBFormRelationship;
	}
	page: {
		/**
		 * Returns the object for pagination configuration when using Query's page() method.
		 *
		 * @param page - Page number.
		 * @param pageSize - Number of elements per page.
		 * @returns Objeto Pagination.
		 */
		(page: int, pageSize: int): DBFormPagination;
	}
	pagination: {
		/**
		 * Returns the object for pagination configuration when using Query's page() method.
		 *
		 * @param page - Page number.
		 * @param pageSize - Number of elements per page.
		 * @returns Objeto Pagination.
		 */
		(page: int, pageSize: int): DBFormPagination;
	}
	param: {
		(type: string): string;
	}
	query: {
		/**
		 * Run a SQL query directly on the database. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * const safeMaxAmount = _db.toFloat(_req.getString("max_amount"))
		 * 
		 * _out.json(
		 *     _db.query(`
		 *         select * from product
		 *         where price < ${safeMaxAmount}
		 *     `)
		 * )
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get records.
		 * @returns List of data obtained with the direct query to the database.
		 */
		(query: string): Values[];
		/**
		 * Run a SQL query directly on the database. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * _out.json(
		 *     _db.query(`
		 *         select * from product
		 *         where price < ?
		 *     `, _req.getString("max_price"))
		 * )
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get records.
		 * @param params - List of parameter values that will be injected into the database query.
		 * @returns List of data obtained with the direct query to the database.
		 */
		(query: string, params: java.lang.Object[]): Values[];
		/**
		 * Run a SQL query directly on the database. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * _out.json(
		 *     _db.query(`
		 *         select * from product
		 *         where price < ?
		 *     `, _req.getString("max_price"))
		 * )
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get records.
		 * @param params - List of parameter values that will be injected into the database query.
		 * @returns List of data obtained with the direct query to the database.
		 */
		(query: string, params: java.util.List): Values[];
		/**
		 * Run a SQL query directly on the database. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * _out.json(
		 *     _db.query(`
		 *         select * from product
		 *         where price < ?
		 *     `, _req.getString("max_price"))
		 * )
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get records.
		 * @param params - List of parameter values that will be injected into the database query.
		 * @returns List of data obtained with the direct query to the database.
		 */
		(query: string, params: Values): Values[];
	}
	queryFirst: {
		/**
		 * Run an SQL query directly on the database and get only the first record. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * const productFound = _db.queryFirst(`
		 *     select * from product
		 *     where name like '%${_db.sanitize(_req.getString('term'))}%'
		 * `)
		 * _log.info('The first product found:', productFound)
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get the record.
		 * @returns The first data record obtained with the direct database query.
		 */
		(query: string): Values;
		/**
		 * Run an SQL query directly on the database and get only the first record. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * const productFound = _db.queryFirst(`
		 *     select * from product
		 *     where name like ?
		 * `, `%${_req.getString('term')}%`)
		 * _log.info('The first product found:', productFound)
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get the record.
		 * @param params - List of parameter values that will be injected into the database query.
		 * @returns The first data record obtained with the direct database query.
		 */
		(query: string, params: java.lang.Object[]): Values;
		/**
		 * Run an SQL query directly on the database and get only the first record. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * const productFound = _db.queryFirst(`
		 *     select * from product
		 *     where name like ?
		 * `, `%${_req.getString('term')}%`)
		 * _log.info('The first product found:', productFound)
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get the record.
		 * @param params - List of parameter values that will be injected into the database query.
		 * @returns The first data record obtained with the direct database query.
		 */
		(query: string, params: java.util.List): Values;
		/**
		 * Run an SQL query directly on the database and get only the first record. Be very careful with SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * const productFound = _db.queryFirst(`
		 *     select * from product
		 *     where name like ?
		 * `, `%${_req.getString('term')}%`)
		 * _log.info('The first product found:', productFound)
		 * ```
		 *
		 * @param query - Command that will be executed on the database to get the record.
		 * @param params - List of parameter values that will be injected into the database query.
		 * @returns The first data record obtained with the direct database query.
		 */
		(query: string, params: Values): Values;
	}
	sanitize: {
		/**
		 * It certifies that the content is safe to inject in a direct query to the database, prevents SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used in a SQL Injection risk database.
		 * @returns Safe content to use directly in queries.
		 */
		(data: string): string;
	}
	sanitizeBoolean: {
		/**
		 * It certifies that the content is safe to inject as boolean (true or false) in a direct query to the database, preventing SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used as boolean (true or false) in a database with the risk of SQL Injection.
		 * @returns Content like Boolean (true or false) safe to use directly in queries.
		 */
		(data: string): string;
	}
	sanitizeDouble: {
		/**
		 * It certifies that the content is safe to inject as a big decimal number in a direct query to the database, prevents SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used as a big decimal number in a database with risk of SQL Injection.
		 * @returns Content as a safe big decimal number to use directly in queries.
		 */
		(data: string): string;
	}
	sanitizeFloat: {
		/**
		 * It certifies that the content is safe to inject as a decimal number in a direct query to the database, prevents SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used as a decimal number in a database with risk of SQL Injection.
		 * @returns Content as a safe decimal number to use directly in queries.
		 */
		(data: string): string;
	}
	sanitizeInt: {
		/**
		 * It certifies that the content is safe to inject as an integer in a direct query to the database, prevents SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used as an integer in a database with risk of SQL Injection.
		 * @returns Content as a safe integer to use directly in queries.
		 */
		(data: string): string;
	}
	sanitizeLong: {
		/**
		 * It certifies that the content is safe to inject as a big integer in a direct query to the database, prevents SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used as a big integer in a database with risk of SQL Injection.
		 * @returns Content as a safe big integer to use directly in queries.
		 */
		(data: string): string;
	}
	sanitizeName: {
		/**
		 * It certifies that the content is safe to inject as a table or column name in a direct query to the database, preventing SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used as a table or column name in a database with the risk of SQL Injection.
		 * @returns Content such as table or column name safe to use directly in queries.
		 */
		(data: string): string;
	}
	sanitizePath: {
		/**
		 * It certifies that the content is safe to inject as a table name path followed by a period and then the column name (table.column), in direct query to the database, prevents SQL Injection attacks.
		 *
		 * @param data - Information that needs to be used as a path (table.name) in a database with the risk of SQL Injection.
		 * @returns Content as a safe path (table.name) to use directly in queries.
		 */
		(data: string): string;
	}
	save: {
		/**
		 * Executes the insertion or update of a record in the database based on the UID.
		 *
		 * @example
		 * ```javascript
		 * // Executa a eliminação através do uid
		 * 
		 * const uid = "1d8722f4-fa28-4a08-8098-6dd5cab1b212";
		 * 
		 * const result = _db.save(
		 *     "client",
		 *     uid,
		 *     _val.map()
		 *         .set("name", "nome")
		 *         .set("mail", "mail@netuno.org")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table's name in the database.
		 * @param uid - Record's UID to be deleted.
		 * @param data - Object with data structure that should be maintained.
		 * @returns Number of records affected by the deletion.
		 */
		(table: string, uid: string, data: java.util.Map): long;
		/**
		 * Executes the insertion or update of a record in the database based on the UID.
		 *
		 * @example
		 * ```javascript
		 * // Executa a eliminação através do uid
		 * 
		 * const uid = "1d8722f4-fa28-4a08-8098-6dd5cab1b212";
		 * 
		 * const result = _db.save(
		 *     "client",
		 *     uid,
		 *     _val.map()
		 *         .set("name", "nome")
		 *         .set("mail", "mail@netuno.org")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table's name in the database.
		 * @param uid - Record's UID to be deleted.
		 * @param data - Object with data structure that should be maintained.
		 * @returns Number of records affected by the deletion.
		 */
		(table: string, uid: string, data: Values): long;
		/**
		 * Executes the insertion or update of a record in the database based on the UID.
		 *
		 * @example
		 * ```javascript
		 * // Executa a eliminação através do uid
		 * 
		 * const uid = "1d8722f4-fa28-4a08-8098-6dd5cab1b212";
		 * 
		 * const result = _db.save(
		 *     "client",
		 *     uid,
		 *     _val.map()
		 *         .set("name", "nome")
		 *         .set("mail", "mail@netuno.org")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table's name in the database.
		 * @param uid - Record's UID to be deleted.
		 * @param data - Object with data structure that should be maintained.
		 * @returns Number of records affected by the deletion.
		 */
		(table: string, uid: long, data: java.util.Map): long;
		/**
		 * Executes the insertion or update of a record in the database based on the UID.
		 *
		 * @example
		 * ```javascript
		 * // Executa a eliminação através do uid
		 * 
		 * const uid = "1d8722f4-fa28-4a08-8098-6dd5cab1b212";
		 * 
		 * const result = _db.save(
		 *     "client",
		 *     uid,
		 *     _val.map()
		 *         .set("name", "nome")
		 *         .set("mail", "mail@netuno.org")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Table's name in the database.
		 * @param uid - Record's UID to be deleted.
		 * @param data - Object with data structure that should be maintained.
		 * @returns Number of records affected by the deletion.
		 */
		(table: string, uid: long, data: Values): long;
	}
	search: {
		/**
		 * Performs a search on a table returning an object of type DBSearchResult.
		 *
		 * @example
		 * ```javascript
		 * var query = _db.search(
		 *    'worker',
		 *    _val.map()
		 *        .set('active','1'));
		 * 
		 * _out.json({data: query.getResults(),total: query.getTotal()});
		 * ```
		 *
		 * @param table - Name of the table in the database that should obtain the data.
		 * @param data - Data to carry out the search.
		 * @returns Object of type DBSearchResult.
		 */
		(table: string, data: java.util.Map): DBSearchResult;
		(table: string, data: java.util.Map, wildcards: boolean): DBSearchResult;
		/**
		 * Performs a search on a table returning an object of type DBSearchResult.
		 *
		 * @example
		 * ```javascript
		 * var query = _db.search(
		 *    'worker',
		 *    _val.map()
		 *        .set('active','1'));
		 * 
		 * _out.json({data: query.getResults(),total: query.getTotal()});
		 * ```
		 *
		 * @param table - Name of the table in the database that should obtain the data.
		 * @param data - Data to carry out the search.
		 * @returns Object of type DBSearchResult.
		 */
		(table: string, data: Values): DBSearchResult;
		(table: string, data: Values, wildcards: boolean): DBSearchResult;
	}
	sequence: {
		/**
		 * Performs the manipulation of sequences in a database.
		 *
		 * @example
		 * ```javascript
		 * if (!_db.checkExists().sequence("client", "name")) {
		 *    _db.index().create(
		 *        "client", // Table's name
		 *        "name" // Table's name
		 *    ); // The index client_name_idx will be created.
		 * }
		 * ```
		 *
		 */
		(): DBSequence;
	}
	store: {
		/**
		 * Performs an update of a value if it exists based on a primary key or an insert when no data exists with the same primary key. This type of operation is useful when it is not possible to use IDs in certain operations.
		 *
		 * @example
		 * ```javascript
		 * // If there is some data on table worker with the name field (the primary key on this table) 
		 * // equal to the added all the data will be updated
		 * // If there isn't it will instead be inserted
		 * var storedData = _db.store(
		 *     'worker',
		 *     _val.map()
		 *         .set('name','Netuno')
		 * );
		 * _out.json({storedData: storedData})
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param data - Object with the data structure to be inserted.
		 * @returns ID of the data that was inserted or ID of the existing data.
		 */
		(table: string, data: java.util.Map): long;
		/**
		 * Performs an update of a value if it exists based on a primary key or an insert when no data exists with the same primary key. This type of operation is useful when it is not possible to use IDs in certain operations.
		 *
		 * @example
		 * ```javascript
		 * // If there is some data on table worker with the name field (the primary key on this table) 
		 * // equal to the added all the data will be updated
		 * // If there isn't it will instead be inserted
		 * var storedData = _db.store(
		 *     'worker',
		 *     _val.map()
		 *         .set('name','Netuno')
		 * );
		 * _out.json({storedData: storedData})
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param data - Object with the data structure to be inserted.
		 * @returns ID of the data that was inserted or ID of the existing data.
		 */
		(table: string, data: Values): long;
	}
	table: {
		/**
		 * Checks if sequences, tables, columns and indexes exist in the database.
		 *
		 * @example
		 * ```javascript
		 * if (!_db.checkExists().table("client")) {
		 *     _db.table().create(
		 *         "client",
		 *         _db.column().setName("id").setType("int").setPrimaryKey(true),
		 *         _db.column().setName("name").setType("varchar").setNotNull(true).setDefault()
		 *     );
		 * }
		 * ```
		 *
		 */
		(): DBTable;
	}
	time: {
		/**
		 * Gets the current time to be used in database operations.
		 *
		 * @returns Current time.
		 */
		(): java.sql.Time;
		/**
		 * Through the long number that identifies the exact time, it creates a new Time object to be used in database operations.
		 *
		 * @param time - Long number referring to the exact time.
		 * @returns New object of type: _java.sql.Time_
		 */
		(time: long): java.sql.Time;
		/**
		 * With the text content you get the time object to be used in database operations.
		 *
		 * @param text - Text containing time in the format: `HH:mm:ss`
		 * @returns Time obtained from the text.
		 */
		(text: string): java.sql.Time;
		/**
		 * Using the Instant object, it creates a new Date object with java.sql.**Time.from**, to be used in database operations.
		 *
		 * @param instant - Object of type: _java.time.Instant_
		 * @returns New object of type: _java.util.Date_
		 */
		(instant: java.time.Instant): java.util.Date;
		/**
		 * Using the LocalDateTime object, it creates a new Time object to be used in database operations.
		 *
		 * @param localDateTime - Object of type: _java.time.LocalDateTime_
		 * @returns New object of type: _java.sql.Time_
		 */
		(localDateTime: java.time.LocalTime): java.sql.Time;
	}
	timestamp: {
		/**
		 * Gets the current date and time to be used in database operations.
		 *
		 * @returns Current date and time.
		 */
		(): java.sql.Timestamp;
		/**
		 * Through the long number that identifies the exact time, it creates a new Timestamp object to be used in database operations.
		 *
		 * @param time - Long number referring to the exact time.
		 * @returns New object of type: _java.sql.Timestamp_
		 */
		(time: long): java.sql.Timestamp;
		/**
		 * With the text content you get the date and time object to be used in database operations.
		 *
		 * @param text - Text containing date and time in the format: `yyyy-MM-dd HH:mm:ss`
		 * @returns Date and time obtained from the text.
		 */
		(text: string): java.sql.Timestamp;
		/**
		 * Using the Instant object, it creates a new Timestamp object to be used in database operations.
		 *
		 * @param instant - Object of type: _java.time.Instant_
		 * @returns New object of type: _java.sql.Timestamp_
		 */
		(instant: java.time.Instant): java.sql.Timestamp;
		/**
		 * Using the LocalDateTime object, it creates a new Timestamp object to be used in database operations.
		 *
		 * @param localDateTime - Object of type: _java.time.LocalDateTime_
		 * @returns New object of type: _java.sql.Timestamp_
		 */
		(localDateTime: java.time.LocalDateTime): java.sql.Timestamp;
	}
	toFloat: {
		/**
		 * Ensures that it is a valid number with decimal places to be used directly in a query avoiding SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * const safeMaxAmount = _db.toFloat(_req.getString("max_amount"))
		 * 
		 * _out.json(
		 *     _db.query(`
		 *         select * from product
		 *         where price < ${safeMaxAmount}
		 *     `)
		 * )
		 * ```
		 *
		 * @param text - Number that will be checked if it's float to use in the query.
		 * @returns Content that is safe to use directly in query as a number with decimal places (_float_).
		 */
		(text: string): string;
	}
	toInt: {
		/**
		 * Ensures that it is a valid integer to be used directly in a query avoiding SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * const safeID = _db.toInt(_req.getString("id"))
		 * 
		 * _out.json(
		 *     _db.query(`
		 *         select * from client
		 *         where id = ${safeID}
		 *     `)
		 * )
		 * ```
		 *
		 * @param text - Number that will be checked if it's integer to use in the query.
		 * @returns Content that is safe to use directly in query as number/integer.
		 */
		(text: string): string;
	}
	toRawName: {
		/**
		 * It certifies that the content passed is a valid name to be used in direct queries to the database, if it is not then an error is returned.
		 * For example valid if the name is in the format to be a name of `table_name` or of` column_name`.
		 *
		 * @example
		 * ```javascript
		 * var toRawName = _db.toRawName('worker.name')
		 * ```
		 *
		 * @param text - Name that will be checked to be used as table name or column name.
		 * @returns Returns the name that is safe to use directly in queries.
		 */
		(text: string): string;
	}
	toRawPath: {
		/**
		 * It certifies that the content passed is a valid path to be used in direct queries to the database, if it is not then an error is returned.
		 * For example, valid if the path is compatible with `table_name`.`column_name`.
		 *
		 * @example
		 * ```javascript
		 * var rawPath = _db.toRawPath('worker.name')
		 * ```
		 *
		 * @param text - String that will be checked to be used as path in queries to the DB.
		 * @returns Returns the path that is safe to use directly in queries.
		 */
		(text: string): string;
	}
	toSequence: {
		/**
		 * It ensures that it is a sequence of numbers separated by commas to be used directly in a query avoiding SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * // Ensures that the sequence of IDs looks something like:// 3,5,600,1000
		 * const safeIDs = _db.toIntSequence(_req.getString("ids"))
		 * 
		 * _out.json(
		 *     _db.query(`
		 *         select * from client
		 *         where id in (${safeIDs})
		 *     `)
		 * )
		 * ```
		 *
		 * @param text - Numbers that will be checked if they are integers to use in the query.
		 * @returns Sequential numeric content that is safe to use directly in query.
		 */
		(text: string): string;
	}
	toString: {
		/**
		 * Ensures that it is a valid string to be used directly in a query avoiding SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * // Avoid SQL Injection                                                                                                          
		 * 
		 * const safeName = _db.toString(_req.getString('name'))
		 * 
		 * _out.json(
		 *     _db.query(`                                                                                                                 
		 *         select * from client                                                                                                    
		 *         where name = '${safeName}'                                                                                              
		 *     `)
		 * )
		 * ```
		 *
		 * @returns Content that is safe to use directly in query as string/varchar/text.
		 */
		(): string;
		/**
		 * Ensures that it is a valid string to be used directly in a query avoiding SQL Injection.
		 *
		 * @example
		 * ```javascript
		 * // Avoid SQL Injection                                                                                                          
		 * 
		 * const safeName = _db.toString(_req.getString('name'))
		 * 
		 * _out.json(
		 *     _db.query(`                                                                                                                 
		 *         select * from client                                                                                                    
		 *         where name = '${safeName}'                                                                                              
		 *     `)
		 * )
		 * ```
		 *
		 * @param text - String that will be verified to be used directly in queries to the DB.
		 * @returns Content that is safe to use directly in query as string/varchar/text.
		 */
		(text: string): string;
	}
	update: {
		/**
		 * Performs the update of existing data according to the id that comes in the data that is passed.
		 *
		 * @example
		 * ```javascript
		 * var uid = "98502cff-d1e1-4efc-8efe-840320925316";
		 * 
		 * var result = _db.update(
		 *     "client",
		 *     uid,
		 *     _val.map()
		 *         .set("name", "nome")
		 *         .set("mail", "mail@netuno.org")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Name of the table containing the records that must be updated.
		 * @param uid - UID of the record that will be affected by the update.
		 * @param data - Object with data structure that should be maintained.
		 * @returns Number of records affected by the update.
		 */
		(table: string, uid: string, data: java.util.Map): long;
		/**
		 * Performs the update of existing data according to the id that comes in the data that is passed.
		 *
		 * @example
		 * ```javascript
		 * var uid = "98502cff-d1e1-4efc-8efe-840320925316";
		 * 
		 * var result = _db.update(
		 *     "client",
		 *     uid,
		 *     _val.map()
		 *         .set("name", "nome")
		 *         .set("mail", "mail@netuno.org")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Name of the table containing the records that must be updated.
		 * @param uid - UID of the record that will be affected by the update.
		 * @param data - Object with data structure that should be maintained.
		 * @returns Number of records affected by the update.
		 */
		(table: string, uid: string, data: Values): long;
		/**
		 * Performs the update of existing data according to the id that comes in the data that is passed.
		 *
		 * @example
		 * ```javascript
		 * var result = _db.update(
		 *     "client",
		 *     _val.map()
		 *         .set("id", 1)
		 *         .set("name", "Sitana")
		 *         .set("mail", "admin@sitana.pt")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Name of the table containing the records that must be updated.
		 * @param data - Object with the data structure that is to be maintained.
		 * @returns Number of records affected by the update.
		 */
		(table: string, data: java.util.Map): long;
		/**
		 * Performs the update of existing data according to the id that comes in the data that is passed.
		 *
		 * @example
		 * ```javascript
		 * var result = _db.update(
		 *     "client",
		 *     1, // ID of the registry that will be affected.
		 *     _val.map()
		 *         .set("name", "Sitana")
		 *         .set("mail", "admin@sitana.pt")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Name of the table containing the records that must be updated.
		 * @param id - ID of the registry that will be affected by the update.
		 * @param data - Object with the data structure that is to be maintained.
		 * @returns Number of records affected by the update.
		 */
		(table: string, id: long, data: java.util.Map): long;
		/**
		 * Performs the update of existing data according to the id that comes in the data that is passed.
		 *
		 * @example
		 * ```javascript
		 * var result = _db.update(
		 *     "client",
		 *     1, // ID of the registry that will be affected.
		 *     _val.map()
		 *         .set("name", "Sitana")
		 *         .set("mail", "admin@sitana.pt")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Name of the table containing the records that must be updated.
		 * @param id - ID of the registry that will be affected by the update.
		 * @param data - Object with the data structure that is to be maintained.
		 * @returns Number of records affected by the update.
		 */
		(table: string, id: long, data: Values): long;
		/**
		 * Performs the update of existing data according to the id that comes in the data that is passed.
		 *
		 * @example
		 * ```javascript
		 * var result = _db.update(
		 *     "client",
		 *     _val.map()
		 *         .set("id", 1)
		 *         .set("name", "Sitana")
		 *         .set("mail", "admin@sitana.pt")
		 * );
		 * 
		 * _out.json(
		 *     "result": result
		 * );
		 * ```
		 *
		 * @param table - Name of the table containing the records that must be updated.
		 * @param data - Object with the data structure that is to be maintained.
		 * @returns Number of records affected by the update.
		 */
		(table: string, data: Values): long;
	}
	updateMany: {
		/**
		 * Executes the update of multiple rows into a table of an Array of Objects or a List of Values. It's necessary that the object has id or uid for the data that will be updated.
		 *
		 * @example
		 * ```javascript
		 * var updatedData = _db.updateMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('id', 1)
		 *             .set('name','Netuno')
		 *         )
		 *         .add(_val.map()
		 *             .set('id', 2)
		 *             .set('name','Sitana')
		 *         )
		 * );
		 * _out.json({updatedData: updatedData})
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param dataItems - Array or list of objects with the data structure to be inserted.
		 * @returns Array with number of records affected by the update for each object inside the list.
		 */
		(table: string, dataItems: java.lang.Object[]): long[];
		/**
		 * Executes the update of multiple rows into a table of an Array of Objects or a List of Values. It's necessary that the object has id or uid for the data that will be updated.
		 *
		 * @example
		 * ```javascript
		 * var updatedData = _db.updateMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('id', 1)
		 *             .set('name','Netuno')
		 *         )
		 *         .add(_val.map()
		 *             .set('id', 2)
		 *             .set('name','Sitana')
		 *         )
		 * );
		 * _out.json({updatedData: updatedData})
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param dataItems - Array or list of objects with the data structure to be inserted.
		 * @returns Array with number of records affected by the update for each object inside the list.
		 */
		(table: string, dataItems: java.util.List): long[];
		/**
		 * Executes the update of multiple rows into a table of an Array of Objects or a List of Values. It's necessary that the object has id or uid for the data that will be updated.
		 *
		 * @example
		 * ```javascript
		 * var updatedData = _db.updateMany(
		 *     'worker',
		 *     _val.list()
		 *         .add(_val.map()
		 *             .set('id', 1)
		 *             .set('name','Netuno')
		 *         )
		 *         .add(_val.map()
		 *             .set('id', 2)
		 *             .set('name','Sitana')
		 *         )
		 * );
		 * _out.json({updatedData: updatedData})
		 * ```
		 *
		 * @param table - Name of the table in the database that should receive the data to be entered.
		 * @param dataItems - Array or list of objects with the data structure to be inserted.
		 * @returns Array with number of records affected by the update for each object inside the list.
		 */
		(table: string, dataItems: Values): long[];
	}
	version: {
		/**
		 * Get the database version number.
		 *
		 * @example
		 * ```javascript
		 * if (_db.isMariaDB() && _db.version() > 10.5) {
		 *     // The database is MariaDB and the version is higher than 10.5.
		 * }
		 * ```
		 *
		 * @returns The version of the database in numeric format, for example: 10.5
		 */
		(): float;
	}
	where: {
		/**
		 * Returns a new empty Where object, without a defined column, ready to be configured.
		 *
		 * @returns A new Where object.
		 */
		(): DBFormWhere;
		/**
		 * Returns a new Where object ready to be configured.
		 *
		 * @param column - Column name.
		 * @returns A new Where object
		 */
		(column: string): DBFormWhere;
	}
	whereIf: {
		/**
		 * Applies the Where condition only if the given condition is true, otherwise the condition is ignored when building the query.
		 *
		 * @param condition - Condition that defines whether the Where will be applied.
		 * @param where - Where object to be conditionally applied.
		 * @returns The Where object with its validity set by the condition.
		 */
		(condition: boolean, where: DBFormWhere): DBFormWhere;
	}
}
declare const _db: DB;
export default _db;