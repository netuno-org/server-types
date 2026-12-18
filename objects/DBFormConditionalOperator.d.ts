import {org} from '../types';
import DBFormRelationalOperator from './DBFormRelationalOperator';
import DBFormWhere from './DBFormWhere';

/**
 * DBFormConditionalOperator
 * 
 * Definição da configuração do objeto Condition para construção de condições com o objeto Where
*/
interface DBFormConditionalOperator {
	getColumn: {
		/**
		 * Returns the name of the column to which the condition will be applied.
		 *
		 * @returns The name of the column to which the condition will be applied.
		 */
		(): string;
	}
	getOperator: {
		/**
		 * Returns the condition condition operator.
		 *
		 * @returns The condition condition operator.
		 */
		(): org.netuno.tritao.db.form.where.DBFormConditionalOperatorType;
	}
	getRelationOperator: {
		/**
		 * Returns the relationship settings.
		 *
		 * @returns The relationship settings.
		 */
		(): DBFormRelationalOperator;
	}
	getSubCondition: {
		/**
		 * Returns the next level of conditions within the current condition.
		 *
		 * @returns The next level of conditions within the current condition.
		 */
		(): DBFormWhere;
	}
	hasSubCondition: {
		/**
		 * Returns whether the current object has subconditions or not.
		 *
		 * @returns Whether you have it or not.
		 */
		(): boolean;
	}
	setColumn: {
		/**
		 * Defines the name of the column to which the condition will be applied.
		 *
		 * @param column - The name of the column to which the condition will be applied.
		 * @returns Current Condition object.
		 */
		(column: string): DBFormConditionalOperator;
	}
	setOperator: {
		/**
		 * Defines the condition condition operator.
		 *
		 * @param column - The condition condition operator.
		 * @returns Current Condition object.
		 */
		(column: org.netuno.tritao.db.form.where.DBFormConditionalOperatorType): DBFormConditionalOperator;
	}
	setRelationOperator: {
		/**
		 * Defines the relationship settings.
		 *
		 * @param relationOperator - The relationship settings.
		 * @returns Current Condition object.
		 */
		(relationOperator: DBFormRelationalOperator): DBFormConditionalOperator;
	}
	setSubCondition: {
		/**
		 * Defines the next level of conditions within the current condition.
		 *
		 * @param subcondition - The next level of conditions within the current condition.
		 * @returns Current Condition object.
		 */
		(subcondition: DBFormWhere): DBFormConditionalOperator;
	}
}
export default DBFormConditionalOperator;