import { SETTINGS } from './settings.js'

export function UpdateVariableDefinitions(self) {
	const definitions = {
		recording_state: { name: 'Recording State' },
		camera_model: { name: 'Camera Model' },
		last_info_type: { name: 'Last Information Request' },
		last_info_xml: { name: 'Last Information Reply XML (up to 4096 characters)' },
	}
	for (const setting of SETTINGS)
		definitions['setting_' + setting.id] = { name: setting.name + ' (last read or accepted protocol value)' }
	self.setVariableDefinitions(definitions)
}
