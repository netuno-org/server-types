import {} from '../types';
import Values from '../objects/Values';

/**
 * Monitor
 * 
 * It allows to obtain the performance data.
*/
interface Monitor {
	performanceData: {
		/**
		 * Obtains performance data such as CPU, Memory and Disk utilization of the Neptune server process as well as the computer in general.
		 *
		 * @returns Performance data such as CPU, Memory and Disk.
		 */
		(): Values;
	}
	stats: {
		/**
		 * Presents statistical information on performance, such as CPU, Memory and Disk data, in the terminal and in the logs.
		 *
		 * @example
		 * ```javascript
		 * // Prints the performance data in the terminal and in the logs:
		 * _monitor.stats()
		 * ```
		 *
		 */
		(): void;
	}
}
declare const _monitor: Monitor;
export default _monitor;