import {} from '../types';

/**
 * DBFormPagination
 * 
 * Definição do objeto Pagination para configurar a paginação de resultados usando o _db.form.
*/
interface DBFormPagination {
	distinct: {
		/**
		 * Returns the column or expression used in the distinct count of the total records.
		 *
		 * @returns The column or expression of the distinct count, or null if not defined.
		 */
		(): string;
		/**
		 * Defines the column or expression used in the distinct count of the total records.
		 *
		 * @param distinct - The column or expression used in the distinct count of the total records.
		 * @returns Current Pagination object.
		 */
		(distinct: string): DBFormPagination;
	}
	getDistinct: {
		/**
		 * Returns the column or expression used in the distinct count of the total records.
		 *
		 * @returns The column or expression of the distinct count, or null if not defined.
		 */
		(): string;
	}
	getOffset: {
		/**
		 * Calculates and returns the record offset based on the page and the number of records per page.
		 *
		 * @returns The number of records skipped before the start of the page.
		 */
		(): int;
	}
	getPage: {
		/**
		 * Returns the current page number.
		 *
		 * @returns The page number.
		 */
		(): int;
	}
	getPageSize: {
		/**
		 * Returns the number of records per page.
		 *
		 * @returns The number of records per page.
		 */
		(): int;
	}
	isUseGroup: {
		/**
		 * Checks if the query grouping is applied when counting the total records.
		 *
		 * @returns True if the grouping is applied to the count.
		 */
		(): boolean;
	}
	offset: {
		/**
		 * Calculates and returns the record offset based on the page and the number of records per page.
		 *
		 * @returns The number of records skipped before the start of the page.
		 */
		(): int;
		/**
		 * Defines the record offset.
		 *
		 * @param offset - The number of records to skip before the start of the page.
		 * @returns Current Pagination object.
		 */
		(offset: int): DBFormPagination;
	}
	page: {
		/**
		 * Returns the current page number.
		 *
		 * @returns The page number.
		 */
		(): int;
		/**
		 * Defines the page number.
		 *
		 * @param page - The page number.
		 * @returns Current Pagination object.
		 */
		(page: int): DBFormPagination;
	}
	setDistinct: {
		/**
		 * Defines the column or expression used in the distinct count of the total records.
		 *
		 * @param distinct - The column or expression used in the distinct count of the total records.
		 * @returns Current Pagination object.
		 */
		(distinct: string): DBFormPagination;
	}
	setOffset: {
		/**
		 * Defines the record offset.
		 *
		 * @param offset - The number of records to skip before the start of the page.
		 * @returns Current Pagination object.
		 */
		(offset: int): DBFormPagination;
	}
	setPage: {
		/**
		 * Defines the page number.
		 *
		 * @param page - The page number.
		 * @returns Current Pagination object.
		 */
		(page: int): DBFormPagination;
	}
	setPageSize: {
		/**
		 * Defines the number of records per page.
		 *
		 * @param pageSize - The number of records per page.
		 * @returns Current Pagination object.
		 */
		(pageSize: int): DBFormPagination;
	}
	setUseGroup: {
		/**
		 * Defines whether the query grouping should be applied when counting the total records.
		 *
		 * @param useGroup - Indicates whether the query grouping should be applied when counting the total records.
		 * @returns Current Pagination object.
		 */
		(useGroup: boolean): DBFormPagination;
	}
	size: {
		/**
		 * Returns the number of records per page.
		 *
		 * @returns The number of records per page.
		 */
		(): int;
		/**
		 * Defines the number of records per page.
		 *
		 * @param pageSize - The number of records per page.
		 * @returns Current Pagination object.
		 */
		(pageSize: int): DBFormPagination;
	}
	useGroup: {
		/**
		 * Checks if the query grouping is applied when counting the total records.
		 *
		 * @returns True if the grouping is applied to the count.
		 */
		(): boolean;
		/**
		 * Defines whether the query grouping should be applied when counting the total records.
		 *
		 * @param useGroup - Indicates whether the query grouping should be applied when counting the total records.
		 * @returns Current Pagination object.
		 */
		(useGroup: boolean): DBFormPagination;
	}
}
export default DBFormPagination;