import {java} from '../types';
import DBFormConditionalOperator from './DBFormConditionalOperator';

/**
 * DBFormWhere
 * 
 * Definição da configuração do objeto Where para construção de condições nas consultas com o recurso _db.form()
*/
interface DBFormWhere {
	and: {
		/**
		 * Defines a condition with the conditional AND operator on the Where object.
		 *
		 * @param column - Column to which the condition will be applied.
		 * @returns Current Where object.
		 */
		(column: string): DBFormWhere;
		/**
		 * Defines a second level conditions with the conditional AND operator on the Where object.
		 *
		 * @param where - Where object of the next level.
		 * @returns Current Where object.
		 */
		(where: DBFormWhere): DBFormWhere;
	}
	contains: {
		/**
		 * Relational operator that filters any occurrence that includes the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	different: {
		/**
		 * Relational operator that filters any occurrence that differs from the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	endsWith: {
		/**
		 * Relational operator that filters any occurrence that ends with the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	equal: {
		/**
		 * Relational operator that filters any occurrence that is exact to the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	equals: {
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param value - Boolean to be compared.
		 * @returns Relational operator.
		 */
		(value: boolean): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param value - Number to be compared.
		 * @returns Relational operator.
		 */
		(value: java.lang.Number): DBFormWhere;
		(arg0: java.lang.Object): boolean;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param value - Text to be compared.
		 * @returns Relational operator.
		 */
		(value: string): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param date - Date to be compared.
		 * @returns Relational operator.
		 */
		(date: java.sql.Date): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param time - Time to be compared.
		 * @returns Relational operator.
		 */
		(time: java.sql.Time): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param timestamp - Date and time (Timestamp) to be compared.
		 * @returns Relational operator.
		 */
		(timestamp: java.sql.Timestamp): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param localDate - Local date (LocalDate) to be compared.
		 * @returns Relational operator.
		 */
		(localDate: java.time.LocalDate): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param localDateTime - Local date and time (LocalDateTime) to be compared.
		 * @returns Relational operator.
		 */
		(localDateTime: java.time.LocalDateTime): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param localTime - Local time (LocalTime) to be compared.
		 * @returns Relational operator.
		 */
		(localTime: java.time.LocalTime): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is exactly equal to the given value.
		 *
		 * @param uid - UUID to be compared.
		 * @returns Relational operator.
		 */
		(uid: java.util.UUID): DBFormWhere;
	}
	getConditions: {
		/**
		 * Returns the other nested conditions of the object.
		 *
		 * @returns The other nested conditions of the object.
		 */
		(): DBFormConditionalOperator[];
	}
	getTable: {
		/**
		 * Returns the name of the table to which the condition will be applied.
		 *
		 * @returns The name of the table to which the condition will be applied.
		 */
		(): string;
	}
	greaterOrEqualsThan: {
		/**
		 * Relational operator that filters out any occurrence that is greater or equals than the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	greaterThan: {
		/**
		 * Relational operator that filters out any occurrence that is greater than the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	in: {
		/**
		 * Relational operator that filters any occurrence that is equal to any of the given patterns.
		 *
		 * @param values - Conditional values.
		 * @returns Relational operator.
		 */
		(values: java.lang.Object[]): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is equal to any of the given patterns.
		 *
		 * @param values - Conditional values.
		 * @returns Relational operator.
		 */
		(values: java.lang.Object): DBFormWhere;
	}
	inRaw: {
		(value: java.lang.Object): DBFormWhere;
	}
	isValid: {
		(): boolean;
	}
	lessOrEqualsThan: {
		/**
		 * Relational operator that filters out any occurrence that is less or equals than the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	lessThan: {
		/**
		 * Relational operator that filters out any occurrence that is less than the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	notContains: {
		/**
		 * Relational operator that filters any occurrence that does not contain the given pattern.
		 *
		 * @param value - Condition value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	notEndsWith: {
		/**
		 * Relational operator that filters any occurrence that does not end with the given pattern.
		 *
		 * @param value - Condition value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	notEqual: {
		/**
		 * Relational operator that filters any occurrence that is different from the given value.
		 *
		 * @param value - Condition value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	notEquals: {
		/**
		 * Relational operator that filters any occurrence that is different from the given value.
		 *
		 * @param value - Condition value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	notIn: {
		/**
		 * Relational operator that filters any occurrence that is different any of the given patterns.
		 *
		 * @param values - Conditional values.
		 * @returns Relational operator.
		 */
		(values: java.lang.Object[]): DBFormWhere;
		/**
		 * Relational operator that filters any occurrence that is different any of the given patterns.
		 *
		 * @param values - Conditional values.
		 * @returns Relational operator.
		 */
		(values: java.lang.Object): DBFormWhere;
	}
	notStartsWith: {
		/**
		 * Relational operator that filters any occurrence that does not start with the given pattern.
		 *
		 * @param value - Condition value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
	or: {
		/**
		 * Defines a condition with the conditional OR operator on the Where object.
		 *
		 * @param column - Column to which the condition will be applied.
		 * @returns Current Where object.
		 */
		(column: string): DBFormWhere;
		/**
		 * Defines a second level conditions with the conditional OR operator on the Where object.
		 *
		 * @param where - Where object of the next level.
		 * @returns Current Where object.
		 */
		(where: DBFormWhere): DBFormWhere;
	}
	setConditions: {
		/**
		 * Defines the other nested conditions of the object.
		 *
		 * @param conditions - The other nested conditions of the object.
		 * @returns Current Where object.
		 */
		(conditions: DBFormConditionalOperator[]): DBFormWhere;
	}
	setTable: {
		/**
		 * Defines the name of the table to which the condition will be applied.
		 *
		 * @param tableName - The name of the table to which the condition will be applied.
		 * @returns Current Where object.
		 */
		(tableName: string): DBFormWhere;
	}
	setValid: {
		(valid: boolean): DBFormWhere;
	}
	startsWith: {
		/**
		 * Relational operator that filters any occurrence that starts with the given pattern.
		 *
		 * @param value - Conditional value.
		 * @returns Relational operator.
		 */
		(value: java.lang.Object): DBFormWhere;
	}
}
export default DBFormWhere;