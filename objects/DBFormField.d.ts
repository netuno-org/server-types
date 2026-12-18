import {java} from '../types';

/**
 * DBFormField
 * 
 * Definição do objeto Field para gerir os campos (coluna, alias e valor) usados nas operações de base de dados com o Query.
*/
interface DBFormField {
	getAlias: {
		/**
		 * Returns the alias (alternative name) of the field.
		 *
		 * @returns The alias of the field.
		 */
		(): string;
	}
	getColumn: {
		/**
		 * Returns the column associated with the field.
		 *
		 * @returns The name of the column.
		 */
		(): string;
	}
	getValue: {
		/**
		 * Returns the value associated with the field.
		 *
		 * @returns The value of the field.
		 */
		(): java.lang.Object;
	}
	setAlias: {
		/**
		 * Defines the alias (alternative name) of the field.
		 *
		 * @param alias - The alias of the field.
		 * @returns Current Field object.
		 */
		(alias: string): DBFormField;
	}
	setColumn: {
		/**
		 * Defines the column associated with the field.
		 *
		 * @param column - The name of the column.
		 * @returns Current Field object.
		 */
		(column: string): DBFormField;
	}
	setValue: {
		/**
		 * Defines the value associated with the field.
		 *
		 * @param value - The value of the field.
		 * @returns Current Field object.
		 */
		(value: java.lang.Object): DBFormField;
	}
}
export default DBFormField;