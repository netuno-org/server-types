import {} from '../types';
import SSHExecResult from './SSHExecResult';

/**
 * SSHSession
 * 
 * Sessão SSH para executar comandos.
*/
interface SSHSession {
	close: {
		/**
		 * Closes the current session.
		 *
		 */
		(): void;
	}
	closed: {
		/**
		 * Checks if the session is still open.
		 *
		 * @returns True if it is open.
		 */
		(): boolean;
	}
	exec: {
		/**
		 * Execute commands remotely via SSH on the server.
		 *
		 * @param command - Server path where the folder should be created.
		 * @returns Command execution result.
		 */
		(command: string): SSHExecResult;
		/**
		 * Execute commands remotely via SSH on the server.
		 *
		 * @param command - Server path where the folder should be created.
		 * @param timeout - Command execution timeout.
		 * @returns Command execution result.
		 */
		(command: string, timeout: int): SSHExecResult;
	}
	isClosed: {
		/**
		 * Checks if the session is still open.
		 *
		 * @returns True if it is open.
		 */
		(): boolean;
	}
}
export default SSHSession;