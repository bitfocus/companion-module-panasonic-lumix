// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: the recording feedback has a new option, and the interval has a new purpose
	(_context, { config, feedbacks }) => {
		const updatedFeedbacks = feedbacks.filter(
			({ feedbackId, options }) => feedbackId === 'recordingState' && options.option,
		)
		for (const feedback of updatedFeedbacks) {
			const state = String(feedback.options.option.value) === '0' ? 'stopped' : 'recording'
			feedback.options = { state: { isExpression: false, value: state } }
		}
		const updatedConfig =
			config && config.enableStatePolling === undefined
				? { ...config, enableStatePolling: true, interval: 1000, controllerName: 'Bitfocus Companion' }
				: null
		return { updatedConfig, updatedActions: [], updatedFeedbacks }
	},
]
