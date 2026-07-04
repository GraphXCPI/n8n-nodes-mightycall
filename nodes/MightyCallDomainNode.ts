import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeProperties,
	INodePropertyOptions,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

import { MightyCall } from './MightyCall.node';

type DomainConfig = {
	displayName: string;
	name: string;
	description: string;
	resources: string[];
};

const legacyNode = new MightyCall();

function hasResourceDisplayOption(property: INodeProperties, resources: Set<string>): boolean {
	const shownResources = property.displayOptions?.show?.resource;

	if (!Array.isArray(shownResources)) {
		return true;
	}

	return shownResources.some((resource) => resources.has(String(resource)));
}

function restrictResourceOptions(property: INodeProperties, resources: Set<string>): INodeProperties {
	if (property.name !== 'resource' || !Array.isArray(property.options)) {
		return property;
	}

	return {
		...property,
		options: (property.options as INodePropertyOptions[]).filter((option) => resources.has(String(option.value))),
	};
}

function createDomainDescription(config: DomainConfig): INodeTypeDescription {
	const resources = new Set(config.resources);
	const legacyDescription = legacyNode.description;
	const properties = legacyDescription.properties
		.filter((property) => property.name === 'resource' || hasResourceDisplayOption(property, resources))
		.map((property) => restrictResourceOptions(property, resources));

	return {
		...legacyDescription,
		displayName: config.displayName,
		name: config.name,
		description: config.description,
		defaults: {
			...legacyDescription.defaults,
			name: config.displayName,
		},
		properties,
	};
}

export class MightyCallDomainNode implements INodeType {
	description: INodeTypeDescription;

	constructor(config: DomainConfig) {
		this.description = createDomainDescription(config);
	}

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		return legacyNode.execute.call(this);
	}
}
