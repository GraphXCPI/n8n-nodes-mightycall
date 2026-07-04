import { MightyCallDomainNode } from './MightyCallDomainNode';

export class MightyCallContacts extends MightyCallDomainNode {
	constructor() {
		super({
			displayName: 'MightyCall Contacts',
			name: 'mightyCallContacts',
			description: 'MightyCall standard and Contact Center contact operations',
			resources: ['contact', 'contactCenterContact'],
		});
	}
}
