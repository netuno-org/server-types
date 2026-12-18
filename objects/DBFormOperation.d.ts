import {java, org} from '../types';
import Values from './Values';
import DBFormField from './DBFormField';
import DBFormGroup from './DBFormGroup';
import DataSchema from './DataSchema';
import DBFormOrder from './DBFormOrder';
import DBFormPagination from './DBFormPagination';
import DBFormWhere from './DBFormWhere';
import DBFormRelationship from './DBFormRelationship';
import DBFormLink from './DBFormLink';

/**
 * DBFormOperation
 * 
 * Definição da configuração do objeto Operation para operações em base de dados.
*/
interface DBFormOperation {
	all: {
		/**
		 * Returns all records resulting from query execution, if none, returns an empty list.
		 *
		 * @returns List of records.
		 */
		(): Values[];
	}
	count: {
		/**
		 * Returns the number of records matching the query conditions.
		 *
		 * @returns Number of records.
		 */
		(): long;
	}
	debug: {
		/**
		 * Enables or disables the debug of the query.
		 *
		 * @param enabled - Whether the debug should be active or not.
		 * @returns Current Query object.
		 */
		(enabled: boolean): DBFormOperation;
	}
	delete: {
		(): Values;
		(forms: string[]): Values;
	}
	distinct: {
		/**
		 * Defines whether the DISTINCT command will be applied to the query.
		 *
		 * @param enabled - Whether it will be applied or not.
		 * @returns Current Query object.
		 */
		(enabled: boolean): DBFormOperation;
	}
	first: {
		/**
		 * Returns the first record resulting from the query execution, if none, returns null.
		 *
		 * @returns First record of the result.
		 */
		(): Values;
	}
	form: {
		(suboperation: DBFormOperation): DBFormOperation;
		(formToLink: DBFormOperation, alias: string): DBFormOperation;
	}
	get: {
		/**
		 * Adds a column to be returned by the query.
		 *
		 * @param column - Name of the column to be returned.
		 * @returns Current Query object.
		 */
		(column: string): DBFormOperation;
		/**
		 * Adds a column to be returned by the query with an alias.
		 *
		 * @param column - Name of the column to be returned.
		 * @param alias - Alias of the column in the query result.
		 * @returns Current Query object.
		 */
		(column: string, alias: string): DBFormOperation;
	}
	getFieldsToGet: {
		/**
		 * Returns the fields that will be obtained in the query
		 *
		 * @returns The fields that will be obtained in the query
		 */
		(): DBFormField[];
	}
	getFieldsToSet: {
		(): DBFormField[];
	}
	getFormName: {
		/**
		 * Returns the name of the query's main table.
		 *
		 * @returns The name of the query's main table.
		 */
		(): string;
	}
	getGroup: {
		/**
		 * Returns the query grouping object.
		 *
		 * @returns The query grouping object.
		 */
		(): DBFormGroup;
	}
	getJoin: {
		/**
		 * Returns the Join objects (related tables) referring to the main table of the query.
		 *
		 * @returns The Join objects (related tables) referring to the main table of the query.
		 */
		(): Values | DataSchema | java.util.Map;
	}
	getLimit: {
		(): int;
	}
	getOrder: {
		/**
		 * Returns the query ordering object.
		 *
		 * @returns The query ordering object.
		 */
		(): DBFormOrder;
	}
	getPagination: {
		/**
		 * Returns the pagination configuration object (if any) of the query.
		 *
		 * @returns The pagination configuration object (if any) of the query.
		 */
		(): DBFormPagination;
	}
	getSuboperations: {
		(): org.netuno.tritao.db.form.suboperation.Suboperation[];
	}
	getWhere: {
		/**
		 * Returns the Where object referring to the main table of the query.
		 *
		 * @returns Where object of the query's main table.
		 */
		(): DBFormWhere[];
	}
	group: {
		/**
		 * Defines the grouping (GROUP BY) of the query by one or more columns.
		 *
		 * @param columns - Columns for grouping.
		 * @returns Current Query object.
		 */
		(columns: string[]): DBFormOperation;
		/**
		 * Defines the grouping (GROUP BY) of the query by a column.
		 *
		 * @param column - Column for grouping.
		 * @returns Current Query object.
		 */
		(column: string): DBFormOperation;
	}
	insert: {
		/**
		 * Inserts a new record with the values set in the query.
		 *
		 * @returns Object with the ID of the inserted record.
		 */
		(): Values;
	}
	insertAndReturn: {
		/**
		 * Inserts a new record with the values set in the query and returns the inserted record.
		 *
		 * @returns The inserted record.
		 */
		(): Values;
	}
	isDebug: {
		/**
		 * Returns whether debug is active or not in the query.
		 *
		 * @returns Whether debug is active or not in the query.
		 */
		(): boolean;
	}
	isDistinct: {
		/**
		 * Returns whether the DISTINCT command will be applied to the query.
		 *
		 * @returns Whether it will be applied or not.
		 */
		(): boolean;
	}
	join: {
		/**
		 * Defines an INNER JOIN relationship with a table.
		 *
		 * @param relation - INNER JOIN type relationship.
		 * @returns Current Query object.
		 */
		(relation: DBFormRelationship): DBFormOperation;
	}
	leftJoin: {
		/**
		 * Defines an LEFT JOIN relationship with a table.
		 *
		 * @param relation - LEFT JOIN type relationship.
		 * @returns Current Query object.
		 */
		(relation: DBFormRelationship): DBFormOperation;
	}
	limit: {
		/**
		 * Defines the maximum number of records returned by the query (maximum of 1000).
		 *
		 * @param limit - Maximum number of records to return, values above 1000 are capped at 1000.
		 * @returns Current Query object.
		 */
		(limit: int): DBFormOperation;
	}
	link: {
		/**
		 * Defines a form to be related to the main table of the query using the Link criteria.
		 *
		 * @param formLink - Form to be related.
		 * @returns Current Query object.
		 */
		(formLink: string): DBFormOperation;
		/**
		 * Defines a form to be related to the main table of the query using the Link criteria.
		 *
		 * @param formLink - Form to be related.
		 * @param link - Link object with a subrelation.
		 * @returns Current Query object.
		 */
		(formLink: string, link: DBFormLink): DBFormOperation;
		/**
		 * Defines a form to be related to the main table of the query using the Link criteria.
		 *
		 * @param formLink - Form to be related.
		 * @param where - Where object with the conditions referring to the form you want to relate.
		 * @returns Current Query object.
		 */
		(formLink: string, where: DBFormWhere): DBFormOperation;
		/**
		 * Defines a form to be related to the main table of the query using the Link criteria.
		 *
		 * @param formLink - Form to be related.
		 * @param where - Where object with the conditions referring to the form you want to relate.
		 * @param link - Link object with a subrelation.
		 * @returns Current Query object.
		 */
		(formLink: string, where: DBFormWhere, link: DBFormLink): DBFormOperation;
		/**
		 * Defines a form to be related to the main table of the query using the Link criteria.
		 *
		 * @param formLink - Form to be related.
		 * @returns Current Query object.
		 */
		(formLink: DBFormLink): DBFormOperation;
	}
	order: {
		/**
		 * Defines the ordering of the query.
		 *
		 * @param column - Column for sorting.
		 * @param order - Meaning of ordering.
		 * @returns Current Query object.
		 */
		(column: string, order: string): DBFormOperation;
	}
	page: {
		/**
		 * Returns Page with the items resulting from executing the query in a paged form and other pagination data.
		 *
		 * @param page - Records page number.
		 * @param size - Number of records per page.
		 * @returns Page with items and other pagination data.
		 */
		(page: int, size: int): Values;
		/**
		 * Returns Page with the items resulting from executing the query in a paged form and other pagination data.
		 *
		 * @param pagination - Pagination object with pagination settings.
		 * @returns Page with items and other pagination data.
		 */
		(pagination: DBFormPagination): Values;
	}
	rightJoin: {
		/**
		 * Defines an RIGHT JOIN relationship with a table.
		 *
		 * @param relation - RIGHT JOIN type relationship.
		 * @returns Current Query object.
		 */
		(relation: DBFormRelationship): DBFormOperation;
	}
	set: {
		(column: string, value: java.lang.Object): DBFormOperation;
	}
	setDebug: {
		/**
		 * Defines whether debug is active or not in the query.
		 *
		 * @param enabled - Whether the debug is active or not.
		 * @returns Current Query object.
		 */
		(enabled: boolean): DBFormOperation;
	}
	setDistinct: {
		/**
		 * Defines whether the DISTINCT command will be applied to the query.
		 *
		 * @param enabled - Whether it will be applied or not.
		 * @returns Current Query object.
		 */
		(enabled: boolean): DBFormOperation;
	}
	setFieldsToGet: {
		/**
		 * Defines the fields that will be obtained in the query
		 *
		 * @param fields - The fields that will be obtained in the query.
		 * @returns Current Query object.
		 */
		(fields: DBFormField[]): DBFormOperation;
	}
	setFieldsToSet: {
		(fieldsToSet: DBFormField[]): DBFormOperation;
	}
	setFormName: {
		/**
		 * Defines the name of the query's main table.
		 *
		 * @param tableName - The name of the query's main table.
		 * @returns Current Query object.
		 */
		(tableName: string): DBFormOperation;
	}
	setGroup: {
		/**
		 * Defines the query grouping object.
		 *
		 * @param order - The query grouping object.
		 * @returns Current Query object.
		 */
		(order: DBFormGroup): DBFormOperation;
	}
	setJoin: {
		/**
		 * Defines the Join objects (related tables) referring to the main table of the query.
		 *
		 * @param join - The Join objects (related tables) referring to the main table of the query.
		 * @returns Current Query object.
		 */
		(join: Values | DataSchema | java.util.Map): DBFormOperation;
	}
	setLimit: {
		/**
		 * Defines the maximum number of records returned by the query (maximum of 1000).
		 *
		 * @param limit - Maximum number of records to return, values above 1000 are capped at 1000.
		 * @returns Current Query object.
		 */
		(limit: int): DBFormOperation;
	}
	setOrder: {
		/**
		 * Defines the query ordering object.
		 *
		 * @param order - The query ordering object.
		 * @returns Current Query object.
		 */
		(order: DBFormOrder): DBFormOperation;
	}
	setPagination: {
		/**
		 * Defines the pagination configuration object (if any) of the query.
		 *
		 * @param pagination - the pagination configuration object of the query.
		 * @returns Current Query object.
		 */
		(pagination: DBFormPagination): DBFormOperation;
	}
	setSuboperations: {
		(suboperations: org.netuno.tritao.db.form.suboperation.Suboperation[]): DBFormOperation;
	}
	setWhere: {
		/**
		 * Defines the Where object referring to the main table of the query.
		 *
		 * @param where - Where object of the query's main table.
		 * @returns Current Query object.
		 */
		(where: DBFormWhere[]): DBFormOperation;
	}
	update: {
		/**
		 * Updates the records matching the query conditions with the values set.
		 *
		 * @returns Object with the number of affected records by form.
		 */
		(): Values;
	}
	where: {
		/**
		 * Adds a Where condition to the query, applied only if the Where is valid.
		 *
		 * @param where - Where object with the query conditions.
		 * @returns Current Query object.
		 */
		(where: DBFormWhere): DBFormOperation;
	}
	whereIf: {
		/**
		 * Applies the Where condition only if the given condition is true, otherwise the condition is ignored when building the query.
		 *
		 * @param condition - Condition that defines whether the Where will be applied.
		 * @param where - Where object to be conditionally applied.
		 * @returns Current Query object.
		 */
		(condition: boolean, where: DBFormWhere): DBFormOperation;
	}
}
export default DBFormOperation;