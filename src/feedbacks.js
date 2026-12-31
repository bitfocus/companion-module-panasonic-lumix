import { combineRgb } from '@companion-module/base'
import { SETTINGS } from './settings.js'

export function UpdateFeedbacks(self) {
	const definitions = {
		recordingState: {
			type: 'boolean',
			name: 'Recording State',
			description: 'Indicate whether the camera is recording or stopped',
			defaultStyle: {
				color: combineRgb(255, 255, 255),
				bgcolor: combineRgb(255, 0, 0),
			},
			options: [
				{
					type: 'dropdown',
					label: 'State',
					id: 'state',
					default: 'recording',
					choices: [
						{ id: 'stopped', label: 'Stopped' },
						{ id: 'recording', label: 'Recording' },
					],
				},
			],
			callback: function (feedback) {
				return feedback.options.state === 'recording' ? self.data.recordingState : !self.data.recordingState
			},
		},
	}
	const style = { color: combineRgb(255, 255, 255), bgcolor: combineRgb(255, 128, 0) }
	definitions.settingValue = {
		type: 'boolean',
		name: 'Setting Value (Last Read / Accepted)',
		defaultStyle: style,
		options: [
			{
				type: 'dropdown',
				id: 'setting',
				label: 'Setting',
				default: 'iso',
				choices: SETTINGS.map((s) => ({ id: s.id, label: s.name })),
			},
			{ type: 'textinput', id: 'value', label: 'Protocol value', default: '' },
		],
		callback: (feedback) =>
			Boolean(
				feedback.options.value &&
				self.data.settings &&
				self.data.settings[feedback.options.setting] === feedback.options.value,
			),
	}
	self.setFeedbackDefinitions(definitions)
}
