import { MightyCallDomainNode } from './MightyCallDomainNode';

export class MightyCallCommunications extends MightyCallDomainNode {
	constructor() {
		super({
			displayName: 'MightyCall Communications',
			name: 'mightyCallCommunications',
			description: 'MightyCall calls, journal entries, messages, voicemails, communications, and interactions',
			resources: ['call', 'journal', 'message', 'voicemail', 'communication', 'interaction'],
		});
	}
}
