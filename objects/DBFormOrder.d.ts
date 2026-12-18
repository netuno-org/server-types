import {} from '../types';

/**
 * DBFormOrder
 * 
 * Definição do objeto Order para ordenação de resultados usando o Query.
*/
interface DBFormOrder {
	getColumn: {
		/**
		 * Returns the column that will be used in sorting.
		 *
		 * @returns The name of the column.
		 */
		(): string;
	}
	getOrder: {
		/**
		 * Returns the sorting direction.
		 *
		 * @returns The sorting direction.
		 */
		(): string;
	}
	setColumn: {
		/**
		 * Defines the column that will be used in sorting.
		 *
		 * @param column - The name of the column.
		 * @returns Current Order object.
		 */
		(column: string): DBFormOrder;
	}
	setOrder: {
		/**
		 * Defines the sorting direction.
		 *
		 * @param order - The sorting direction.
		 * @returns Current Order object.
		 */
		(order: string): DBFormOrder;
	}
}
export default DBFormOrder;