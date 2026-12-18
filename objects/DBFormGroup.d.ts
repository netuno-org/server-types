import {java} from '../types';

/**
 * DBFormGroup
 * 
 * Definição do objeto Group para agrupamento de resultados com Query.
*/
interface DBFormGroup {
	getColumns: {
		/**
		 * Returns the columns that will be used to perform the grouping.
		 *
		 * @returns Columns.
		 */
		(): java.lang.String[];
	}
	setColumns: {
		/**
		 * Defines the columns that will be used to perform the grouping.
		 *
		 * @param column - columns.
		 * @returns Current Group object.
		 */
		(column: java.lang.String[]): DBFormGroup;
	}
}
export default DBFormGroup;