import { MightyCallDomainNode } from './MightyCallDomainNode';

export class MightyCallNumbers extends MightyCallDomainNode {
	constructor() {
		super({
			displayName: 'MightyCall Numbers',
			name: 'mightyCallNumbers',
			description: 'MightyCall business phone number operations',
			resources: ['businessNumber'],
		});
	}
}
