import { MightyCallDomainNode } from './MightyCallDomainNode';

export class MightyCallApiRequest extends MightyCallDomainNode {
	constructor() {
		super({
			displayName: 'MightyCall API Request',
			name: 'mightyCallApiRequest',
			description: 'Make an authenticated request to a MightyCall API endpoint',
			resources: ['apiRequest'],
		});
	}
}
