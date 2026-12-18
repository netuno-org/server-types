import {} from '../types';

/**
 * SSHExecResult
 * 
 * Resultado gerado pelos comandos SSH depois que são executados.
*/
interface SSHExecResult {
	error: {
		/**
		 * Returns the command execution error for the current object (if any).
		 *
		 * @returns Error of executing the command.
		 */
		(): string;
		/**
		 * Returns the error of executing the command for the current object.
		 *
		 * @param error - Error of executing the command.
		 * @returns The SSHExecResulte current object.
		 */
		(error: string): SSHExecResult;
	}
	exitErrorMessage: {
		/**
		 * Returns the command execution error message for the current object (if any).
		 *
		 * @returns Command execution error message.
		 */
		(): string;
		/**
		 * Returns the command execution error message for the current object (if any).
		 *
		 * @param errorMessage - Command execution error message.
		 * @returns The SSHExecResulte current object.
		 */
		(errorMessage: string): SSHExecResult;
	}
	exitStatus: {
		/**
		 * Returns the exit code of the command that was executed.
		 *
		 * @returns The exit code of the command that was executed.
		 */
		(): int;
		/**
		 * Returns the exit code of the command that was executed.
		 *
		 * @param exitStatus - The exit code of the command that was executed.
		 * @returns The SSHExecResulte current object.
		 */
		(exitStatus: int): SSHExecResult;
	}
	id: {
		/**
		 * Returns the id of the current object.
		 *
		 * @returns The id of the current object.
		 */
		(): int;
		/**
		 * Defines the id of the current object.
		 *
		 * @param id - The id of the current object.
		 * @returns The SSHExecResulte current object.
		 */
		(id: int): SSHExecResult;
	}
	output: {
		/**
		 * Returns the result of executing the command for the current object.
		 *
		 * @returns Result of executing the command.
		 */
		(): string;
		/**
		 * Returns the result of executing the command for the current object.
		 *
		 * @param output - Result of executing the command.
		 * @returns The SSHExecResulte current object.
		 */
		(output: string): SSHExecResult;
	}
}
export default SSHExecResult;