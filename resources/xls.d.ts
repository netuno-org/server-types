import {java, org} from '../types';
import XLSPosition from '../objects/XLSPosition';
import Values from '../objects/Values';
import File from '../objects/File';
import InputStream from '../objects/InputStream';
import OutputStream from '../objects/OutputStream';
import _storage from './storage';

/**
 * XLS
 * 
 * Create and read _Excel_ files, support for _XLS_ files as _XLSX_ files.
 * 
 * This feature uses the [Apache POI](https://poi.apache.org/ "Apache POI") library.
 * 
 * @example
 * ```javascript
 * const excel = _xls.create();
 * const titles = _val.init()
 *     .add(
 *         _val.init()
 *             .set('value', 'Name')
 *     ).add(
 *         _val.init()
 *             .set('value', 'Age')
 *     );
 * const endPosition = excel.addDataTable(1, 1, titles)
 * const data = _val.init()
 *     .add(
 *         _val.init()
 *             .add(
 *                  _val.init()
 *                      .set('value', 'John')
 *             ).add(
 *                  _val.init()
 *                      .set('value', 24)
 *             )
 *     ).add(
 *         _val.init()
 *             .add(
 *                  _val.init()
 *                      .set('value', 'Annye')
 *             ).add(
 *                  _val.init()
 *                      .set('value', 22)
 *             )
 *     );
 * endPosition = excel.addDataTable(endPosition.row, 1, data)
 * excel.output("ages.xls");
 * ```
*/
interface XLS {
	activeSheet: {
		/**
		 * Sets the spreadsheet that is active.
		 *
		 * @param index - Spreadsheet number.
		 * @returns A instância atual do recurso XLS.
		 */
		(index: int): XLS;
		/**
		 * Sets the spreadsheet that is active.
		 *
		 * @param sheet - Spreadsheet reference object.
		 * @returns The current instance of the XLS resource.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet): XLS;
	}
	addDataTable: {
		/**
		 * Adds a data table to the spreadsheet.
		 *
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @param data - List of data to be inserted.
		 * @returns Reference of the position of the last cell with data entered.
		 */
		(rowIndex: int, colIndex: int, data: java.util.List): XLSPosition;
		/**
		 * Adds a data table to the spreadsheet.
		 *
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @param data - List of data to be inserted.
		 * @param vertical - Insert data vertically.
		 * @returns Reference of the position of the last cell with data entered.
		 */
		(rowIndex: int, colIndex: int, data: java.util.List, vertical: boolean): XLSPosition;
		/**
		 * Adds a data table to the spreadsheet.
		 *
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @param data - List of data to be inserted.
		 * @returns Reference of the position of the last cell with data entered.
		 */
		(rowIndex: int, colIndex: int, data: Values): XLSPosition;
		/**
		 * Adds a data table to the spreadsheet.
		 *
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @param data - List of data to be inserted.
		 * @param vertical - Insert data vertically.
		 * @returns Reference of the position of the last cell with data entered.
		 */
		(rowIndex: int, colIndex: int, data: Values, vertical: boolean): XLSPosition;
		/**
		 * Adds a data table to the spreadsheet.
		 *
		 * @param config - Configuration of the data table.
		 * @param data - List of data to be inserted.
		 * @returns Reference of the position of the last cell with data entered.
		 */
		(config: java.util.Map, data: java.util.List): XLSPosition;
		/**
		 * Adds a data table to the spreadsheet.
		 *
		 * @param sheet - Spreadsheet object.
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @param data - List of data to be inserted.
		 * @returns Reference of the position of the last cell with data entered.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, rowIndex: int, colIndex: int, data: java.util.List): XLSPosition;
		(sheet: org.apache.poi.ss.usermodel.Sheet, rowIndex: int, colIndex: int, data: java.util.List, vertical: boolean): XLSPosition;
		/**
		 * Adds a data table to the spreadsheet.
		 *
		 * @param sheet - Spreadsheet object.
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @param data - List of data to be inserted.
		 * @returns Reference of the position of the last cell with data entered.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, rowIndex: int, colIndex: int, data: Values): XLSPosition;
		(sheet: org.apache.poi.ss.usermodel.Sheet, rowIndex: int, colIndex: int, data: Values, vertical: boolean): XLSPosition;
	}
	anchorType: {
		/**
		 * Generates the type of anchor.
		 *
		 * @param type - Anchor type name, supports:<br/><ul><li>move-and-resize</li><li>dont-move-do-resize</li><li>move-dont-resize</li><li>dont-move-and-resize</li></ul>
		 * @returns The anchor type configured with the defined type.
		 */
		(type: string): org.apache.poi.ss.usermodel.ClientAnchor$AnchorType;
	}
	borderStyle: {
		/**
		 * Generates the outline style of the cell borders.
		 *
		 * @param type - Name of the border style type, supports:<br/><ul><li>none</li><li>thin</li><li>medium</li><li>dashed</li><li>dotted</li><li>thick</li><li>double</li><li>hair</li><li>medium-dashed</li><li>dash-dot</li><li>medium-dash-dot</li></ul>
		 * @returns The border outline style configured with the defined type.
		 */
		(type: string): org.apache.poi.ss.usermodel.BorderStyle;
	}
	cell: {
		/**
		 * Gets a spreadsheet cell and if it does not exist then it will be created.
		 *
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @returns Cell representation object.
		 */
		(rowIndex: int, colIndex: int): org.apache.poi.ss.usermodel.Cell;
		/**
		 * Gets a spreadsheet cell and if it does not exist then it will be created.
		 *
		 * @param sheet - Spreadsheet object.
		 * @param rowIndex - Line number of the sheet.
		 * @param colIndex - Column number.
		 * @returns Cell representation object.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, rowIndex: int, colIndex: int): org.apache.poi.ss.usermodel.Cell;
	}
	cellRangeAddress: {
		/**
		 * Generates the region address of the cell area.
		 *
		 * @param firstRow - First line number.
		 * @param lastRow - Last line number.
		 * @param firstCol - First column number.
		 * @param lastCol - Last column number.
		 * @returns The cell area address reference.
		 */
		(firstRow: int, lastRow: int, firstCol: int, lastCol: int): org.apache.poi.ss.util.CellRangeAddress;
	}
	cellStyle: {
		/**
		 * Creates a new cell style in the workbook.
		 *
		 * @returns The new cell style created.
		 */
		(): org.apache.poi.ss.usermodel.CellStyle;
	}
	cellStyleFormat: {
		/**
		 * Creates a new cell style with an associated format in the workbook.
		 *
		 * @param format - Format standard definition.
		 * @returns The new cell style created with the configured format.
		 */
		(format: string): org.apache.poi.ss.usermodel.CellStyle;
	}
	color: {
		/**
		 * Generates the color code based on predefined names.
		 *
		 * @param color - Color name, supports:<br/><ul><li>black</li><li>brown</li><li>olive_green</li><li>dark_green</li><li>dark_teal</li><li>dark_blue</li><li>indigo</li><li>grey_80_percent</li><li>orange</li><li>dark_yellow</li><li>green</li><li>teal</li><li>blue</li><li>blue_grey</li><li>grey_50_percent</li><li>red</li><li>light_orange</li><li>lime</li><li>sea_green</li><li>aqua</li><li>light_blue</li><li>violet</li><li>grey_40_percent</li><li>pink</li><li>gold</li><li>yellow</li><li>bright_green</li><li>turquoise</li><li>dark_red</li><li>sky_blue</li><li>plum</li><li>grey_25_percent</li><li>rose</li><li>light_yellow</li><li>light_green</li><li>light_turquoise</li><li>pale_blue</li><li>lavender</li><li>white</li><li>cornflower_blue</li><li>lemon_chiffon</li><li>maroon</li><li>orchid</li><li>coral</li><li>royal_blue</li><li>light_cornflower_blue</li><li>tan</li><li>automatic</li></ul>
		 * @returns The color reference.
		 */
		(color: string): java.lang.Object;
	}
	columnReference: {
		/**
		 * Gets the column reference (letters) based on its numeric position.
		 *
		 * @param index - Column number.
		 * @returns Reference in column letters.
		 */
		(index: int): string;
		/**
		 * Gets the numeric position of the column based on the letter reference.
		 *
		 * @param index - Reference in column letters.
		 * @returns Numeric position of the column.
		 */
		(index: string): int;
	}
	create: {
		/**
		 * Creates a new Excel document.
		 *
		 * @example
		 * ```javascript
		 * const excel = _xls.create();
		 * ```
		 *
		 * @returns New XLS resource instance.
		 */
		(): XLS;
	}
	create2007: {
		/**
		 * Creates a new Excel 97-2007 document, in the old format.
		 *
		 * @example
		 * ```javascript
		 * const excel = _xls.create2007();
		 * ```
		 *
		 * @returns New XLS resource instance.
		 */
		(): XLS;
	}
	createSheet: {
		/**
		 * Creates a new spreadsheet.
		 *
		 * @returns Spreadsheet created.
		 */
		(): org.apache.poi.ss.usermodel.Sheet;
		/**
		 * Create a new spreadsheet and define its name.
		 *
		 * @param name - Spreadsheet name.
		 * @returns Spreadsheet created.
		 */
		(name: string): org.apache.poi.ss.usermodel.Sheet;
	}
	fillPattern: {
		/**
		 * Generates the background fill pattern.
		 *
		 * @param type - Fill pattern type, supports:<br/><ul><li>no-fill</li><li>solid-foreground</li><li>fine-dots</li><li>alt-bars</li><li>sparse-dots</li><li>thick-horz-bands</li><li>thick-vert-bands</li><li>thick-backward-diag</li><li>thick-forward-diag</li><li>big-spots</li><li>bricks</li><li>thin-horz-bands</li><li>thin-vert-bands</li><li>thin-backward-diag</li><li>thin-forward-diag</li><li>squares</li><li>diamonds</li><li>less-dots</li><li>least-dots</li></ul>
		 * @returns The fill pattern configured with the defined type.
		 */
		(type: string): org.apache.poi.ss.usermodel.FillPatternType;
	}
	font: {
		/**
		 * Creates a new font style in the workbook.
		 *
		 * @returns The new font style created.
		 */
		(): org.apache.poi.ss.usermodel.Font;
	}
	format: {
		/**
		 * Creates a new cell format in the workbook.
		 *
		 * @param format - Format standard definition.
		 * @returns Identifier code for the new format.
		 */
		(format: string): short;
	}
	getAllSheets: {
		/**
		 * List of all spreadsheets.
		 *
		 * @returns All existing spreadsheets in the document.
		 */
		(): org.apache.poi.ss.usermodel.Sheet[];
	}
	getCellData: {
		/**
		 * Gets an object with data from a spreadsheet cell.
		 *
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @returns Cell data information.
		 */
		(rowIndex: int, colIndex: int): Values;
		/**
		 * Gets an object with data from a spreadsheet cell.
		 *
		 * @param cell - Object that represents the cell.
		 * @returns Cell data information.
		 */
		(cell: org.apache.poi.ss.usermodel.Cell): Values;
		/**
		 * Gets an object with data from a spreadsheet cell.
		 *
		 * @param sheet - Spreadsheet object.
		 * @param rowIndex - Line number of the sheet.
		 * @param colIndex - Column number.
		 * @returns Cell data information.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, rowIndex: int, colIndex: int): Values;
	}
	getNumberOfSheets: {
		/**
		 * Gets the total number of spreadsheets.
		 *
		 * @returns The total number of spreadsheets in the document.
		 */
		(): int;
	}
	getSheet: {
		/**
		 * Get the spreadsheet by number (index).
		 *
		 * @param index - Spreadsheet number.
		 * @returns Spreadsheet referring to the number (index).
		 */
		(index: int): org.apache.poi.ss.usermodel.Sheet;
		/**
		 * Gets the spreadsheet by name.
		 *
		 * @param name - Spreadsheet name.
		 * @returns Spreadsheet for the name.
		 */
		(name: string): org.apache.poi.ss.usermodel.Sheet;
	}
	horizontalAlignment: {
		/**
		 * Generates horizontal alignment.
		 *
		 * @param type - Horizontal alignment type name, supports:<br/><ul><li>general</li><li>left</li><li>center</li><li>right</li><li>fill</li><li>justify</li><li>center-selection</li><li>distributed</li></ul>
		 * @returns The horizontal alignment configured with the defined type.
		 */
		(type: string): org.apache.poi.ss.usermodel.HorizontalAlignment;
	}
	insertPicture: {
		/**
		 * Inserts an image associated with the anchor in a specific spreadsheet.
		 *
		 * @param sheet - Spreadsheet that will be used to insert the image.
		 * @param file - Image file.
		 * @param anchor - Anchor to associate the image.
		 * @returns The reference object of the inserted image.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, file: File, anchor: org.apache.poi.ss.usermodel.ClientAnchor): org.apache.poi.ss.usermodel.Picture;
		/**
		 * Inserts an image associated with the anchor in a specific spreadsheet.
		 *
		 * @param sheet - Spreadsheet that will be used to insert the image.
		 * @param storage - Storage reference associated with an image file.
		 * @param anchor - Anchor to associate the image.
		 * @returns The reference object of the inserted image.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, storage: typeof _storage, anchor: org.apache.poi.ss.usermodel.ClientAnchor): org.apache.poi.ss.usermodel.Picture;
		/**
		 * Insert the image into the specified cell.
		 *
		 * @param file - Image file.
		 * @param linha - Line number.
		 * @param coluna - Column number.
		 * @returns The reference object of the inserted image.
		 */
		(file: File, linha: int, coluna: int): org.apache.poi.ss.usermodel.Picture;
		/**
		 * Inserts an image associated with the anchor.
		 *
		 * @param file - Image file.
		 * @param anchor - Anchor to associate the image.
		 * @returns The reference object of the inserted image.
		 */
		(file: File, anchor: org.apache.poi.ss.usermodel.ClientAnchor): org.apache.poi.ss.usermodel.Picture;
		/**
		 * Insert the image into the specified cell.
		 *
		 * @param storage - Storage reference associated with an image file.
		 * @param linha - Line number.
		 * @param coluna - Column number.
		 * @returns The reference object of the inserted image.
		 */
		(storage: typeof _storage, linha: int, coluna: int): org.apache.poi.ss.usermodel.Picture;
		/**
		 * Inserts an image associated with the anchor.
		 *
		 * @param storage - Storage reference associated with an image file.
		 * @param anchor - Anchor to associate the image.
		 * @returns The reference object of the inserted image.
		 */
		(storage: typeof _storage, anchor: org.apache.poi.ss.usermodel.ClientAnchor): org.apache.poi.ss.usermodel.Picture;
	}
	mergedRegion: {
		/**
		 * Performs the merging of cells in the region.
		 *
		 * @param firstRow - First line number.
		 * @param lastRow - Last line number.
		 * @param firstCol - First column number.
		 * @param lastCol - Last column number.
		 * @returns The reference of the merged cell region.
		 */
		(firstRow: int, lastRow: int, firstCol: int, lastCol: int): int;
		/**
		 * Performs the merging of cells in the passed region in a specific worksheet.
		 *
		 * @param sheet - Spreadsheet that will be merged the cells.
		 * @param firstRow - First line number.
		 * @param lastRow - Last line number.
		 * @param firstCol - First column number.
		 * @param lastCol - Last column number.
		 * @returns The reference of the merged cell region.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, firstRow: int, lastRow: int, firstCol: int, lastCol: int): int;
	}
	open: {
		/**
		 * Opens an Excel file.
		 *
		 * @param input - File data input stream object.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(input: InputStream): XLS;
		/**
		 * Opens an Excel file.
		 *
		 * @param input - File data input stream object.
		 * @param password - File password.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(input: InputStream, password: string): XLS;
		/**
		 * Opens an Excel file.
		 *
		 * @param file - Excel document type file.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(file: File): XLS;
		/**
		 * Opens an Excel file.
		 *
		 * @param file - Excel document type file.
		 * @param password - File password.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(file: File, password: string): XLS;
		/**
		 * Opens an Excel file.
		 *
		 * @param input - File data input stream object.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(input: InputStream): XLS;
		/**
		 * Opens an Excel file.
		 *
		 * @param input - File data input stream object.
		 * @param password - File password.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(input: InputStream, password: string): XLS;
		/**
		 * Opens an Excel file.
		 *
		 * @param storage - Storage reference where the file will be opened.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(storage: typeof _storage): XLS;
		/**
		 * Opens an Excel file.
		 *
		 * @param storage - Storage reference where the file will be opened.
		 * @param password - File password.
		 * @returns File opened in a new instance of the XLS resource.
		 */
		(storage: typeof _storage, password: string): XLS;
	}
	output: {
		/**
		 * Performs the sending of data from the final file to the client to download it.
		 *
		 * @param fileName - Name of the file.
		 */
		(fileName: string): void;
	}
	position: {
		/**
		 * Gets the positioning object.
		 *
		 * @param rowIndex - Line number.
		 * @param colIndex - Column number.
		 * @returns Position reference based on passed coordinates.
		 */
		(rowIndex: int, colIndex: int): XLSPosition;
	}
	read: {
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: InputStream): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: InputStream, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: InputStream, sheetNumber: int): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: InputStream, hiddenSheets: string): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: InputStream, sheetNumber: string, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: InputStream, sheetNumber: string, hiddenSheets: int): Values;
		(input: InputStream, password: string, sheetNumber: int, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: File): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: File, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: File, sheetNumber: int): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: File, sheetNumber: int, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: File, hiddenSheets: string): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: File, sheetNumber: string, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: File, sheetNumber: string, hiddenSheets: int): Values;
		(file: File, password: string, sheetNumber: int, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: typeof _storage): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: typeof _storage, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: typeof _storage, sheetNumber: int): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: typeof _storage, sheetNumber: int, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: typeof _storage, hiddenSheets: string): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: typeof _storage, sheetNumber: string, hiddenSheets: boolean): Values;
		/**
		 * Reads an Excel file, obtains all data.
		 *
		 * @param input - Excel file reference.
		 * @param sheetNumber - Spreadsheet number.
		 * @param hiddenSheets - It also processes hidden spreadsheets.
		 * @returns Structure with all the data obtained by reading and processing the Excel files.
		 */
		(input: typeof _storage, sheetNumber: string, hiddenSheets: int): Values;
		(storage: typeof _storage, password: string, sheetNumber: int, hiddenSheets: boolean): Values;
	}
	row: {
		/**
		 * Gets a row from the spreadsheet and if it does not exist then it will be created.
		 *
		 * @param rowIndex - Line number.
		 * @returns Line representation object.
		 */
		(rowIndex: int): org.apache.poi.ss.usermodel.Row;
		/**
		 * Gets a row from the spreadsheet and if it does not exist then it will be created.
		 *
		 * @param sheet - Spreadsheet object.
		 * @param rowIndex - Line number.
		 * @returns Line representation object.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, rowIndex: int): org.apache.poi.ss.usermodel.Row;
	}
	safeSheetName: {
		/**
		 * Transforms the passed text to be a valid spreadsheet name while complying with Excel rules.
		 *
		 * @param nameProposal - Name that should be transformed.
		 * @returns Valid name to be used as the name of the spreadsheet.
		 */
		(nameProposal: string): string;
		/**
		 * Transforms the passed text to be a valid spreadsheet name while complying with Excel rules.
		 *
		 * @param nameProposal - Name that should be transformed.
		 * @param replaceChar - Replacement character.
		 * @returns Valid name to be used as the name of the spreadsheet.
		 */
		(nameProposal: string, replaceChar: char): string;
	}
	save: {
		/**
		 * Writes the data from the final file to the output.
		 *
		 * @param output - Output where the file will be saved.
		 */
		(output: OutputStream): void;
		/**
		 * Writes the data to the final file.
		 *
		 * @param file - File that will be saved.
		 */
		(file: File): void;
		/**
		 * Writes the data from the final file to the output.
		 *
		 * @param output - Output where the file will be saved.
		 */
		(output: OutputStream): void;
		/**
		 * Writes the data from the final file to the internal storage of the application.
		 *
		 * @param storage - Storage reference where the file will be saved.
		 */
		(storage: typeof _storage): void;
	}
	setCellData: {
		/**
		 * Insert data in a specific cell.
		 *
		 * @param row - Line number.
		 * @param col - Column number.
		 * @param data - Data to be inserted.
		 * @returns The current instance of the XLS resource.
		 */
		(row: int, col: int, data: java.util.Map): XLS;
		/**
		 * Insert data in a specific cell.
		 *
		 * @param row - Line number.
		 * @param col - Column number.
		 * @param data - Data to be inserted.
		 * @returns The current instance of the XLS resource.
		 */
		(row: int, col: int, data: Values): XLS;
		/**
		 * Insert data in a specific cell.
		 *
		 * @param cell - Cell object.
		 * @param data - Data to be inserted.
		 * @returns The current instance of the XLS resource.
		 */
		(cell: org.apache.poi.ss.usermodel.Cell, data: java.util.Map): XLS;
		/**
		 * Insert data in a specific cell.
		 *
		 * @param cell - Cell object.
		 * @param data - Data to be inserted.
		 * @returns The current instance of the XLS resource.
		 */
		(cell: org.apache.poi.ss.usermodel.Cell, data: Values): XLS;
		/**
		 * Inserts data into a specific cell in a spreadsheet.
		 *
		 * @param sheet - Spreadsheet object.
		 * @param row - Line number.
		 * @param col - Column number.
		 * @param data - Data to be inserted.
		 * @returns The current instance of the XLS resource.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, row: int, col: int, data: java.util.Map): XLS;
		/**
		 * Inserts data into a specific cell in a spreadsheet.
		 *
		 * @param sheet - Spreadsheet object.
		 * @param row - Line number.
		 * @param col - Column number.
		 * @param data - Data to be inserted.
		 * @returns The current instance of the XLS resource.
		 */
		(sheet: org.apache.poi.ss.usermodel.Sheet, row: int, col: int, data: Values): XLS;
	}
	sheet: {
		/**
		 * To obtain the current spreadsheet that is being used to manipulate the data.
		 *
		 * @example
		 * ```javascript
		 * const spreadsheet = _xls.create().sheet();
		 * ```
		 *
		 * @returns Gets the current spreadsheet.
		 */
		(): org.apache.poi.ss.usermodel.Sheet;
	}
	units: {
		/**
		 * It obtains the types of units predefined in Excel, useful to perform the conversion between pixels and points.
		 *
		 * @returns The Apache POI class that helps you manipulate Excel units.
		 */
		(): java.lang.Class;
	}
	validSheetName: {
		/**
		 * Checks whether the passed text is a valid spreadsheet name that complies with Excel rules.
		 *
		 * @param nameProposal - Name that must be validated.
		 * @returns Whether it is valid to be used as a spreadsheet name.
		 */
		(nameProposal: string): boolean;
	}
	verticalAlignment: {
		/**
		 * Generates vertical alignment.
		 *
		 * @param type - Vertical alignment type name, supports:<br/><ul><li>top</li><li>center</li><li>bottom</li><li>justify</li><li>distributed</li></ul>
		 * @returns The vertical alignment configured with the defined type.
		 */
		(type: string): org.apache.poi.ss.usermodel.VerticalAlignment;
	}
	workbook: {
		/**
		 * Creates a new Excel document.
		 *
		 * @example
		 * ```javascript
		 * const workbook = _xls.create().workbook();
		 * ```
		 *
		 * @returns Gets the workbook.
		 */
		(): org.apache.poi.ss.usermodel.Workbook;
	}
}
declare const _xls: XLS;
export default _xls;