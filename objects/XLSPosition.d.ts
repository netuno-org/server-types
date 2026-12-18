import {} from '../types';

/**
 * XLSPosition
 * 
 * Contains the reference of the position of a cell in the spreadsheet, with indication of the row and column of the position of the cell.
*/
interface XLSPosition {
	col: {
		/**
		 * The index number of the column related to the position.
		 *
		 * @returns The index of the column.
		 */
		(): int;
	}
	getCol: {
		/**
		 * The index number of the column related to the position.
		 *
		 * @returns The index of the column.
		 */
		(): int;
	}
	getRow: {
		/**
		 * The index number of the row related to the position.
		 *
		 * @returns The index of the row.
		 */
		(): int;
	}
	row: {
		/**
		 * The index number of the row related to the position.
		 *
		 * @returns The index of the row.
		 */
		(): int;
	}
}
export default XLSPosition;