import {java, org} from '../types';
import _storage from './storage';

/**
 * CSV
 * 
 * Processes CSV type files.
 * 
 * This feature uses the [Apache Commons CSV](https://commons.apache.org/proper/commons-csv/ "Apache Commons CSV") library.
*/
interface CSV {
	format: {
		/**
		 * Gets the CSV formatter, supports:<ul><li>default</li><li>excel</li><li>informix-unload</li><li>informix-unload-csv</li><li>mysql</li><li>oracle</li><li>postgresql-csv</li><li>postgresql-text</li><li>rfc4180</li></ul>
		 *
		 * @param formatName - Name of the format to be used.
		 * @returns The type of format to be used.
		 */
		(formatName: string): org.apache.commons.csv.CSVFormat;
	}
	parser: {
		/**
		 * Gets the CSV parser.
		 *
		 * @param reader - Data stream that will be processed.
		 * @returns The parser initialized.
		 */
		(reader: java.io.Reader): org.apache.commons.csv.CSVParser;
		/**
		 * Gets the CSV parser.
		 *
		 * @param reader - Data stream that will be processed.
		 * @param format - Name of the format to be used.
		 * @returns The parser initialized.
		 */
		(reader: java.io.Reader, format: org.apache.commons.csv.CSVFormat): org.apache.commons.csv.CSVParser;
		/**
		 * Gets the CSV parser.
		 *
		 * @param content - Text content that must be processed.
		 * @param format - Name of the format to be used.
		 * @returns The parser initialized.
		 */
		(content: string, format: org.apache.commons.csv.CSVFormat): org.apache.commons.csv.CSVParser;
		/**
		 * Gets the CSV parser.
		 *
		 * @param storage - Path of the file in storage that is to be processed.
		 * @returns The parser initialized.
		 */
		(storage: typeof _storage): org.apache.commons.csv.CSVParser;
		/**
		 * Gets the CSV parser.
		 *
		 * @param storage - Path of the file in storage that is to be processed.
		 * @param charset - Character encoding type code such as:
		 *   - US-ASCII
		 *   - ISO-8859-1
		 *   - UTF-8
		 *   - UTF-16BE
		 *   - UTF-16LE
		 *   - UTF-16
		 * @returns The parser initialized.
		 */
		(storage: typeof _storage, charset: string): org.apache.commons.csv.CSVParser;
		/**
		 * Gets the CSV parser.
		 *
		 * @param storage - Path of the file in storage that is to be processed.
		 * @param charset - Character encoding type code such as:
		 *   - US-ASCII
		 *   - ISO-8859-1
		 *   - UTF-8
		 *   - UTF-16BE
		 *   - UTF-16LE
		 *   - UTF-16
		 * @param format - Name of the format to be used.
		 * @returns The parser initialized.
		 */
		(storage: typeof _storage, charset: string, format: org.apache.commons.csv.CSVFormat): org.apache.commons.csv.CSVParser;
		/**
		 * Gets the CSV parser.
		 *
		 * @param reader - Data stream that will be processed.
		 * @param format - Name of the format to be used.
		 * @returns The parser initialized.
		 */
		(reader: typeof _storage, format: org.apache.commons.csv.CSVFormat): org.apache.commons.csv.CSVParser;
		(storage: typeof _storage, format: org.apache.commons.csv.CSVFormat, characterOffset: long, recordNumber: long): org.apache.commons.csv.CSVParser;
	}
	printer: {
		/**
		 * Gets the CSV printer.
		 *
		 * @param writer - Writer for the CSV file.
		 * @returns The printer initialized.
		 */
		(writer: java.io.Writer): org.apache.commons.csv.CSVPrinter;
		/**
		 * Gets the CSV printer.
		 *
		 * @param writer - Writer for the CSV file.
		 * @param format - Name of the format to be used.
		 * @returns The printer initialized.
		 */
		(writer: java.io.Writer, format: org.apache.commons.csv.CSVFormat): org.apache.commons.csv.CSVPrinter;
		/**
		 * Gets the CSV printer.
		 *
		 * @param writer - Writer for the CSV file.
		 * @returns The printer initialized.
		 */
		(writer: typeof _storage): org.apache.commons.csv.CSVPrinter;
		/**
		 * Gets the CSV printer.
		 *
		 * @param writer - Writer for the CSV file.
		 * @param format - Name of the format to be used.
		 * @returns The printer initialized.
		 */
		(writer: typeof _storage, format: org.apache.commons.csv.CSVFormat): org.apache.commons.csv.CSVPrinter;
	}
}
declare const _csv: CSV;
export default _csv;