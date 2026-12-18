import {java, org} from '../types';

/**
 * OutputStream
 * 
 * É utilizado para gerir a saída do fluxo de dados.
*/
interface OutputStream {
	close: {
		(): void;
	}
	closeMirrors: {
		(): OutputStream;
	}
	finish: {
		(): OutputStream;
	}
	flush: {
		(): void;
	}
	getLength: {
		(): int;
	}
	getMirrors: {
		(): OutputStream[];
	}
	getNotify: {
		(): org.netuno.psamata.io.OutputStreamNotify;
	}
	isEmpty: {
		(): boolean;
	}
	isEnabled: {
		(): boolean;
	}
	isStarted: {
		(): boolean;
	}
	nullOutputStream: {
		(): OutputStream;
	}
	print: {
		(v: boolean): OutputStream;
		(v: byte): OutputStream;
		(v: char): OutputStream;
		(v: double): OutputStream;
		(v: float): OutputStream;
		(v: int): OutputStream;
		(text: string): OutputStream;
		(text: string, charset: string): OutputStream;
		(text: string, charset: java.nio.charset.Charset): OutputStream;
		(v: long): OutputStream;
		(v: short): OutputStream;
	}
	printAndClose: {
		(v: boolean): OutputStream;
		(v: byte): OutputStream;
		(v: char): OutputStream;
		(v: double): OutputStream;
		(v: float): OutputStream;
		(v: int): OutputStream;
		(text: string): OutputStream;
		(text: string, charset: string): OutputStream;
		(text: string, charset: java.nio.charset.Charset): OutputStream;
		(v: long): OutputStream;
		(v: short): OutputStream;
	}
	printf: {
		(format: string, objects: java.lang.Object[]): OutputStream;
		(format: string, charset: string, objects: java.lang.Object[]): OutputStream;
		(format: string, charset: java.nio.charset.Charset, objects: java.lang.Object[]): OutputStream;
	}
	printfAndClose: {
		(format: string, objects: java.lang.Object[]): OutputStream;
		(format: string, charset: string, objects: java.lang.Object[]): OutputStream;
		(format: string, charset: java.nio.charset.Charset, objects: java.lang.Object[]): OutputStream;
	}
	println: {
		(): OutputStream;
		(v: boolean): OutputStream;
		(v: byte): OutputStream;
		(v: char): OutputStream;
		(v: double): OutputStream;
		(v: float): OutputStream;
		(v: int): OutputStream;
		(text: string): OutputStream;
		(text: string, charset: string): OutputStream;
		(text: string, charset: java.nio.charset.Charset): OutputStream;
		(v: long): OutputStream;
		(v: short): OutputStream;
	}
	printlnAndClose: {
		(): OutputStream;
		(v: boolean): OutputStream;
		(v: byte): OutputStream;
		(v: char): OutputStream;
		(v: double): OutputStream;
		(v: float): OutputStream;
		(v: int): OutputStream;
		(text: string): OutputStream;
		(text: string, charset: string): OutputStream;
		(text: string, charset: java.nio.charset.Charset): OutputStream;
		(v: long): OutputStream;
		(v: short): OutputStream;
	}
	restart: {
		(): OutputStream;
	}
	setEnabled: {
		(enabled: boolean): OutputStream;
	}
	setNotify: {
		(outputNotify: org.netuno.psamata.io.OutputStreamNotify): OutputStream;
	}
	start: {
		(): OutputStream;
	}
	write: {
		(b: byte[]): void;
		(bytes: byte[], off: int, leng: int): void;
		(b: int): void;
	}
	writeBoolean: {
		(v: boolean): OutputStream;
	}
	writeByte: {
		(b: int): OutputStream;
	}
	writeBytes: {
		(text: string): OutputStream;
		(text: string, charset: string): OutputStream;
		(text: string, charset: java.nio.charset.Charset): OutputStream;
	}
	writeChar: {
		(v: int): OutputStream;
	}
	writeChars: {
		(text: string): OutputStream;
	}
	writeDouble: {
		(v: double): OutputStream;
	}
	writeFile: {
		(file: java.io.File): OutputStream;
		(file: string): OutputStream;
		(file: java.nio.file.Path): OutputStream;
	}
	writeFileAndClose: {
		(file: java.io.File): OutputStream;
		(file: string): OutputStream;
		(file: java.nio.file.Path): OutputStream;
	}
	writeFloat: {
		(v: float): OutputStream;
	}
	writeInt: {
		(v: int): OutputStream;
	}
	writeLong: {
		(v: long): OutputStream;
	}
	writeShort: {
		(v: short): OutputStream;
	}
	writeToFile: {
		(bytes: byte[], path: java.io.File, append: boolean): int;
		(bytes: byte[], path: string, append: boolean): int;
		(bytes: byte[], path: java.nio.file.Path, append: boolean): int;
		(content: string, path: java.io.File, append: boolean): int;
		(content: string, path: string, append: boolean): int;
		(content: string, path: java.nio.file.Path, append: boolean): int;
	}
}
export default OutputStream;