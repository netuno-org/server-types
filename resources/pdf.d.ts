import {com, org} from '../types';
import InputStream from '../objects/InputStream';
import Values from '../objects/Values';
import File from '../objects/File';
import OutputStream from '../objects/OutputStream';
import _storage from './storage';

/**
 * PDF
 * 
 * Allows you to read, create and modify PDF files.
 * 
 * The [iText](https://itextpdf.com/) library is used to generate PDFs.
*/
interface PDF {
	areaBreak: {
		/**
		 * Creates an AreaBreak that terminates a previous area type.
		 *
		 * @returns Terminates the previous area and returns a new one.
		 */
		(): com.itextpdf.layout.element.AreaBreak;
		/**
		 * Creates an AreaBreak that terminates a previous area type.
		 *
		 * @param pageSize - Size of the new content.
		 * @returns Terminates the previous area and returns a new one.
		 */
		(pageSize: com.itextpdf.kernel.geom.PageSize): com.itextpdf.layout.element.AreaBreak;
		/**
		 * Creates an AreaBreak that terminates a previous area type.
		 *
		 * @param type - Type of the new area.
		 * @returns Terminates the previous area and returns a new one.
		 */
		(type: string): com.itextpdf.layout.element.AreaBreak;
	}
	border: {
		/**
		 * Creates a border type.
		 *
		 * @param border - Border type.
		 * @returns Returns a border width of the type inserted.
		 */
		(border: string): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double, opacity: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double, opacity: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double, opacity: int): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float, opacity: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a customized border with type, color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns the created customized border.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float, opacity: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type, color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, color, width and opacity inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float, opacity: int): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int, opacity: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int, opacity: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int, opacity: int): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @returns Returns a border width of the type inserted,coloured black and the width inserted.
		 */
		(border: string, width: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: double, opacity: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: double, opacity: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a border type, width and color inserted.
		 */
		(border: string, color: double, width: int): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @returns Returns a border width of the type inserted,coloured black and the width inserted.
		 */
		(border: string, width: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: float, opacity: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: float, opacity: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: float, opacity: int): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @returns Returns a border width of the type inserted,coloured black and the width inserted.
		 */
		(border: string, width: int): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: int, opacity: double): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: int, opacity: float): com.itextpdf.layout.borders.Border;
		/**
		 * Creates a border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: int, opacity: int): com.itextpdf.layout.borders.Border;
	}
	border3D: {
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double, opacity: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double, opacity: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: double, opacity: int): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float, opacity: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a customized 3D border with type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns the created customized 3D border.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float, opacity: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, color, width and opacity inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: float, opacity: int): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int, opacity: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @returns Returns a 3D border type,color,width inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int, opacity: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type,color, width and opacity inserted.
		 *
		 * @param border - Border type.
		 * @param color - Border color.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type,color,width and opacity inserted.
		 */
		(border: string, color: com.itextpdf.kernel.colors.Color, width: int, opacity: int): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a border type 3D with a inserted width.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @returns Returns a 3D border width of the type inserted,coloured black and the width inserted.
		 */
		(border: string, width: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: double, opacity: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: double, opacity: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: double, opacity: int): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a border type 3D with a inserted width.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @returns Returns a 3D border width of the type inserted,coloured black and the width inserted.
		 */
		(border: string, width: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: float, opacity: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: float, opacity: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: float, opacity: int): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a border type 3D.
		 *
		 * @param border - Border type.
		 * @returns Returns a 3D border width of the type inserted,coloured black.
		 */
		(border: string, width: int): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: int, opacity: double): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: int, opacity: float): com.itextpdf.layout.borders.Border3D;
		/**
		 * Creates a 3D border type with a inserted width and opacity.
		 *
		 * @param border - Border type.
		 * @param width - Border width.
		 * @param opacity - Border opacity.
		 * @returns Returns a 3D border type, the width and opacity inserted, coloured black.
		 */
		(border: string, width: int, opacity: int): com.itextpdf.layout.borders.Border3D;
	}
	canvas: {
		/**
		 * Creates an rectangular text area.
		 *
		 */
		(doc: com.itextpdf.kernel.pdf.PdfDocument, pageNum: int): com.itextpdf.kernel.pdf.canvas.PdfCanvas;
		/**
		 * Creates an rectangular text area.
		 *
		 */
		(page: com.itextpdf.kernel.pdf.PdfPage): com.itextpdf.kernel.pdf.canvas.PdfCanvas;
	}
	cell: {
		/**
		 * Creates a new table cell.
		 *
		 * @returns Returns the created cell.
		 */
		(): com.itextpdf.layout.element.Cell;
		/**
		 * Creates a new table cell with rowspan or colspan.
		 *
		 * @param rowspan - Number of rowspan.
		 * @param colspan - Number of colspan.
		 * @returns Returns the created cell.
		 */
		(rowspan: int, colspan: int): com.itextpdf.layout.element.Cell;
	}
	color: {
		(color: string): com.itextpdf.kernel.colors.Color;
	}
	colorCMYK: {
		(cyan: double, magenta: double, yellow: double, black: double): com.itextpdf.kernel.colors.DeviceCmyk;
		(cyan: float, magenta: float, yellow: float, black: float): com.itextpdf.kernel.colors.DeviceCmyk;
		(cyan: int, magenta: int, yellow: int, black: int): com.itextpdf.kernel.colors.DeviceCmyk;
	}
	colorGray: {
		(value: double): com.itextpdf.kernel.colors.DeviceGray;
		(value: float): com.itextpdf.kernel.colors.DeviceGray;
		(value: int): com.itextpdf.kernel.colors.DeviceGray;
	}
	colorRGB: {
		(red: double, green: double, blue: double): com.itextpdf.kernel.colors.DeviceRgb;
		(red: float, green: float, blue: float): com.itextpdf.kernel.colors.DeviceRgb;
		(red: int, green: int, blue: int): com.itextpdf.kernel.colors.DeviceRgb;
	}
	extract: {
		/**
		 * Extracts the content of PDF's.
		 *
		 * @param content - Content to be extracted.
		 * @returns Returns the extracted content.
		 */
		(content: InputStream): Values;
		/**
		 * Extracts the content of PDFs.
		 *
		 * @param storage - Caminho do armazenamento.
		 * @returns Returns the extracted content.
		 */
		(storage: typeof _storage | File | org.netuno.psamata.io.IO): Values;
		/**
		 * Extracts the content of PDF's.
		 *
		 * @param content - Content to be extracted.
		 * @returns Returns the extracted content.
		 */
		(content: InputStream): Values;
	}
	font: {
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @returns Returns the created font.
		 */
		(storage: string): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @returns Returns the created font.
		 */
		(storage: File): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @param encoding - Font encoding.
		 * @returns Returns the created font.
		 */
		(storage: File, encoding: boolean): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @param encoding - Font encoding.
		 * @returns Returns the created font.
		 */
		(storage: File, encoding: string): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @param encoding - Font encoding.
		 * @returns Returns the created font.
		 */
		(storage: File, encoding: string, embedded: boolean): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @returns Returns the created font.
		 */
		(storage: typeof _storage): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @param encoding - Font encoding.
		 * @returns Returns the created font.
		 */
		(storage: typeof _storage, encoding: boolean): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @param encoding - Font encoding.
		 * @returns Returns the created font.
		 */
		(storage: typeof _storage, encoding: string): com.itextpdf.kernel.font.PdfFont;
		/**
		 * Creates a font.
		 *
		 * @param storage - Storage path.
		 * @param encoding - Font encoding.
		 * @returns Returns the created font.
		 */
		(storage: typeof _storage, encoding: string, embedded: boolean): com.itextpdf.kernel.font.PdfFont;
	}
	fromHTML: {
		(content: string): File;
		(doc: org.w3c.dom.Document): File;
	}
	getDocument: {
		/**
		 * Obtém o objecto Document do iText para a estrutura do documento PDF.
		 *
		 * @returns Gere a estrutura do documento.
		 */
		(): com.itextpdf.layout.Document;
	}
	getPdfDocument: {
		/**
		 * Gets the PdfDocument object of the iText to build the PDf document.
		 *
		 * @returns Manage the PDF document build.
		 */
		(): com.itextpdf.kernel.pdf.PdfDocument;
	}
	getPdfReader: {
		/**
		 * Gets the PdfReader object of the iText to read the PDF document.
		 *
		 * @returns Manage the PDF document read.
		 */
		(): com.itextpdf.kernel.pdf.PdfReader;
	}
	getPdfWriter: {
		/**
		 * Gets the PdfWriter object of the iText to bytes write in the PDF file.
		 *
		 * @returns Manage the bytes write in the PDF file.
		 */
		(): com.itextpdf.kernel.pdf.PdfWriter;
	}
	horizontalAlignment: {
		/**
		 * Creates the horizontal alignment type.
		 *
		 * @param type - Alignment type name, supports:<ul><li>left</li><li>center</li><li>right</li></ul>
		 * @returns Returns the horizontal alignment type.
		 */
		(type: string): com.itextpdf.layout.properties.HorizontalAlignment;
	}
	image: {
		(file: File): com.itextpdf.layout.element.Image;
		(storage: typeof _storage): com.itextpdf.layout.element.Image;
	}
	init: {
		/**
		 * Creates a new resource object to build PDFs.
		 *
		 * @example
		 * ```javascript
		 * const pdf = _pdf.init();
		 * ```
		 *
		 * @returns New instance of the PDF resource.
		 */
		(): PDF;
	}
	line: {
		/**
		 * Creates a customized border with type,color, width and opacity inserted.
		 *
		 * @param type - Line type.
		 * @param color - Line color.
		 * @param width - Line width.
		 * @returns Returns the created customized border.
		 */
		(type: string, color: com.itextpdf.kernel.colors.Color, width: double): com.itextpdf.kernel.pdf.canvas.draw.ILineDrawer;
		/**
		 * Creates a customized line with type,color, width inserted.
		 *
		 * @param type - Line type.
		 * @param color - Line color.
		 * @param width - Line width.
		 * @returns Returns the created customized line.
		 */
		(type: string, color: com.itextpdf.kernel.colors.Color, width: float): com.itextpdf.kernel.pdf.canvas.draw.ILineDrawer;
		/**
		 * Creates a line type with color and width inserted.
		 *
		 * @param line - Line type.
		 * @param color - Line color.
		 * @param width - Line width.
		 * @returns Returns the line type, color and width inserted.
		 */
		(line: string, color: com.itextpdf.kernel.colors.Color, width: int): com.itextpdf.kernel.pdf.canvas.draw.ILineDrawer;
	}
	newDocument: {
		/**
		 * Cria um novo documento.
		 *
		 */
		(): com.itextpdf.layout.Document;
		/**
		 * Creates a PDF document with specific page size.
		 *
		 * @param pageSize - Page size.
		 * @returns Returns PDF document with the page size defined.
		 */
		(pageSize: com.itextpdf.kernel.geom.PageSize): com.itextpdf.layout.Document;
		/**
		 * Creates a new PDF document with A4 page size.
		 *
		 * @returns Returns PDF document with the page size A4.
		 */
		(output: OutputStream): com.itextpdf.layout.Document;
		/**
		 * Creates a PDF document with specific page size.
		 *
		 * @param out - File path.
		 * @param pageSize - Page size.
		 * @returns Returns PDF document with the page size defined.
		 */
		(output: OutputStream, pageSize: com.itextpdf.kernel.geom.PageSize): com.itextpdf.layout.Document;
		/**
		 * Creates a PDF document with specific page size.
		 *
		 * @param out - File path.
		 * @param pageSize - Page size.
		 * @returns Returns PDF document with the page size defined.
		 */
		(output: typeof _storage | File | org.netuno.psamata.io.IO, pageSize: com.itextpdf.kernel.geom.PageSize): com.itextpdf.layout.Document;
	}
	openDocument: {
		/**
		 * Opens a PDF documment corresponding to the inserted path.
		 *
		 * @param path - File path.
		 * @returns Returns PDF document openned.
		 */
		(path: InputStream): com.itextpdf.layout.Document;
		(input: InputStream, output: OutputStream): com.itextpdf.layout.Document;
		(input: InputStream, output: typeof _storage | File | org.netuno.psamata.io.IO): com.itextpdf.layout.Document;
		/**
		 * Opens a PDF documment corresponding to the inserted path.
		 *
		 * @param path - File path.
		 * @returns Returns PDF document openned.
		 */
		(path: typeof _storage | File | org.netuno.psamata.io.IO): com.itextpdf.layout.Document;
		(input: typeof _storage | File | org.netuno.psamata.io.IO, output: OutputStream): com.itextpdf.layout.Document;
		(input: typeof _storage | File | org.netuno.psamata.io.IO, output: typeof _storage | File | org.netuno.psamata.io.IO): com.itextpdf.layout.Document;
	}
	pageSize: {
		/**
		 * Gets the page size definition from the width and height.
		 *
		 * @param width - Width of the page.
		 * @param height - Height of the page.
		 * @returns Page Definition.
		 */
		(width: float, height: float): com.itextpdf.kernel.geom.PageSize;
		/**
		 * Gets page size definition, pages codes supported:<br/><ul><li>A0</li><li>A1</li><li>A2</li><li>A3</li><li>A4</li><li>A5</li><li>A6</li><li>A7</li><li>A8</li><li>A9</li><li>A10</li><li>B0</li><li>B1</li><li>B2</li><li>B3</li><li>B4</li><li>B5</li><li>B6</li><li>B7</li><li>B8</li><li>B9</li><li>B10</li><li>default</li><li>executive</li><li>ledger</li><li>legal</li><li>letter</li><li>tabloid</li></ul>
		 *
		 * @param page - Page type code.
		 * @returns Page definition.
		 */
		(page: string): com.itextpdf.kernel.geom.PageSize;
	}
	paragraph: {
		/**
		 * Creates a paragraph.
		 *
		 * @returns The new paragraph object with the text object added as content.
		 */
		(): com.itextpdf.layout.element.Paragraph;
		/**
		 * Creates a paragraph.
		 *
		 * @param text - Text object that will be used as content in the paragraph.
		 * @returns The new paragraph object with the text object added as content.
		 */
		(text: com.itextpdf.layout.element.Text): com.itextpdf.layout.element.Paragraph;
		/**
		 * Creates a paragraph.
		 *
		 * @param text - Text that will be presented in the paragraph.
		 * @returns The new paragraph object with the text.
		 */
		(text: string): com.itextpdf.layout.element.Paragraph;
	}
	paragraphArea: {
		/**
		 * Calculates the area of a paragraph, allows you to obtain the height and width that the paragraph text will occupy in the PDF.
		 *
		 * @param paragraph - The paragraph object whose area will be calculated.
		 * @returns The new paragraph object with the text.
		 */
		(paragraph: com.itextpdf.layout.element.Paragraph): com.itextpdf.kernel.geom.Rectangle;
	}
	setDocument: {
		/**
		 * Sets the PDF document object of the iText.
		 *
		 * @param document - Document object of the iText.
		 * @returns The current instance of the PDF resource.
		 */
		(document: com.itextpdf.layout.Document): PDF;
	}
	string: {
		/**
		 * String is a sequence of characters, that is, it is a text, this method obtains a native string object for PDF from an array of bytes.
		 *
		 * @param text - The text bytes that will be used in the new native PDF string.
		 * @returns The new native string for PDF.
		 */
		(text: byte[]): com.itextpdf.kernel.pdf.PdfString;
		/**
		 * String is a sequence of characters, that is, it is a text, this method obtains a native string object for PDF.
		 *
		 * @param text - The string that will be used in the new PDF native string.
		 * @returns The new native string for PDF.
		 */
		(text: string): com.itextpdf.kernel.pdf.PdfString;
		/**
		 * String is a sequence of characters, that is, it is a text, this method obtains a native string object for PDF.
		 *
		 * @param text - The string that will be used in the new PDF native string.
		 * @param encoding - Name of the encoding type for the text.
		 * @returns The new native string for PDF.
		 */
		(text: string, encoding: string): com.itextpdf.kernel.pdf.PdfString;
	}
	style: {
		/**
		 * Creates a new style that is useful for reusing styling.
		 *
		 * @returns Returns a new style to PDF.
		 */
		(): com.itextpdf.layout.Style;
	}
	table: {
		/**
		 * Creates a new table.
		 *
		 * @param columns - Columns number.
		 * @returns Returns the created table.
		 */
		(columns: double[]): com.itextpdf.layout.element.Table;
		/**
		 * Creates a table with the columns width defined.
		 *
		 * @param columnWidth - List of widths of each table column.
		 * @param largeTable - Define as large table.
		 * @returns Returns a table with the columns width has been defined.
		 */
		(columnWidth: double[], largeTable: boolean): com.itextpdf.layout.element.Table;
		/**
		 * Creates a new table.
		 *
		 * @param columns - Columns number.
		 * @returns Returns the created table.
		 */
		(columns: float[]): com.itextpdf.layout.element.Table;
		/**
		 * Creates a table with the columns width defined.
		 *
		 * @param columnWidth - List of widths of each table column.
		 * @param largeTable - Define as large table.
		 * @returns Returns a table with the columns width has been defined.
		 */
		(columnWidth: float[], largeTable: boolean): com.itextpdf.layout.element.Table;
		/**
		 * Creates a new table.
		 *
		 * @param columns - Columns number.
		 * @returns Returns the created table.
		 */
		(columns: int[]): com.itextpdf.layout.element.Table;
		/**
		 * Creates a table with the columns width defined.
		 *
		 * @param columnWidth - List of widths of each table column.
		 * @param largeTable - Define as large table.
		 * @returns Returns a table with the columns width has been defined.
		 */
		(columnWidth: int[], largeTable: boolean): com.itextpdf.layout.element.Table;
		/**
		 * Creates a new table.
		 *
		 * @param columns - Columns number.
		 * @returns Returns the created table.
		 */
		(columns: int): com.itextpdf.layout.element.Table;
		/**
		 * Creates a table with the columns width defined.
		 *
		 * @param columnWidth - List of widths of each table column.
		 * @returns Returns a table with the columns width has been defined.
		 */
		(columnWidth: any[]): com.itextpdf.layout.element.Table;
		/**
		 * Creates a table with the columns width defined.
		 *
		 * @param columnWidth - List of widths of each table column.
		 * @param largeTable - Define as large table.
		 * @returns Returns a table with the columns width has been defined.
		 */
		(columnWidth: any[], largeTable: boolean): com.itextpdf.layout.element.Table;
		/**
		 * Creates a table with the columns width defined.
		 *
		 * @param columnWidth - List of widths of each table column.
		 * @returns Returns a table with the columns width has been defined.
		 */
		(columnWidth: Values): com.itextpdf.layout.element.Table;
		/**
		 * Creates a table with the columns width defined.
		 *
		 * @param columnWidth - List of widths of each table column.
		 * @param largeTable - Define as large table.
		 * @returns Returns a table with the columns width has been defined.
		 */
		(columnWidth: Values, largeTable: boolean): com.itextpdf.layout.element.Table;
	}
	text: {
		/**
		 * Creates new text with the inserted text.
		 *
		 * @param content - Content to be created.
		 * @returns Returns the text content.
		 */
		(content: string): com.itextpdf.layout.element.Text;
	}
	textAlignment: {
		/**
		 * Creates the text alignment type.
		 *
		 * @param type - Alignment type name, supports:<ul><li>left</li><li>center</li><li>right</li><li>justified</li><li>justified-all</li></ul>
		 * @returns Returns the alignment type for text.
		 */
		(type: string): com.itextpdf.layout.properties.TextAlignment;
	}
	toHTML: {
		/**
		 * Converts the inserted content to HTML.
		 *
		 * @param content - Content to HTML.
		 * @returns Returns the Html.
		 */
		(content: InputStream): string;
		/**
		 * Converts the inserted content to HTML.
		 *
		 * @param content - Content to HTML.
		 * @returns Returns the Html.
		 */
		(content: File): string;
		/**
		 * Converts the inserted content to HTML.
		 *
		 * @param content - Content to HTML.
		 * @returns Returns the Html.
		 */
		(content: InputStream): string;
		/**
		 * Converts the inserted content to HTML.
		 *
		 * @param content - Content to HTML.
		 * @returns Returns the Html.
		 */
		(content: typeof _storage): string;
	}
	toImage: {
		(input: InputStream, startPage: int, endPage: int, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(input: InputStream, startPage: int, endPage: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(input: InputStream, pageNumber: int, destinationPath: File, filePrefixName: string, fileExtension: string): void;
		(input: InputStream, pageNumber: int, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(input: InputStream, pageNumber: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string): void;
		(input: InputStream, pageNumber: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(input: InputStream, destinationPath: File, filePrefixName: string, fileExtension: string): void;
		(input: InputStream, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(input: InputStream, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string): void;
		(input: InputStream, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: File, startPage: int, endPage: int, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: File, startPage: int, endPage: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: File, pageNumber: int, destinationPath: File, filePrefixName: string, fileExtension: string): void;
		(source: File, pageNumber: int, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: File, pageNumber: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string): void;
		(source: File, pageNumber: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: File, destinationPath: File, filePrefixName: string, fileExtension: string): void;
		(source: File, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: File, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string): void;
		(source: File, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: typeof _storage, startPage: int, endPage: int, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: typeof _storage, startPage: int, endPage: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: typeof _storage, pageNumber: int, destinationPath: File, filePrefixName: string, fileExtension: string): void;
		(source: typeof _storage, pageNumber: int, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: typeof _storage, pageNumber: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string): void;
		(source: typeof _storage, pageNumber: int, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: typeof _storage, destinationPath: File, filePrefixName: string, fileExtension: string): void;
		(source: typeof _storage, destinationPath: File, filePrefixName: string, fileExtension: string, dpi: int): void;
		(source: typeof _storage, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string): void;
		(source: typeof _storage, destinationPath: typeof _storage, filePrefixName: string, fileExtension: string, dpi: int): void;
	}
	toImageAsByteArray: {
		(input: InputStream, startPage: int, endPage: int, fileExtension: string, dpi: int): any[];
		(input: InputStream, pageNumber: int, fileExtension: string): any[];
		(input: InputStream, pageNumber: int, fileExtension: string, dpi: int): any[];
		(input: InputStream, fileExtension: string): any[];
		(input: InputStream, fileExtension: string, dpi: int): any[];
	}
	toText: {
		/**
		 * Converts to text the inserted content.
		 *
		 * @param content - Content to text.
		 * @returns Returns the Html.
		 */
		(content: InputStream): string;
		/**
		 * Converts to text the inserted content.
		 *
		 * @param content - Content to text.
		 * @returns Returns the Html.
		 */
		(content: File): string;
		/**
		 * Converts to text the inserted content.
		 *
		 * @param content - Content to text.
		 * @returns Returns the Html.
		 */
		(content: InputStream): string;
		/**
		 * Converts to text the inserted content.
		 *
		 * @param content - Content to text.
		 * @returns Returns the Html.
		 */
		(content: typeof _storage): string;
	}
	verticalAlignment: {
		/**
		 * Creates the vertical alignment type.
		 *
		 * @param type - Alignment type name, supports:<ul><li>top</li><li>middle</li><li>bottom</li></ul>
		 * @returns Returns the vertical alignment type.
		 */
		(type: string): com.itextpdf.layout.properties.VerticalAlignment;
	}
}
declare const _pdf: PDF;
export default _pdf;