import { MightyCallDomainNode } from './MightyCallDomainNode';

export class MightyCallTeam extends MightyCallDomainNode {
	constructor() {
		super({
			displayName: 'MightyCall Team',
			name: 'mightyCallTeam',
			description: 'MightyCall profile, team, user, and ping operations',
			resources: ['profile', 'team', 'user', 'ping'],
		});
	}
}
