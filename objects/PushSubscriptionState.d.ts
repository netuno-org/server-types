import {} from '../types';

/**
 * PushSubscriptionState
 * 
 * Object containing the subscription details obtained in response to notification submissions.
*/
interface PushSubscriptionState {
	active: {
		(): boolean;
	}
	expired: {
		(): boolean;
	}
	isActive: {
		(): boolean;
	}
	isExpired: {
		(): boolean;
	}
}
export default PushSubscriptionState;