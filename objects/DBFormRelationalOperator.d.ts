import {java, org} from '../types';
import Values from './Values';

/**
 * DBFormRelationalOperator
 * 
 * Definição da configuração da relação do objeto Conditional.
*/
interface DBFormRelationalOperator {
	getInValues: {
		/**
		 * Returns the values ​​that will be used in the relationship if the IN relational operator is used.
		 *
		 * @returns The relationship values.
		 */
		(): Values;
	}
	getOperatorType: {
		/**
		 * Returns the type of the relational operator.
		 *
		 * @returns the type of the relational operator.
		 */
		(): org.netuno.tritao.db.form.where.DBFormRelationalOperatorType;
	}
	getValue: {
		/**
		 * Returns the value used in the relationship.
		 *
		 * @returns The relationship value.
		 */
		(): java.lang.Object;
	}
	setInValues: {
		/**
		 * Defines the values ​​that will be used in the relationship if the IN relational operator is used.
		 *
		 * @param values - The relationship values.
		 * @returns Current RelationOperator object.
		 */
		(values: Values): DBFormRelationalOperator;
	}
	setOperatorType: {
		/**
		 * Defines the type of the relational operator.
		 *
		 * @param operatorType - The type of the relational operator.
		 * @returns Current RelationOperator object.
		 */
		(operatorType: org.netuno.tritao.db.form.where.DBFormRelationalOperatorType): DBFormRelationalOperator;
	}
	setValue: {
		/**
		 * Defines The value used in the relationship.
		 *
		 * @param value - The relationship value.
		 * @returns Current RelationOperator object.
		 */
		(value: java.lang.Object): DBFormRelationalOperator;
	}
}
export default DBFormRelationalOperator;