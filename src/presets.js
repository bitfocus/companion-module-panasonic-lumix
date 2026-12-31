import { combineRgb } from '@companion-module/base'

const White = combineRgb(255, 255, 255)

export function UpdatePresets(self) {
	const presets = {}
	for (const [actionId, name, state] of [
		['recordingStart', 'Start', 'recording'],
		['recordingStop', 'Stop', 'stopped'],
	]) {
		presets[actionId] = {
			type: 'simple',
			name: `${name} Video Recording`,
			style: { text: `${name}\nRecording`, size: '14', color: White, bgcolor: combineRgb(0, 0, 0) },
			steps: [{ down: [{ actionId, options: {} }], up: [] }],
			feedbacks: [
				{
					feedbackId: 'recordingState',
					options: { state },
					style: { color: White, bgcolor: combineRgb(255, 0, 0) },
				},
			],
		}
	}
	self.setPresetDefinitions([{ id: 'recording', name: 'Recording', definitions: Object.keys(presets) }], presets)
}
