import {
	IExecuteFunctions,
	IHttpRequestMethods,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IDataObject,
	NodeOperationError,
	NodeConnectionTypes,
} from 'n8n-workflow';

export class MightyCall implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'MightyCall',
		name: 'mightyCall',
		icon: { light: 'file:mightycall.svg', dark: 'file:mightycall.dark.svg' },
		group: ['transform'],
		version: [1, 2, 2.1, 3, 10],
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with MightyCall API. Note: Communication and Interaction resources require Contact Center accounts.',
		defaults: {
			name: 'MightyCall',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'mightyCallApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Call',
						value: 'call',
						description: 'Active calls and call operations',
					},
					{
						name: 'Contact',
						value: 'contact',
						description: 'Standard contact management',
					},
					{
						name: 'Contact Center Contact',
						value: 'contactCenterContact',
						description: 'Contact Center contact management',
					},
					{
						name: 'Journal',
						value: 'journal',
						description: 'Call history and records',
					},
					{
						name: 'Voicemail',
						value: 'voicemail',
						description: 'Voicemail management',
					},
					{
						name: 'Business Number',
						value: 'businessNumber',
						description: 'Business phone numbers',
					},
					{
						name: 'User',
						value: 'user',
						description: 'User management',
					},
					{
						name: 'Message',
						value: 'message',
						description: 'SMS/MMS messaging',
					},
					{
						name: 'Team',
						value: 'team',
						description: 'Team members and groups',
					},
					{
						name: 'Profile',
						value: 'profile',
						description: 'User profile information',
					},
					{
						name: 'Ping',
						value: 'ping',
						description: 'API health check',
					},
					{
						name: 'API Request',
						value: 'apiRequest',
						description: 'Make an authenticated request to a MightyCall API endpoint',
					},
					{
						name: 'Communication (Contact Center Only)',
						value: 'communication',
						description: 'Requires Contact Center account - Communication thread management',
					},
					{
						name: 'Interaction (Contact Center Only)',
						value: 'interaction',
						description: 'Requires Contact Center account - View interactions',
					},
				],
				default: 'journal',
			},
			// API Request Operation
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['apiRequest'],
					},
				},
				options: [
					{
						name: 'Make Request',
						value: 'make',
						description: 'Make an authenticated request under /v4/api',
						action: 'Make an API request',
					},
				],
				default: 'make',
			},
			// Call Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['call'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get call history with filters',
						action: 'Get call history',
					},
					{
						name: 'Get Active Calls',
						value: 'getActive',
						description: 'Get currently active calls',
						action: 'Get active calls',
					},
					{
						name: 'Get by ID',
						value: 'getById',
						description: 'Get a specific call by ID',
						action: 'Get call by ID',
					},
					{
						name: 'Make Call',
						value: 'make',
						description: 'Initiate a new call',
						action: 'Make a call',
					},
					{
						name: 'Hang Up',
						value: 'hangUp',
						description: 'Hang up a call',
						action: 'Hang up a call',
					},
				],
				default: 'getActive',
			},
			// Journal Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['journal'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get call history records',
						action: 'Get call history',
					},
					{
						name: 'Get Count',
						value: 'getCount',
						description: 'Get total count of requests',
						action: 'Get requests count',
					},
					{
						name: 'Get by ID',
						value: 'getById',
						description: 'Get specific request by ID',
						action: 'Get request by ID',
					},
					{
						name: 'Delete Messages',
						value: 'deleteMessages',
						description: 'Delete existing messages',
						action: 'Delete messages',
					},
					{
						name: 'Add/Update Comment',
						value: 'addComment',
						description: 'Add or update request comment',
						action: 'Add comment',
					},
					{
						name: 'Delete Comment',
						value: 'deleteComment',
						description: 'Delete existing comment for the request',
						action: 'Delete comment',
					},
					{
						name: 'Delete Voicemail',
						value: 'deleteVoicemail',
						description: 'Delete existing voicemail for the requests',
						action: 'Delete voicemail',
					},
					{
						name: 'Set Workflow State',
						value: 'setWorkflowState',
						description: 'Set workflow state of requests',
						action: 'Set workflow state',
					},
					{
						name: 'Set Flags',
						value: 'setFlags',
						description: 'Set flags of requests',
						action: 'Set flags',
					},
					{
						name: 'Remove Flags',
						value: 'removeFlags',
						description: 'Remove flags of requests',
						action: 'Remove flags',
					},
					{
						name: 'Get Block List Count',
						value: 'getBlockListCount',
						description: 'Count of available numbers in block list',
						action: 'Get block list count',
					},
					{
						name: 'Get VIP List Count',
						value: 'getVipListCount',
						description: 'Count of available numbers in VIP list',
						action: 'Get VIP list count',
					},
					{
						name: 'Add to Block List',
						value: 'addToBlockList',
						description: 'Add number to block list',
						action: 'Add to block list',
					},
					{
						name: 'Remove From Block List',
						value: 'removeFromBlockList',
						description: 'Remove number from block list',
						action: 'Remove from block list',
					},
					{
						name: 'Restore Message',
						value: 'restoreMessage',
						description: 'Restore deleted message',
						action: 'Restore message',
					},
					{
						name: 'Get Message Attachments',
						value: 'getMessageAttachments',
						action: 'Get attachments',
					},
				],
				default: 'getAll',
			},
			// Contact Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['contact'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get many contacts',
						action: 'Get many contacts',
					},
					{
						name: 'Get by ID',
						value: 'getById',
						description: 'Get a specific contact by ID',
						action: 'Get contact by ID',
					},
					{
						name: 'Create',
						value: 'create',
						description: 'Create a new contact',
						action: 'Create a contact',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Update an existing contact',
						action: 'Update a contact',
					},
					{
						name: 'Patch',
						value: 'patch',
						description: 'Partially update a contact with a JSON body',
						action: 'Patch a contact',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a contact by ID',
						action: 'Delete a contact',
					},
					{
						name: 'Delete Bulk',
						value: 'deleteBulk',
						description: 'Delete multiple contacts by IDs or tag',
						action: 'Delete contacts in bulk',
					},
					{
						name: 'Get Tags',
						value: 'getTags',
						description: 'Get list of unique contact tags',
						action: 'Get contact tags',
					},
					{
						name: 'Get Limits',
						value: 'getLimits',
						description: 'Get contact storage limits',
						action: 'Get contact limits',
					},
					{
						name: 'Add Channel',
						value: 'addChannel',
						description: 'Add a phone/email channel to a contact',
						action: 'Add channel to contact',
					},
					{
						name: 'Update Channel',
						value: 'updateChannel',
						description: 'Update a contact channel',
						action: 'Update contact channel',
					},
					{
						name: 'Patch Channel',
						value: 'patchChannel',
						description: 'Partially update a contact channel with a JSON body',
						action: 'Patch contact channel',
					},
					{
						name: 'Delete Channel',
						value: 'deleteChannel',
						description: 'Delete a contact channel',
						action: 'Delete contact channel',
					},
					{
						name: 'Add Tags',
						value: 'addTags',
						description: 'Add tags to a contact',
						action: 'Add tags to contact',
					},
				],
				default: 'getAll',
			},
			// Voicemail Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['voicemail'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get many voicemails',
						action: 'Get many voicemails',
					},
					{
						name: 'Get Single',
						value: 'get',
						description: 'Get a specific voicemail',
						action: 'Get a voicemail',
					},
				],
				default: 'getAll',
			},
			// Business Number Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['businessNumber'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get many business phone numbers',
						action: 'Get many business numbers',
					},
					{
						name: 'Get Single',
						value: 'get',
						description: 'Get a specific phone number',
						action: 'Get a phone number',
					},
					{
						name: 'Get Many With Options',
						value: 'getWithOptions',
						description: 'List phone numbers with Contact Center query options',
						action: 'Get phone numbers with options',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete one or more phone numbers',
						action: 'Delete phone numbers',
					},
				],
				default: 'getAll',
			},
			// User Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['user'],
					},
				},
				options: [
					{
						name: 'Get Status',
						value: 'getStatus',
						description: 'Get user status',
						action: 'Get user status',
					},
					{
						name: 'Set Status',
						value: 'setStatus',
						description: 'Set user status',
						action: 'Set user status',
					},
					{
						name: 'Get Info',
						value: 'getInfo',
						description: 'Get user information',
						action: 'Get user info',
					},
				],
				default: 'getStatus',
			},
			// Message Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['message'],
					},
				},
				options: [
					{
						name: 'Send',
						value: 'send',
						description: 'Send SMS/MMS message',
						action: 'Send a message',
					},
					{
						name: 'Send Contact Center',
						value: 'sendContactCenter',
						description: 'Send SMS/MMS message through the documented Contact Center messages route',
						action: 'Send a contact center message',
					},
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get SMS/MMS message requests through the Journal API using type=Message. This preserves legacy message/getAll workflows because MightyCall exposes message history as journal requests, not a dedicated GET /messages route.',
						action: 'Get messages',
					},
				],
				default: 'send',
			},
			// Contact Center Contact Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Search Contact Center contacts',
						action: 'Get contact center contacts',
					},
					{
						name: 'Get by ID',
						value: 'getById',
						description: 'Get a Contact Center contact by ID',
						action: 'Get contact center contact by id',
					},
					{
						name: 'Create Brief',
						value: 'createBrief',
						description: 'Create a brief Contact Center contact',
						action: 'Create brief contact center contact',
					},
					{
						name: 'Create Full',
						value: 'createFull',
						description: 'Create a full Contact Center contact. Contact Center API only.',
						action: 'Create full contact center contact',
					},
					{
						name: 'Update',
						value: 'update',
						description: 'Replace a Contact Center contact. Contact Center API only.',
						action: 'Update contact center contact',
					},
					{
						name: 'Patch',
						value: 'patch',
						description: 'Partially update a Contact Center contact',
						action: 'Patch contact center contact',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a Contact Center contact',
						action: 'Delete contact center contact',
					},
					{
						name: 'Import',
						value: 'import',
						description: 'Import Contact Center contacts',
						action: 'Import contact center contacts',
					},
					{
						name: 'Export CSV',
						value: 'exportCsv',
						description: 'Export Contact Center contacts to CSV. Contact Center API only.',
						action: 'Export contact center contacts',
					},
					{
						name: 'Search Auto Contacts',
						value: 'searchAuto',
						description: 'Search automatically created Contact Center contacts. Contact Center API only.',
						action: 'Search auto contacts',
					},
					{
						name: 'Delete by Tag',
						value: 'deleteByTag',
						description: 'Delete Contact Center contacts by tag',
						action: 'Delete contact center contacts by tag',
					},
					{
						name: 'Remove CRM Info',
						value: 'removeCrmInfo',
						description: 'Make CRM integration contacts editable by removing CRM info. Contact Center API only.',
						action: 'Remove contact center crm info',
					},
					{
						name: 'Delete Internal Contact',
						value: 'deleteInternal',
						description: 'Delete an internal Contact Center contact. Standard API /contactCenter route only.',
						action: 'Delete internal contact center contact',
					},
					{
						name: 'Mark Messages Read',
						value: 'markMessagesRead',
						description: 'Mark SMS/MMS messages read for a Contact Center contact. Standard API /contactCenter route only.',
						action: 'Mark contact center messages read',
					},
					{
						name: 'Add Channel',
						value: 'addChannel',
						description: 'Add a channel to a Contact Center contact',
						action: 'Add contact center contact channel',
					},
					{
						name: 'Update Channel',
						value: 'updateChannel',
						description: 'Replace a Contact Center contact channel',
						action: 'Update contact center contact channel',
					},
					{
						name: 'Patch Channel',
						value: 'patchChannel',
						description: 'Partially update a Contact Center contact channel',
						action: 'Patch contact center contact channel',
					},
					{
						name: 'Delete Channel',
						value: 'deleteChannel',
						description: 'Delete a Contact Center contact channel',
						action: 'Delete contact center contact channel',
					},
				],
				default: 'getAll',
			},
			// Team Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['team'],
					},
				},
				options: [
					{
						name: 'Get Team',
						value: 'get',
						description: 'Get team members and groups',
						action: 'Get team',
					},
				],
				default: 'get',
			},
			// Profile Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['profile'],
					},
				},
				options: [
					{
						name: 'Get Profile',
						value: 'get',
						description: 'Get current user profile',
						action: 'Get profile',
					},
					{
						name: 'Get by Extension',
						value: 'getByExtension',
						description: 'Get profile by extension number',
						action: 'Get profile by extension',
					},
					{
						name: 'Get Status',
						value: 'getStatus',
						description: 'Get current user availability status',
						action: 'Get profile status',
					},
					{
						name: 'Set Status',
						value: 'setStatus',
						description: 'Set current user availability status',
						action: 'Set profile status',
					},
				],
				default: 'get',
			},
			// Ping Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['ping'],
					},
				},
				options: [
					{
						name: 'Ping',
						value: 'ping',
						description: 'Check API status',
						action: 'Ping API',
					},
				],
				default: 'ping',
			},
			// Communication Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['communication'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get communications',
						action: 'Get communications',
					},
					{
						name: 'Add Comment',
						value: 'addComment',
						description: 'Add comment to communication',
						action: 'Add comment',
					},
					{
						name: 'Delete Comment',
						value: 'deleteComment',
						description: 'Delete comment from communication',
						action: 'Delete comment',
					},
					{
						name: 'Delete Voicemails',
						value: 'deleteVoicemails',
						description: 'Delete voicemails (bulk)',
						action: 'Delete voicemails',
					},
				],
				default: 'getAll',
			},
			// Interaction Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['interaction'],
					},
				},
				options: [
					{
						name: 'Get Many',
						value: 'getAll',
						description: 'Get interactions by tab',
						action: 'Get interactions',
					},
				],
				default: 'getAll',
			},
			// Make Call Parameters
			{
				displayName: 'From',
				name: 'from',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['make'],
					},
				},
				default: '',
				description: 'The phone number or extension to call from',
			},
			{
				displayName: 'To',
				name: 'to',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['make'],
					},
				},
				default: '',
				description: 'The phone number to call',
			},
			// Call Get Many Parameters
			{
				displayName: 'Page Size',
				name: 'callPageSize',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 2147483647,
				},
				default: 50,
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['getAll'],
					},
				},
				description: 'Number of calls to return (default 10)',
			},
			{
				displayName: 'Skip',
				name: 'callSkip',
				type: 'number',
				typeOptions: {
					minValue: 0,
				},
				default: 0,
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['getAll'],
					},
				},
				description: 'Number of calls to skip for pagination',
			},
			{
				displayName: 'Start UTC',
				name: 'callStartUtc',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['getAll'],
					},
				},
				description: 'Start of date/time interval (yyyy-MM-ddThh:mm:ss). Defaults to now minus 1 day.',
			},
			{
				displayName: 'End UTC',
				name: 'callEndUtc',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['getAll'],
					},
				},
				description: 'End of date/time interval (yyyy-MM-ddThh:mm:ss). Defaults to current date.',
			},
			{
				displayName: 'Call Filter',
				name: 'callFilter',
				type: 'multiOptions',
				options: [
					{ name: 'Incoming', value: 'Incoming' },
					{ name: 'Outgoing', value: 'Outgoing' },
					{ name: 'In/Outgoing', value: 'InOutgoing' },
					{ name: 'Connected', value: 'Connected' },
					{ name: 'Missed', value: 'Missed' },
					{ name: 'Canceled', value: 'Canceled' },
					{ name: 'Dropped', value: 'Dropped' },
					{ name: 'Voicemail', value: 'Voicemail' },
					{ name: 'Internal Only', value: 'InternalOnly' },
					{ name: 'Callback Widget', value: 'CallbackWidget' },
				],
				default: [],
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['getAll'],
					},
				},
				description: 'Filter by call type (multiple values supported)',
			},
			{
				displayName: 'Search Text',
				name: 'callCustomFilter',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['getAll'],
					},
				},
				description: 'Search string to filter calls',
			},
			{
				displayName: 'Extension',
				name: 'callExtension',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['getAll'],
					},
				},
				description: 'Filter by extension number',
			},
			// Call Get By ID Parameters
			{
				displayName: 'Call ID',
				name: 'callId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['call'],
						operation: ['hangUp', 'getById'],
					},
				},
				default: '',
				description: 'The ID of the call',
			},
			// API Request Parameters
			{
				displayName: 'Method',
				name: 'apiRequestMethod',
				type: 'options',
				displayOptions: {
					show: {
						resource: ['apiRequest'],
						operation: ['make'],
					},
				},
				options: [
					{ name: 'GET', value: 'GET' },
					{ name: 'POST', value: 'POST' },
					{ name: 'PUT', value: 'PUT' },
					{ name: 'PATCH', value: 'PATCH' },
					{ name: 'DELETE', value: 'DELETE' },
				],
				default: 'GET',
				description: 'HTTP method to use',
			},
			{
				displayName: 'Path',
				name: 'apiRequestPath',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['apiRequest'],
						operation: ['make'],
					},
				},
				default: '/ping',
				description: 'Path under /v4/api; include a leading slash',
			},
			{
				displayName: 'Query Parameters (JSON)',
				name: 'apiRequestQuery',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['apiRequest'],
						operation: ['make'],
					},
				},
				default: '{}',
				description: 'Optional query parameters as a JSON object',
			},
			{
				displayName: 'Body (JSON)',
				name: 'apiRequestBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['apiRequest'],
						operation: ['make'],
					},
				},
				default: '{}',
				description: 'Optional request body as a JSON object',
			},
			// Contact Parameters
			{
				displayName: 'Contact ID',
				name: 'contactId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['getById', 'update', 'patch', 'delete', 'addChannel', 'updateChannel', 'patchChannel', 'deleteChannel', 'addTags'],
					},
				},
				default: '',
				description: 'The ID of the contact',
			},
			{
				displayName: 'First Name',
				name: 'firstName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'First name of the contact',
			},
			{
				displayName: 'Last Name',
				name: 'lastName',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['create', 'update'],
					},
				},
				default: '',
				description: 'Last name of the contact',
			},
			{
				displayName: 'Phone Number',
				name: 'phoneNumber',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['create'],
					},
				},
				default: '',
				description: 'Phone number of the contact',
			},
			{
				displayName: 'Email',
				name: 'email',
				type: 'string',
				placeholder: 'name@email.com',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['create', 'update'],
					},
				},
				default: '',
				description: 'Email address of the contact',
			},
			{
				displayName: 'Contact Data (JSON)',
				name: 'contactData',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['create', 'update'],
					},
				},
				default: '{}',
				placeholder: '{"firstName":"Jane","lastName":"Smith","phone":"+15551234567","comment":"Imported from CRM"}',
				description: 'Legacy-compatible full contact body. If provided, this JSON is merged with the typed fields and sent to MightyCall.',
			},
			// Contact Delete Bulk Parameters
			{
				displayName: 'Contact IDs',
				name: 'contactIds',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['deleteBulk'],
					},
				},
				default: '',
				placeholder: 'id1,id2,id3',
				description: 'Comma-separated list of contact IDs to delete (leave empty to delete by tag)',
			},
			{
				displayName: 'Tag',
				name: 'deleteByTag',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['deleteBulk'],
					},
				},
				default: '',
				description: 'Delete all contacts with this tag (used if Contact IDs is empty)',
			},
			// Contact Channel Parameters
			{
				displayName: 'Channel ID',
				name: 'channelId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['updateChannel', 'patchChannel', 'deleteChannel'],
					},
				},
				default: '',
				description: 'The ID of the channel (GUID format)',
			},
			{
				displayName: 'Channel Phone',
				name: 'channelPhone',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['addChannel', 'updateChannel'],
					},
				},
				default: '',
				description: 'Phone number for this channel (E.164 format, e.g. +19995551122)',
			},
			{
				displayName: 'Channel Email',
				name: 'channelEmail',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['addChannel', 'updateChannel'],
					},
				},
				default: '',
				description: 'Email address for this channel',
			},
			{
				displayName: 'Channel Labels',
				name: 'channelLabels',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['addChannel', 'updateChannel'],
					},
				},
				default: '',
				placeholder: 'Work,Primary',
				description: 'Comma-separated labels for this channel (e.g. Work, Mobile)',
			},
			// Contact Add Tags Parameters
			{
				displayName: 'Tags',
				name: 'contactTags',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['addTags'],
					},
				},
				default: '',
				placeholder: 'tag1,tag2',
				description: 'Comma-separated list of tags to add to the contact',
			},
			{
				displayName: 'Patch Body (JSON)',
				name: 'contactPatchBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['patch'],
					},
				},
				default: '{}',
				description: 'JSON body for PATCH /contacts/{contactId}',
			},
			{
				displayName: 'Channel Patch Body (JSON)',
				name: 'channelPatchBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['patchChannel'],
					},
				},
				default: '{}',
				description: 'JSON body for PATCH /contacts/{contactId}/channels/{channelId}',
			},
			// Contact Center Contact Parameters
			{
				displayName: 'Contact ID',
				name: 'contactCenterContactId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['getById', 'update', 'patch', 'delete', 'markMessagesRead', 'addChannel', 'updateChannel', 'patchChannel', 'deleteChannel'],
					},
				},
				default: '',
				description: 'The Contact Center contact ID',
			},
			{
				displayName: 'Query Parameters (JSON)',
				name: 'contactCenterContactQuery',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['getAll', 'searchAuto', 'exportCsv'],
					},
				},
				default: '{}',
				placeholder: '{"page":1,"pageSize":100,"name":["Jane"],"phone":["+15551234567"],"includeAuto":true}',
				description: 'Query parameters from the MightyCall Contact Center contacts Swagger. Array filters such as name, phone, email, label, tag, and comment are accepted.',
			},
			{
				displayName: 'Body (JSON)',
				name: 'contactCenterContactBody',
				type: 'json',
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['createBrief', 'createFull', 'update', 'patch', 'addChannel', 'updateChannel', 'patchChannel', 'import'],
					},
				},
				default: '{}',
				placeholder: '{"firstName":"Jane","lastName":"Smith","initialPhoneNumber":"+15551234567"}',
				description: 'Request body from the MightyCall Swagger for this operation',
			},
			{
				displayName: 'Channel ID',
				name: 'contactCenterChannelId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['updateChannel', 'patchChannel', 'deleteChannel'],
					},
				},
				default: '',
				description: 'The Contact Center contact channel ID',
			},
			{
				displayName: 'Tag',
				name: 'contactCenterTag',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['deleteByTag'],
					},
				},
				default: '',
				description: 'Tag used by DELETE /contactcenter/contacts/bytag',
			},
			{
				displayName: 'Timezone Offset',
				name: 'contactCenterTzOffset',
				type: 'number',
				required: true,
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['import'],
					},
				},
				default: 0,
				description: 'Required tzoffset query parameter for contact import',
			},
			{
				displayName: 'Force Import',
				name: 'contactCenterImportForce',
				type: 'boolean',
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['import'],
					},
				},
				default: false,
				description: 'Whether to force contact import',
			},
			{
				displayName: 'Integration Type',
				name: 'contactCenterIntegrationType',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['removeCrmInfo'],
					},
				},
				default: '',
				placeholder: 'HubSpot',
				description: 'CRM integration type used by DELETE /contactcenter/contacts/crminfo/{integrationType}',
			},
			{
				displayName: 'User GUID',
				name: 'contactCenterUserGuid',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['contactCenterContact'],
						operation: ['deleteInternal'],
					},
				},
				default: '',
				description: 'User GUID used by DELETE /contactCenter/contacts/internal/{userGuid}',
			},
			// Contact Get Many Extended Parameters
			{
				displayName: 'Additional Filters',
				name: 'contactFilters',
				type: 'collection',
				placeholder: 'Add Filter',
				default: {},
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['getAll'],
					},
				},
				options: [
					{
						displayName: 'Name',
						name: 'name',
						type: 'string',
						default: '',
						description: 'Filter by contact name (partial match)',
					},
					{
						displayName: 'Phone',
						name: 'phone',
						type: 'string',
						default: '',
						description: 'Filter by phone number',
					},
					{
						displayName: 'Email',
						name: 'emailFilter',
						type: 'string',
						default: '',
						description: 'Filter by email address',
					},
					{
						displayName: 'Tag',
						name: 'tag',
						type: 'string',
						default: '',
						description: 'Filter by tag',
					},
					{
						displayName: 'Comment',
						name: 'comment',
						type: 'string',
						default: '',
						description: 'Filter by comment text',
					},
					{
						displayName: 'Updated Since',
						name: 'updatedSince',
						type: 'dateTime',
						default: '',
						description: 'Return contacts updated since this date (ISO 8601)',
					},
					{
						displayName: 'Include Auto',
						name: 'includeAuto',
						type: 'boolean',
						default: false,
						description: 'Whether to include automatically created contacts',
					},
				],
			},
			// Profile Status Parameters
			{
				displayName: 'Status',
				name: 'profileStatus',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['profile'],
						operation: ['setStatus'],
					},
				},
				default: 'available',
				placeholder: 'available',
				description: 'Status value to set (e.g. available, away, busy, dnd)',
			},
			// Voicemail Parameters
			{
				displayName: 'Voicemail ID',
				name: 'voicemailId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['get'],
					},
				},
				default: '',
				description: 'The ID of the voicemail',
			},
			// User Parameters
			{
				displayName: 'Status',
				name: 'status',
				type: 'options',
				required: true,
				displayOptions: {
					show: {
						resource: ['user'],
						operation: ['setStatus'],
					},
				},
				options: [
					{
						name: 'Available',
						value: 'available',
					},
					{
						name: 'Away',
						value: 'away',
					},
					{
						name: 'Busy',
						value: 'busy',
					},
					{
						name: 'Do Not Disturb',
						value: 'dnd',
					},
				],
				default: 'available',
				description: 'User status to set',
			},
			// Journal Query Parameters - Get All Pages
			{
				displayName: 'Get All Pages',
				name: 'getAllPages',
				type: 'boolean',
				default: false,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getAll'],
					},
				},
				description: 'Whether to automatically fetch all pages until complete',
			},
			// Journal Query Parameters - Pagination
			{
				displayName: 'Page Size',
				name: 'pageSize',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 1000,
				},
				default: 100,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getAll'],
					},
				},
				description: 'Maximum number of records per page (max: 1000)',
			},
			{
				displayName: 'Page',
				name: 'page',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 1,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getAll'],
						getAllPages: [false],
					},
				},
				description: 'The page number to retrieve (only used when Get All Pages is false)',
			},
			// Contact Resolution
			{
				displayName: 'Resolve Contacts',
				name: 'resolveContacts',
				type: 'boolean',
				default: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getAll'],
					},
				},
				description: 'Whether to resolve contact information in the results',
			},
			{
				displayName: 'Show Users',
				name: 'showUsers',
				type: 'boolean',
				default: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getAll'],
					},
				},
				description: 'Whether to show user information in the results',
			},
			{
				displayName: 'Legacy Date Filters',
				name: 'filters',
				type: 'collection',
				placeholder: 'Add Legacy Filter',
				default: {},
				displayOptions: {
					show: {
						resource: ['journal', 'message'],
						operation: ['getAll'],
					},
				},
				options: [
					{
						displayName: 'Date From',
						name: 'date_from',
						type: 'dateTime',
						default: '',
						description: 'Legacy saved-workflow start date. Mapped to the API from query parameter.',
					},
					{
						displayName: 'Date To',
						name: 'date_to',
						type: 'dateTime',
						default: '',
						description: 'Legacy saved-workflow end date. Mapped to the API to query parameter.',
					},
				],
			},
			// Optional Filters Collection
			{
				displayName: 'Additional Filters',
				name: 'additionalFilters',
				type: 'collection',
				placeholder: 'Add Filter',
				default: {},
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getAll', 'getCount'],
					},
				},
				options: [
					// Call Classification
					{
						displayName: 'Origin',
						name: 'origin',
						type: 'options',
						options: [
							{
								name: 'All',
								value: 'All',
							},
							{
								name: 'Inbound',
								value: 'Inbound',
							},
							{
								name: 'Outbound',
								value: 'Outbound',
							},
							{
								name: 'Callback',
								value: 'Callback',
							},
							{
								name: 'Internal',
								value: 'Internal',
							},
							{
								name: 'Unspecified',
								value: 'Unspecified',
							},
						],
						default: 'All',
						description: 'Specifies from where request coming from',
					},
					{
						displayName: 'State',
						name: 'state',
						type: 'options',
						options: [
							{
								name: 'All',
								value: 'All',
							},
							{
								name: 'Missed',
								value: 'Missed',
							},
							{
								name: 'Connected',
								value: 'Connected',
							},
							{
								name: 'VoiceMail',
								value: 'VoiceMail',
							},
							{
								name: 'Dropped',
								value: 'Dropped',
							},
							{
								name: 'NoAnswer',
								value: 'NoAnswer',
							},
							{
								name: 'Scheduled',
								value: 'Scheduled',
							},
							{
								name: 'Message',
								value: 'Message',
							},
						],
						default: 'All',
						description: 'Specifies the result state of the request',
					},
					{
						displayName: 'Type',
						name: 'type',
						type: 'options',
						options: [
							{
								name: 'All',
								value: 'All',
							},
							{
								name: 'Call',
								value: 'Call',
							},
							{
								name: 'Message',
								value: 'Message',
							},
							{
								name: 'MessageThread',
								value: 'MessageThread',
							},
							{
								name: 'Task',
								value: 'Task',
							},
							{
								name: 'CallbackRequest',
								value: 'CallbackRequest',
							},
							{
								name: 'Service',
								value: 'Service',
							},
							{
								name: 'Default',
								value: 'Default',
							},
							{
								name: 'Unspecified',
								value: 'Unspecified',
							},
						],
						default: 'All',
						description: 'Specifies type of request',
					},
					// Date Filtering
					{
						displayName: 'From Date',
						name: 'from',
						type: 'dateTime',
						default: '',
						description: 'The start date and time in UTC of the period to get records from (ISO 8601 format)',
					},
					{
						displayName: 'To Date',
						name: 'to',
						type: 'dateTime',
						default: '',
						description: 'The end date and time in UTC of the period to get records from (ISO 8601 format)',
					},
					// Contact Filtering
					{
						displayName: 'Phone',
						name: 'phone',
						type: 'string',
						default: '',
						description: 'One or several client phone numbers, comma-separated if multiple',
					},
					{
						displayName: 'Email',
						name: 'email',
						type: 'string',
						placeholder: 'name@email.com',
						default: '',
						description: 'Filter by email address',
					},
					{
						displayName: 'Business Number',
						name: 'businessNumber',
						type: 'string',
						default: '',
						description: 'One or more business phone numbers without a plus sign, comma-separated if multiple',
					},
					// Advanced Filtering
					{
						displayName: 'Is Read',
						name: 'isRead',
						type: 'boolean',
						default: false,
						description: 'Filter read voicemails and unread voicemails (only works with inbound=voiceMail)',
					},
					{
						displayName: 'Group ID',
						name: 'groupId',
						type: 'string',
						default: '',
						description: 'Comma-separated sequence of Guid',
					},
					{
						displayName: 'User ID',
						name: 'userId',
						type: 'string',
						default: '',
						description: 'Comma-separated sequence of Guid',
					},
					{
						displayName: 'VM Box ID',
						name: 'vmBoxId',
						type: 'string',
						default: '',
						description: 'Comma-separated sequence of Guid',
					},
					{
						displayName: 'Workflow State',
						name: 'wfState',
						type: 'options',
						options: [
							{
								name: 'All',
								value: 'All',
							},
							{
								name: 'Open',
								value: 'Open',
							},
							{
								name: 'Finished',
								value: 'Finished',
							},
							{
								name: 'Resolved',
								value: 'Resolved',
							},
						],
						default: 'All',
						description: 'Specifies the workflow state of requests',
					},
					{
						displayName: 'Search Property',
						name: 'searchProperty',
						type: 'options',
						options: [
							{
								name: 'Do Not Send',
								value: '',
							},
							{
								name: 'Client',
								value: 'Client',
							},
							{
								name: 'BusinessNumber',
								value: 'BusinessNumber',
							},
							{
								name: 'Comment',
								value: 'Comment',
							},
							{
								name: 'VTT',
								value: 'VTT',
							},
						],
						default: '',
						description: 'Property to search within (select "Do Not Send" to skip search)',
					},
					{
						displayName: 'Search Text',
						name: 'searchText',
						type: 'string',
						default: '',
						displayOptions: {
							show: {
								searchProperty: ['Client', 'BusinessNumber', 'Comment', 'VTT'],
							},
						},
						description: 'Text to search for in the selected property',
					},
				],
			},
			// Journal Get Count Parameters
			{
				displayName: 'From Date (Required)',
				name: 'fromDateRequired',
				type: 'dateTime',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getCount'],
					},
				},
				default: '',
				description: 'The start date and time in UTC - REQUIRED for Get Count operation',
			},
			{
				displayName: 'Request ID',
				name: 'requestId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['getById', 'addComment', 'deleteComment', 'deleteVoicemail', 'setWorkflowState', 'setFlags', 'removeFlags', 'restoreMessage', 'getMessageAttachments'],
					},
				},
				default: '',
				description: 'The ID of the request',
			},
			// Journal Comment Parameters
			{
				displayName: 'Comment',
				name: 'comment',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['addComment'],
					},
				},
				default: '',
				description: 'Comment text to add or update',
			},
			// Journal Workflow State Parameters
			{
				displayName: 'Workflow State',
				name: 'workflowState',
				type: 'options',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['setWorkflowState'],
					},
				},
				options: [
					{
						name: 'Open',
						value: 'open',
					},
					{
						name: 'Finished',
						value: 'finished',
					},
					{
						name: 'Resolved',
						value: 'resolved',
					},
				],
				default: 'open',
				description: 'Workflow state to set',
			},
			// Journal Flags Parameters
			{
				displayName: 'Flags',
				name: 'flags',
				type: 'multiOptions',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['setFlags', 'removeFlags'],
					},
				},
				options: [
					{
						name: 'Favorite',
						value: 'favorite',
					},
					{
						name: 'Important',
						value: 'important',
					},
					{
						name: 'Follow Up',
						value: 'followup',
					},
				],
				default: ['favorite'],
				description: 'Flags to set or remove',
			},
			// Journal Block List Parameters
			{
				displayName: 'Phone Number',
				name: 'phoneNumber',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['addToBlockList', 'removeFromBlockList'],
					},
				},
				default: '',
				description: 'Phone number to add to or remove from block list (E.164 format)',
			},
			// Journal Message Parameters
			{
				displayName: 'Message IDs',
				name: 'messageIds',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['deleteMessages'],
					},
				},
				default: '',
				placeholder: 'id1,id2,id3',
				description: 'Comma-separated list of message IDs to delete',
			},
			{
				displayName: 'Request IDs',
				name: 'requestIds',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['journal'],
						operation: ['deleteVoicemail'],
					},
				},
				default: '',
				placeholder: 'id1,id2,id3',
				description: 'Comma-separated list of request IDs to delete voicemails for',
			},
			// Contact Query Parameters
			{
				displayName: 'Query Parameters',
				name: 'queryParameters',
				type: 'collection',
				placeholder: 'Add Parameter',
				default: {},
				displayOptions: {
					show: {
						resource: ['contact'],
						operation: ['getAll'],
					},
				},
				options: [
					{
						displayName: 'Limit',
						name: 'limit',
						type: 'number',
						typeOptions: {
							minValue: 1,
							maxValue: 100,
						},
						default: 50,
						description: 'Max number of results to return',
					},
					{
						displayName: 'Offset',
						name: 'offset',
						type: 'number',
						default: 0,
						description: 'Number of results to skip',
					},
				],
			},
			// Voicemail Parameters
			{
				displayName: 'Page Size',
				name: 'pageSize',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 2147483647,
				},
				default: 50,
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['getAll'],
					},
				},
				description: 'Number of voicemails to return (1-2147483647)',
			},
			{
				displayName: 'Skip',
				name: 'skip',
				type: 'number',
				typeOptions: {
					minValue: 0,
					maxValue: 2147483647,
				},
				default: 0,
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['getAll'],
					},
				},
				description: 'Number of voicemails to skip for pagination (0-2147483647)',
			},
			{
				displayName: 'Start UTC',
				name: 'startUtc',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['getAll'],
					},
				},
				description: 'Start of the date/time voicemails interval in yyyy-MM-ddThh:mm:ss format',
			},
			{
				displayName: 'End UTC',
				name: 'endUtc',
				type: 'dateTime',
				default: '',
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['getAll'],
					},
				},
				description: 'End of date/time voicemails interval in yyyy-MM-ddThh:mm:ss format',
			},
			{
				displayName: 'Voicemail Filter',
				name: 'voicemailFilter',
				type: 'multiOptions',
				options: [
					{
						name: 'Read',
						value: 'Read',
					},
					{
						name: 'UnRead',
						value: 'UnRead',
					},
					{
						name: 'ReadAndUnRead',
						value: 'ReadAndUnRead',
					},
					{
						name: 'CallerName',
						value: 'CallerName',
					},
					{
						name: 'CallerAddress',
						value: 'CallerAddress',
					},
					{
						name: 'CalledName',
						value: 'CalledName',
					},
					{
						name: 'CalledAddress',
						value: 'CalledAddress',
					},
					{
						name: 'StartTime',
						value: 'StartTime',
					},
					{
						name: 'StartDate',
						value: 'StartDate',
					},
					{
						name: 'Duration',
						value: 'Duration',
					},
					{
						name: 'TextFields',
						value: 'TextFields',
					},
				],
				default: [],
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['getAll'],
					},
				},
				description: 'Voicemails filter types (multiple values supported - leave empty for no filters)',
			},
			{
				displayName: 'Custom Filter',
				name: 'customFilter',
				type: 'string',
				default: '',
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['getAll'],
					},
				},
				description: 'Voicemails search string (used with specific voicemailFilter types)',
			},
			{
				displayName: 'Voicemail ID',
				name: 'voicemailId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['voicemail'],
						operation: ['get'],
					},
				},
				default: '',
				description: 'The ID of the voicemail to retrieve',
			},
			// Business Number Parameters
			{
				displayName: 'Phone Number',
				name: 'phoneNumber',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['businessNumber'],
						operation: ['get'],
					},
				},
				default: '',
				description: 'The phone number or subsequence of digits (1-11 digits, without + sign). Example: 555 or 17775550078.',
			},
			{
				displayName: 'Phone IDs',
				name: 'phoneIds',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['businessNumber'],
						operation: ['delete'],
					},
				},
				default: '',
				placeholder: '+15551112233,+15550152729',
				description: 'Comma-separated list of phone numbers to delete (with + sign). Example: +15551112233,+15550152729.',
			},
			{
				displayName: 'Phone Number Query Options',
				name: 'phoneNumberQueryOptions',
				type: 'collection',
				placeholder: 'Add Option',
				default: {},
				displayOptions: {
					show: {
						resource: ['businessNumber'],
						operation: ['getWithOptions'],
					},
				},
				options: [
					{
						displayName: 'Resolve Last Used',
						name: 'resolveLastUsed',
						type: 'boolean',
						default: false,
						description: 'Whether to include last-used metadata when supported',
					},
					{
						displayName: 'Skip Deleted Numbers',
						name: 'skipDeletedNumbers',
						type: 'boolean',
						default: true,
						description: 'Whether to exclude deleted numbers',
					},
				],
			},
			// Message Parameters
			{
				displayName: 'From',
				name: 'from',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send', 'sendContactCenter'],
					},
				},
				default: '',
				description: 'Source phone number (E.164 format, e.g. +12345678910)',
			},
			{
				displayName: 'To',
				name: 'to',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send', 'sendContactCenter'],
					},
				},
				default: '',
				placeholder: '+12345678901,+12345678902',
				description: 'Comma-separated list of destination phone numbers (E.164 format)',
			},
			{
				displayName: 'Message',
				name: 'message',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['send', 'sendContactCenter'],
					},
				},
				default: '',
				description: 'Message text',
			},
			{
				displayName: 'Page Size',
				name: 'messagePageSize',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 1000,
				},
				default: 100,
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['getAll'],
					},
				},
				description: 'Maximum number of message requests per page',
			},
			{
				displayName: 'Page',
				name: 'messagePage',
				type: 'number',
				typeOptions: {
					minValue: 1,
				},
				default: 1,
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['getAll'],
					},
				},
				description: 'Page number to retrieve',
			},
			{
				displayName: 'Resolve Contacts',
				name: 'messageResolveContacts',
				type: 'boolean',
				default: true,
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['getAll'],
					},
				},
				description: 'Whether to resolve contacts in message requests',
			},
			{
				displayName: 'Show Users',
				name: 'messageShowUsers',
				type: 'boolean',
				default: true,
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['getAll'],
					},
				},
				description: 'Whether to include user information in message requests',
			},
			{
				displayName: 'Message Filters',
				name: 'messageFilters',
				type: 'collection',
				placeholder: 'Add Filter',
				default: {},
				displayOptions: {
					show: {
						resource: ['message'],
						operation: ['getAll'],
					},
				},
				options: [
					{
						displayName: 'Phone',
						name: 'phone',
						type: 'string',
						default: '',
						description: 'One or several client phone numbers, comma-separated if multiple',
					},
					{
						displayName: 'Business Number',
						name: 'businessNumber',
						type: 'string',
						default: '',
						description: 'One or more business phone numbers, comma-separated if multiple',
					},
					{
						displayName: 'Origin',
						name: 'origin',
						type: 'options',
						options: [
							{ name: 'All', value: 'All' },
							{ name: 'Inbound', value: 'Inbound' },
							{ name: 'Outbound', value: 'Outbound' },
							{ name: 'Callback', value: 'Callback' },
							{ name: 'Internal', value: 'Internal' },
							{ name: 'Unspecified', value: 'Unspecified' },
						],
						default: 'All',
						description: 'Message request origin',
					},
					{
						displayName: 'Search Text',
						name: 'searchText',
						type: 'string',
						default: '',
						description: 'Search text for message request fields',
					},
				],
			},
			// Profile Parameters
			{
				displayName: 'Extension',
				name: 'extension',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['profile'],
						operation: ['getByExtension'],
					},
				},
				default: '',
				description: 'Extension number (e.g. 100)',
			},
			// Communication Parameters
			{
				displayName: 'Request ID',
				name: 'requestId',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['communication'],
						operation: ['addComment', 'deleteComment'],
					},
				},
				default: '',
				description: 'Request ID of the communication',
			},
			{
				displayName: 'Comment',
				name: 'comment',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['communication'],
						operation: ['addComment'],
					},
				},
				default: '',
				description: 'Comment text',
			},
			{
				displayName: 'Request IDs',
				name: 'requestIds',
				type: 'string',
				required: true,
				displayOptions: {
					show: {
						resource: ['communication'],
						operation: ['deleteVoicemails'],
					},
				},
				default: '',
				placeholder: 'id1,id2',
				description: 'Comma-separated list of request IDs',
			},
			{
				displayName: 'Remove Text',
				name: 'removeText',
				type: 'boolean',
				required: true,
				displayOptions: {
					show: {
						resource: ['communication'],
						operation: ['deleteVoicemails'],
					},
				},
				default: false,
				description: 'Whether to remove transcribed text',
			},
			// Interaction Parameters
			{
				displayName: 'Tab',
				name: 'tab',
				type: 'options',
				displayOptions: {
					show: {
						resource: ['interaction'],
						operation: ['getAll'],
					},
				},
				options: [
					{
						name: 'Recent',
						value: 'Recent',
					},
					{
						name: 'Internal',
						value: 'Internal',
					},
					{
						name: 'Recent with Internal',
						value: 'RecentWithInternal',
					},
					{
						name: 'Clients',
						value: 'Clients',
					},
					{
						name: 'Colleagues',
						value: 'Colleagues',
					},
				],
				default: 'Recent',
				description: 'Tab to filter interactions',
			},
			{
				displayName: 'Page Size',
				name: 'pageSize',
				type: 'number',
				displayOptions: {
					show: {
						resource: ['interaction'],
						operation: ['getAll'],
					},
				},
				typeOptions: {
					minValue: 1,
				},
				default: 50,
				description: 'Number of interactions to return',
			},
			{
				displayName: 'Page Number',
				name: 'pageNumber',
				type: 'number',
				displayOptions: {
					show: {
						resource: ['interaction'],
						operation: ['getAll'],
					},
				},
				typeOptions: {
					minValue: 1,
				},
				default: 1,
			},
			{
				displayName: 'Latest',
				name: 'latest',
				type: 'dateTime',
				displayOptions: {
					show: {
						resource: ['interaction'],
						operation: ['getAll'],
					},
				},
				default: '',
				description: 'Latest date/time (ISO 8601)',
			},
			{
				displayName: 'Earliest',
				name: 'earliest',
				type: 'dateTime',
				displayOptions: {
					show: {
						resource: ['interaction'],
						operation: ['getAll'],
					},
				},
				default: '',
				description: 'Earliest date/time (ISO 8601)',
			},
		],
		usableAsTool: true,
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const resource = this.getNodeParameter('resource', 0) as string;
		const operation = this.getNodeParameter('operation', 0) as string;

		// Get credentials and determine base URL
		const credentials = await this.getCredentials('mightyCallApi');
		const accountType = credentials.accountType as string;
		const baseUrl = accountType === 'contactCenter' 
			? 'https://ccapi.mightycall.com/v4' 
			: 'https://api.mightycall.com/v4';

		// Validate resources whose routes only appear in the standard Swagger host.
		const standardHostOnlyResources = ['communication', 'interaction'];
		if (standardHostOnlyResources.includes(resource) && accountType === 'contactCenter') {
			throw new NodeOperationError(
				this.getNode(),
				`The '${resource}' resource is documented under the standard api.mightycall.com host, not the ccapi.mightycall.com host. ` +
				`Use Standard Account credentials that have the Contact Center feature enabled, or call the route through API Request with the exact host required by your tenant.`
			);
		}

		// Get access token
		const authMethod = credentials.authMethod as string;
		const clientSecret = authMethod === 'userKey' 
			? credentials.userKey as string 
			: credentials.extension as string;

		const tokenResponse = await this.helpers.request({
			method: 'POST',
			url: `${baseUrl}/auth/token`,
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded',
				'x-api-key': credentials.apiKey as string,
			},
			body: new URLSearchParams({
				client_id: credentials.apiKey as string,
				client_secret: clientSecret,
				grant_type: 'client_credentials',
			}).toString(),
			json: true,
		});

		const accessToken = tokenResponse.access_token;
		const contactCenterSegment = accountType === 'contactCenter' ? 'contactcenter' : 'contactCenter';
		const parseJsonParameter = (value: IDataObject | string | undefined): IDataObject => {
			if (!value) {
				return {};
			}
			if (typeof value === 'string') {
				return value.trim() ? JSON.parse(value) : {};
			}
			return value;
		};
		const requireAccountType = (expected: string, feature: string) => {
			if (accountType !== expected) {
				throw new NodeOperationError(
					this.getNode(),
					`${feature} is only documented for ${expected === 'contactCenter' ? 'Contact Center' : 'Standard'} MightyCall credentials.`
				);
			}
		};

		for (let i = 0; i < items.length; i++) {
				try {
					let responseData;

					// ==================== API REQUEST ====================
					if (resource === 'apiRequest' && operation === 'make') {
						const method = this.getNodeParameter('apiRequestMethod', i) as IHttpRequestMethods;
						const rawPath = this.getNodeParameter('apiRequestPath', i) as string;
						const queryJson = this.getNodeParameter('apiRequestQuery', i, '{}') as string;
						const bodyJson = this.getNodeParameter('apiRequestBody', i, '{}') as string;
						const query = typeof queryJson === 'string' ? JSON.parse(queryJson) : queryJson;
						const body = typeof bodyJson === 'string' ? JSON.parse(bodyJson) : bodyJson;
						const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;

						responseData = await this.helpers.request({
							method,
							url: `${baseUrl}/api${normalizedPath}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
								'Content-Type': 'application/json',
							},
							qs: query,
							body: Object.keys(body as IDataObject).length > 0 ? body : undefined,
							json: true,
						});
					}

					// ==================== JOURNAL OPERATIONS ====================
					if (resource === 'journal') {
					if (operation === 'getAll') {
						// Get main parameters
						const getAllPages = this.getNodeParameter('getAllPages', i) as boolean;
						const pageSize = this.getNodeParameter('pageSize', i) as number;
						const resolveContacts = this.getNodeParameter('resolveContacts', i) as boolean;
						const showUsers = this.getNodeParameter('showUsers', i) as boolean;
						const legacyFilters = this.getNodeParameter('filters', i, {}) as IDataObject;
						const additionalFilters = this.getNodeParameter('additionalFilters', i) as IDataObject;

						// Build query parameters
						const buildQueryParams = (currentPage: number): IDataObject => {
							const qs: IDataObject = {};

							// Pagination
							qs.pageSize = pageSize;
							qs.page = currentPage;

							// Contact resolution
							if (resolveContacts !== undefined) {
								qs.resolveContacts = resolveContacts;
							}
							if (showUsers !== undefined) {
								qs.showUsers = showUsers;
							}

							// Additional filters from collection
							if (additionalFilters.origin && additionalFilters.origin !== 'All') {
								qs.origin = additionalFilters.origin;
							}
							if (additionalFilters.state && additionalFilters.state !== 'All') {
								qs.state = additionalFilters.state;
							}
							if (additionalFilters.type && additionalFilters.type !== 'All') {
								qs.type = additionalFilters.type;
							}

							// Date filtering (ISO 8601 format)
							const fromFilter = additionalFilters.from || legacyFilters.date_from;
							if (fromFilter) {
								const fromDate = new Date(fromFilter as string);
								qs.from = fromDate.toISOString();
							}
							const toFilter = additionalFilters.to || legacyFilters.date_to;
							if (toFilter) {
								const toDate = new Date(toFilter as string);
								qs.to = toDate.toISOString();
							}

							// Contact filtering
							if (additionalFilters.phone) {
								qs.phone = additionalFilters.phone;
							}
							if (additionalFilters.email) {
								qs.email = additionalFilters.email;
							}
							if (additionalFilters.businessNumber) {
								qs.businessNumber = additionalFilters.businessNumber;
							}

							// Voicemail filtering
							if (additionalFilters.isRead !== undefined && additionalFilters.isRead !== '') {
								qs.isRead = additionalFilters.isRead;
							}

							// ID filtering
							if (additionalFilters.groupId) {
								qs.groupId = additionalFilters.groupId;
							}
							if (additionalFilters.userId) {
								qs.userId = additionalFilters.userId;
							}
							if (additionalFilters.vmBoxId) {
								qs.vmBoxId = additionalFilters.vmBoxId;
							}

							// Workflow state
							if (additionalFilters.wfState && additionalFilters.wfState !== 'All') {
								qs.wfState = additionalFilters.wfState;
							}

							// Search
							if (additionalFilters.searchProperty && additionalFilters.searchProperty !== '') {
								qs.searchProperty = additionalFilters.searchProperty;
							}
							if (additionalFilters.searchText) {
								qs.searchText = additionalFilters.searchText;
							}

							return qs;
						};

						if (getAllPages) {
							// Get all pages
							let allRequests: IDataObject[] = [];
							let currentPage = 1;
							let hasMorePages = true;
							const maxPages = 100; // Safety limit

							while (hasMorePages && currentPage <= maxPages) {
								const qs = buildQueryParams(currentPage);

								const pageResponse = await this.helpers.request({
									method: 'GET',
									url: `${baseUrl}/api/journal/requests`,
									headers: {
										'Authorization': `Bearer ${accessToken}`,
									},
									qs,
									json: true,
								});

								// Extract requests from response
								let pageRequests: IDataObject[] = [];
								if (Array.isArray(pageResponse) && pageResponse.length > 0 && pageResponse[0].requests) {
									pageRequests = pageResponse[0].requests as IDataObject[];
								} else if (pageResponse.requests) {
									pageRequests = pageResponse.requests as IDataObject[];
								}

								allRequests = allRequests.concat(pageRequests);

								// Check if there are more pages
								hasMorePages = pageRequests.length === pageSize;
								currentPage++;

								// Small delay to avoid rate limiting
								if (hasMorePages) {
									await new Promise(resolve => setTimeout(resolve, 50));
								}
							}

							// Return all collected requests
							responseData = {
								requests: allRequests,
								currentPage: 'all',
								totalPages: currentPage - 1,
								totalRecords: allRequests.length,
							};
						} else {
							// Single page request
							const page = this.getNodeParameter('page', i) as number;
							const qs = buildQueryParams(page);

							responseData = await this.helpers.request({
								method: 'GET',
								url: `${baseUrl}/api/journal/requests`,
								headers: {
									'Authorization': `Bearer ${accessToken}`,
								},
								qs,
								json: true,
							});
						}
					}

					if (operation === 'getCount') {
						// Get count of requests with same filters as getAll
						const fromDateRequired = this.getNodeParameter('fromDateRequired', i) as string;
						const additionalFilters = this.getNodeParameter('additionalFilters', i) as IDataObject;
						
						const buildQueryParams = (): IDataObject => {
							const qs: IDataObject = {};

							// Required from date
							const fromDate = new Date(fromDateRequired);
							qs.from = fromDate.toISOString();

							// Additional filters from collection (same as getAll)
							if (additionalFilters.origin && additionalFilters.origin !== 'All') {
								qs.origin = additionalFilters.origin;
							}
							if (additionalFilters.state && additionalFilters.state !== 'All') {
								qs.state = additionalFilters.state;
							}
							if (additionalFilters.type && additionalFilters.type !== 'All') {
								qs.type = additionalFilters.type;
							}

							// Optional to date
							if (additionalFilters.to) {
								const toDate = new Date(additionalFilters.to as string);
								qs.to = toDate.toISOString();
							}

							// Contact filtering
							if (additionalFilters.phone) {
								qs.phone = additionalFilters.phone;
							}
							if (additionalFilters.email) {
								qs.email = additionalFilters.email;
							}
							if (additionalFilters.businessNumber) {
								qs.businessNumber = additionalFilters.businessNumber;
							}

							// Voicemail filtering
							if (additionalFilters.isRead !== undefined && additionalFilters.isRead !== '') {
								qs.isRead = additionalFilters.isRead;
							}

							// ID filtering
							if (additionalFilters.groupId) {
								qs.groupId = additionalFilters.groupId;
							}
							if (additionalFilters.userId) {
								qs.userId = additionalFilters.userId;
							}
							if (additionalFilters.vmBoxId) {
								qs.vmBoxId = additionalFilters.vmBoxId;
							}

							// Workflow state
							if (additionalFilters.wfState && additionalFilters.wfState !== 'All') {
								qs.wfState = additionalFilters.wfState;
							}

							// Search
							if (additionalFilters.searchProperty && additionalFilters.searchProperty !== '') {
								qs.searchProperty = additionalFilters.searchProperty;
							}
							if (additionalFilters.searchText) {
								qs.searchText = additionalFilters.searchText;
							}

							return qs;
						};

						const qs = buildQueryParams();

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/journal/requests/counts`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							qs,
							json: true,
						});
					}

					if (operation === 'getById') {
						const requestId = this.getNodeParameter('requestId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/journal/requests/${requestId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'deleteMessages') {
						const messageIds = this.getNodeParameter('messageIds', i) as string;
						const messageIdsArray = messageIds.split(',').map(id => id.trim());

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/journal/requests/messages`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body: messageIdsArray,
							json: true,
						});
					}

					if (operation === 'addComment') {
						const requestId = this.getNodeParameter('requestId', i) as string;
						const comment = this.getNodeParameter('comment', i) as string;

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/journal/requests/${requestId}/comment`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'text/plain',
							},
							body: comment,
							json: true,
						});
					}

					if (operation === 'deleteComment') {
						const requestId = this.getNodeParameter('requestId', i) as string;

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/journal/requests/${requestId}/comment`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'deleteVoicemail') {
						const requestIds = this.getNodeParameter('requestIds', i) as string;

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/journal/requests/voicemail`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							qs: {
								requestIds,
							},
							json: true,
						});
					}

					if (operation === 'setWorkflowState') {
						const requestId = this.getNodeParameter('requestId', i) as string;
						const workflowState = this.getNodeParameter('workflowState', i) as string;

						responseData = await this.helpers.request({
							method: 'PUT',
							url: `${baseUrl}/api/journal/requests/wfstate`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							qs: {
								requestId,
							},
							body: {
								state: workflowState,
							},
							json: true,
						});
					}

					if (operation === 'setFlags') {
						const requestId = this.getNodeParameter('requestId', i) as string;
						const flags = this.getNodeParameter('flags', i) as string[];

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/journal/requests/flags`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							qs: {
								requestId,
							},
							body: {
								flags,
							},
							json: true,
						});
					}

					if (operation === 'removeFlags') {
						const requestId = this.getNodeParameter('requestId', i) as string;
						const flags = this.getNodeParameter('flags', i) as string[];

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/journal/requests/flags`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							qs: {
								requestId,
							},
							body: {
								flags,
							},
							json: true,
						});
					}

					if (operation === 'getBlockListCount') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/journal/blocklist/availableNumbers`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'getVipListCount') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/journal/viplist/availableNumbers`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'addToBlockList') {
						const phoneNumber = this.getNodeParameter('phoneNumber', i) as string;

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/journal/blocklist/add`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body: {
								phoneNumber,
							},
							json: true,
						});
					}

					if (operation === 'removeFromBlockList') {
						const phoneNumber = this.getNodeParameter('phoneNumber', i) as string;

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/journal/blocklist/remove`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body: {
								phoneNumber,
							},
							json: true,
						});
					}

					if (operation === 'restoreMessage') {
						const requestId = this.getNodeParameter('requestId', i) as string;

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/journal/requests/message`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							qs: {
								requestId,
							},
							json: true,
						});
					}

					if (operation === 'getMessageAttachments') {
						const requestId = this.getNodeParameter('requestId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/journal/requests/${requestId}/mmsAttachments`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}
				}

				// ==================== CALL OPERATIONS ====================
				if (resource === 'call') {
					if (operation === 'getAll') {
						const qs: IDataObject = {};

						const callPageSize = this.getNodeParameter('callPageSize', i) as number;
						const callSkip = this.getNodeParameter('callSkip', i) as number;
						const callStartUtc = this.getNodeParameter('callStartUtc', i) as string;
						const callEndUtc = this.getNodeParameter('callEndUtc', i) as string;
						const callFilter = this.getNodeParameter('callFilter', i) as string[];
						const callCustomFilter = this.getNodeParameter('callCustomFilter', i) as string;
						const callExtension = this.getNodeParameter('callExtension', i) as string;

						if (callPageSize) qs.pageSize = callPageSize;
						if (callSkip) qs.skip = callSkip;

						if (callStartUtc) {
							const startDate = new Date(callStartUtc);
							qs.startUtc = startDate.toISOString().replace(/\.\d{3}Z$/, '');
						}
						if (callEndUtc) {
							const endDate = new Date(callEndUtc);
							qs.endUtc = endDate.toISOString().replace(/\.\d{3}Z$/, '');
						}
						if (callFilter && callFilter.length > 0) {
							qs.callFilter = callFilter.join(',');
						}
						if (callCustomFilter) qs.customFilter = callCustomFilter;
						if (callExtension) qs.extension = callExtension;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/calls`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							qs,
							json: true,
						});
					}

					if (operation === 'getActive') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/calls/active`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'getById') {
						const callId = this.getNodeParameter('callId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/calls/${callId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'make') {
						const from = this.getNodeParameter('from', i) as string;
						const to = this.getNodeParameter('to', i) as string;

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/calls/makecall`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body: {
								from,
								to,
							},
							json: true,
						});
					}

					if (operation === 'hangUp') {
						const callId = this.getNodeParameter('callId', i) as string;

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/calls/${callId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}
				}

				// ==================== CONTACT OPERATIONS ====================
				if (resource === 'contact') {
					if (operation === 'getAll') {
						const queryParameters = this.getNodeParameter('queryParameters', i) as IDataObject;
						const contactFilters = this.getNodeParameter('contactFilters', i) as IDataObject;
						const qs: IDataObject = {};

						if (queryParameters.limit) qs.pageSize = queryParameters.limit;
						if (queryParameters.offset) qs.page = Math.floor((queryParameters.offset as number) / (queryParameters.limit as number || 50)) + 1;

						if (contactFilters.name) qs.name = contactFilters.name;
						if (contactFilters.phone) qs.phone = contactFilters.phone;
						if (contactFilters.emailFilter) qs.email = contactFilters.emailFilter;
						if (contactFilters.tag) qs.tag = contactFilters.tag;
						if (contactFilters.comment) qs.comment = contactFilters.comment;
						if (contactFilters.updatedSince) {
							qs.updatedSince = new Date(contactFilters.updatedSince as string).toISOString();
						}
						if (contactFilters.includeAuto !== undefined) qs.includeAuto = contactFilters.includeAuto;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/contacts`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							qs,
							json: true,
						});
					}

					if (operation === 'getById') {
						const contactId = this.getNodeParameter('contactId', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/contacts/${contactId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'create') {
						const contactData = parseJsonParameter(this.getNodeParameter('contactData', i, {}) as IDataObject | string);
						const firstName = this.getNodeParameter('firstName', i, '') as string;
						const lastName = this.getNodeParameter('lastName', i, '') as string;
						const phoneNumber = this.getNodeParameter('phoneNumber', i, '') as string;
						const email = this.getNodeParameter('email', i) as string;

						const channels: IDataObject[] = [];
						if (phoneNumber) {
							channels.push({ phone: phoneNumber });
						}
						if (email) {
							channels.push({ email });
						}

						const body: IDataObject = { ...contactData };
						if (firstName) body.firstName = firstName;
						if (lastName) body.lastName = lastName;
						if (channels.length > 0) body.channels = channels;
						if (!body.channels && (body.phone || body.mobile || body.email)) {
							const legacyChannels: IDataObject[] = [];
							if (body.phone) legacyChannels.push({ phone: body.phone });
							if (body.mobile && body.mobile !== body.phone) legacyChannels.push({ phone: body.mobile });
							if (body.email) legacyChannels.push({ email: body.email });
							if (legacyChannels.length > 0) body.channels = legacyChannels;
						}

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/contacts`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					}

					if (operation === 'update') {
						const contactId = this.getNodeParameter('contactId', i) as string;
						const contactData = parseJsonParameter(this.getNodeParameter('contactData', i, {}) as IDataObject | string);
						const lastName = this.getNodeParameter('lastName', i) as string;
						const email = this.getNodeParameter('email', i) as string;

						const body: IDataObject = { ...contactData };
						if (lastName) body.lastName = lastName;
						if (email) body.email = email;

						responseData = await this.helpers.request({
							method: 'PUT',
							url: `${baseUrl}/api/contacts/${contactId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					}

					if (operation === 'patch') {
						const contactId = this.getNodeParameter('contactId', i) as string;
						const contactPatchBody = this.getNodeParameter('contactPatchBody', i, '{}') as string;
						const body = typeof contactPatchBody === 'string' ? JSON.parse(contactPatchBody) : contactPatchBody;

						responseData = await this.helpers.request({
							method: 'PATCH',
							url: `${baseUrl}/api/contacts/${contactId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					}

					if (operation === 'delete') {
						const contactId = this.getNodeParameter('contactId', i) as string;

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/contacts/${contactId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'deleteBulk') {
						const contactIds = this.getNodeParameter('contactIds', i) as string;
						const deleteByTag = this.getNodeParameter('deleteByTag', i) as string;
						const qs: IDataObject = {};

						if (contactIds) {
							qs.contactIds = contactIds;
						} else if (deleteByTag) {
							qs.tag = deleteByTag;
						}

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/contacts`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							qs,
							json: true,
						});
					}

					if (operation === 'getTags') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/contacts/tags`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'getLimits') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/contacts/limits`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'addChannel') {
						const contactId = this.getNodeParameter('contactId', i) as string;
						const channelPhone = this.getNodeParameter('channelPhone', i) as string;
						const channelEmail = this.getNodeParameter('channelEmail', i) as string;
						const channelLabels = this.getNodeParameter('channelLabels', i) as string;

						const channel: IDataObject = {};
						if (channelPhone) channel.phone = channelPhone;
						if (channelEmail) channel.email = channelEmail;
						if (channelLabels) {
							channel.labels = channelLabels.split(',').map(l => l.trim()).filter(l => l);
						}

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/contacts/${contactId}/channels`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body: channel,
							json: true,
						});
					}

					if (operation === 'updateChannel') {
						const contactId = this.getNodeParameter('contactId', i) as string;
						const channelId = this.getNodeParameter('channelId', i) as string;
						const channelPhone = this.getNodeParameter('channelPhone', i) as string;
						const channelEmail = this.getNodeParameter('channelEmail', i) as string;
						const channelLabels = this.getNodeParameter('channelLabels', i) as string;

						const channel: IDataObject = {};
						if (channelPhone) channel.phone = channelPhone;
						if (channelEmail) channel.email = channelEmail;
						if (channelLabels) {
							channel.labels = channelLabels.split(',').map(l => l.trim()).filter(l => l);
						}

						responseData = await this.helpers.request({
							method: 'PUT',
							url: `${baseUrl}/api/contacts/${contactId}/channels/${channelId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body: channel,
							json: true,
						});
					}

					if (operation === 'patchChannel') {
						const contactId = this.getNodeParameter('contactId', i) as string;
						const channelId = this.getNodeParameter('channelId', i) as string;
						const channelPatchBody = this.getNodeParameter('channelPatchBody', i, '{}') as string;
						const body = typeof channelPatchBody === 'string' ? JSON.parse(channelPatchBody) : channelPatchBody;

						responseData = await this.helpers.request({
							method: 'PATCH',
							url: `${baseUrl}/api/contacts/${contactId}/channels/${channelId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					}

					if (operation === 'deleteChannel') {
						const contactId = this.getNodeParameter('contactId', i) as string;
						const channelId = this.getNodeParameter('channelId', i) as string;

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/contacts/${contactId}/channels/${channelId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}

					if (operation === 'addTags') {
						const contactId = this.getNodeParameter('contactId', i) as string;
						const contactTags = this.getNodeParameter('contactTags', i) as string;
						const tagsArray = contactTags.split(',').map(t => t.trim()).filter(t => t);

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/contacts/${contactId}/tags`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'Content-Type': 'application/json',
							},
							body: tagsArray,
							json: true,
						});
					}
				}

				// ==================== CONTACT CENTER CONTACT OPERATIONS ====================
				if (resource === 'contactCenterContact') {
					const contactsPath = `/api/${contactCenterSegment}/contacts`;
					const query = parseJsonParameter(this.getNodeParameter('contactCenterContactQuery', i, {}) as IDataObject | string);
					const body = parseJsonParameter(this.getNodeParameter('contactCenterContactBody', i, {}) as IDataObject | string);
					const requestOptions = (method: IHttpRequestMethods, path: string, qs?: IDataObject, requestBody?: IDataObject) => ({
						method,
						url: `${baseUrl}${path}`,
						headers: {
							'Authorization': `Bearer ${accessToken}`,
							'x-api-key': credentials.apiKey as string,
							'Content-Type': 'application/json',
						},
						qs,
						body: requestBody && Object.keys(requestBody).length > 0 ? requestBody : undefined,
						json: true,
					});

					if (operation === 'getAll') {
						responseData = await this.helpers.request(requestOptions('GET', contactsPath, query));
					}

					if (operation === 'getById') {
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						responseData = await this.helpers.request(requestOptions('GET', `${contactsPath}/${encodeURIComponent(contactId)}`));
					}

					if (operation === 'createBrief') {
						responseData = await this.helpers.request(requestOptions('POST', contactsPath, undefined, body));
					}

					if (operation === 'createFull') {
						requireAccountType('contactCenter', 'Create Full Contact Center Contact');
						responseData = await this.helpers.request(requestOptions('POST', `${contactsPath}/full`, undefined, body));
					}

					if (operation === 'update') {
						requireAccountType('contactCenter', 'Update Contact Center Contact');
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						responseData = await this.helpers.request(requestOptions('PUT', `${contactsPath}/${encodeURIComponent(contactId)}`, undefined, body));
					}

					if (operation === 'patch') {
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						responseData = await this.helpers.request(requestOptions('PATCH', `${contactsPath}/${encodeURIComponent(contactId)}`, undefined, body));
					}

					if (operation === 'delete') {
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						responseData = await this.helpers.request(requestOptions('DELETE', `${contactsPath}/${encodeURIComponent(contactId)}`));
					}

					if (operation === 'import') {
						const tzoffset = this.getNodeParameter('contactCenterTzOffset', i) as number;
						const force = this.getNodeParameter('contactCenterImportForce', i) as boolean;
						responseData = await this.helpers.request(requestOptions('POST', `${contactsPath}/import`, { tzoffset, force }, body));
					}

					if (operation === 'exportCsv') {
						requireAccountType('contactCenter', 'Export Contact Center Contacts');
						responseData = await this.helpers.request(requestOptions('GET', `${contactsPath}/export/csv`, query));
					}

					if (operation === 'searchAuto') {
						requireAccountType('contactCenter', 'Search Auto Contact Center Contacts');
						responseData = await this.helpers.request(requestOptions('GET', `${contactsPath}/search/autocontacts`, query));
					}

					if (operation === 'deleteByTag') {
						const tag = this.getNodeParameter('contactCenterTag', i) as string;
						responseData = await this.helpers.request(requestOptions('DELETE', `${contactsPath}/bytag`, { tag }));
					}

					if (operation === 'removeCrmInfo') {
						requireAccountType('contactCenter', 'Remove Contact Center CRM Info');
						const integrationType = this.getNodeParameter('contactCenterIntegrationType', i) as string;
						responseData = await this.helpers.request(requestOptions('DELETE', `${contactsPath}/crminfo/${encodeURIComponent(integrationType)}`));
					}

					if (operation === 'deleteInternal') {
						requireAccountType('standard', 'Delete Internal Contact Center Contact');
						const userGuid = this.getNodeParameter('contactCenterUserGuid', i) as string;
						responseData = await this.helpers.request(requestOptions('DELETE', `${contactsPath}/internal/${encodeURIComponent(userGuid)}`));
					}

					if (operation === 'markMessagesRead') {
						requireAccountType('standard', 'Mark Contact Center Messages Read');
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						responseData = await this.helpers.request(requestOptions('POST', `${contactsPath}/${encodeURIComponent(contactId)}/readMessage`));
					}

					if (operation === 'addChannel') {
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						responseData = await this.helpers.request(requestOptions('POST', `${contactsPath}/${encodeURIComponent(contactId)}/channels`, undefined, body));
					}

					if (operation === 'updateChannel') {
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						const channelId = this.getNodeParameter('contactCenterChannelId', i) as string;
						responseData = await this.helpers.request(requestOptions('PUT', `${contactsPath}/${encodeURIComponent(contactId)}/channels/${encodeURIComponent(channelId)}`, undefined, body));
					}

					if (operation === 'patchChannel') {
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						const channelId = this.getNodeParameter('contactCenterChannelId', i) as string;
						responseData = await this.helpers.request(requestOptions('PATCH', `${contactsPath}/${encodeURIComponent(contactId)}/channels/${encodeURIComponent(channelId)}`, undefined, body));
					}

					if (operation === 'deleteChannel') {
						const contactId = this.getNodeParameter('contactCenterContactId', i) as string;
						const channelId = this.getNodeParameter('contactCenterChannelId', i) as string;
						responseData = await this.helpers.request(requestOptions('DELETE', `${contactsPath}/${encodeURIComponent(contactId)}/channels/${encodeURIComponent(channelId)}`));
					}
				}

				// ==================== VOICEMAIL OPERATIONS ====================
				if (resource === 'voicemail') {
				if (operation === 'getAll') {
					// Get voicemail parameters according to actual API spec
					const pageSize = this.getNodeParameter('pageSize', i) as number;
					const skip = this.getNodeParameter('skip', i) as number;
					const startUtc = this.getNodeParameter('startUtc', i) as string;
					const endUtc = this.getNodeParameter('endUtc', i) as string;
					const voicemailFilter = this.getNodeParameter('voicemailFilter', i) as string[];
					const customFilter = this.getNodeParameter('customFilter', i) as string;

					// Build query parameters according to actual API
					const qs: IDataObject = {};
					
					if (pageSize) {
						qs.pageSize = pageSize;
					}
					
					if (skip) {
						qs.skip = skip;
					}
					
					if (startUtc) {
						// Convert to yyyy-MM-ddThh:mm:ss format
						const startDate = new Date(startUtc);
						qs.startUtc = startDate.toISOString().replace(/\.\d{3}Z$/, '');
					}
					
					if (endUtc) {
						// Convert to yyyy-MM-ddThh:mm:ss format
						const endDate = new Date(endUtc);
						qs.endUtc = endDate.toISOString().replace(/\.\d{3}Z$/, '');
					}
					
					if (voicemailFilter && voicemailFilter.length > 0) {
						// Handle multiple filter values - join with commas as per API spec
						qs.voicemailFilter = voicemailFilter.join(',');
					}
					
					if (customFilter) {
						qs.customFilter = customFilter;
					}

					// Use the dedicated voicemails endpoint with correct parameters
					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/api/voicemails`,
						headers: {
							'Authorization': `Bearer ${accessToken}`,
						},
						qs,
						json: true,
					});
				}

					if (operation === 'get') {
						const voicemailId = this.getNodeParameter('voicemailId', i) as string;

						// Use the dedicated voicemails endpoint for specific voicemail
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/voicemails/${voicemailId}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
							},
							json: true,
						});
					}
				}

				// ==================== BUSINESS NUMBER OPERATIONS ====================
				if (resource === 'businessNumber') {
					if (operation === 'getAll') {
						// Get all business phone numbers
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/phonenumbers`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							json: true,
						});
					}

					if (operation === 'get') {
						// Get specific phone number by number or subsequence
						const phoneNumber = this.getNodeParameter('phoneNumber', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/phonenumbers/${phoneNumber}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							json: true,
						});
					}

					if (operation === 'getWithOptions') {
						const phoneNumberQueryOptions = this.getNodeParameter('phoneNumberQueryOptions', i) as IDataObject;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/phonenumbers/query`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							qs: phoneNumberQueryOptions,
							json: true,
						});
					}

					if (operation === 'delete') {
						// Delete one or more phone numbers
						const phoneIds = this.getNodeParameter('phoneIds', i) as string;
						const phoneIdsArray = phoneIds.split(',').map(id => id.trim());

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/phonenumbers`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
								'Content-Type': 'application/json',
							},
							body: phoneIdsArray,
							json: true,
						});
					}
				}

				// ==================== USER OPERATIONS ====================
				if (resource === 'user') {
					if (operation === 'getStatus') {
						// Try different possible endpoints for user status
						try {
							responseData = await this.helpers.request({
								method: 'GET',
								url: `${baseUrl}/api/user/status`,
								headers: {
									'Authorization': `Bearer ${accessToken}`,
								},
								json: true,
							});
						} catch (error: any) {
							if (error.statusCode === 404) {
								// Try alternative endpoint
								try {
									responseData = await this.helpers.request({
										method: 'GET',
										url: `${baseUrl}/api/users/me`,
										headers: {
											'Authorization': `Bearer ${accessToken}`,
										},
										json: true,
									});
								} catch (error2: any) {
									if (error2.statusCode === 404) {
										// Return a placeholder response since endpoint doesn't exist
										responseData = {
											message: 'User status endpoint not available in this API version',
											status: 'unknown'
										};
									} else {
										throw error2;
									}
								}
							} else {
								throw error;
							}
						}
					}

					if (operation === 'setStatus') {
						const status = this.getNodeParameter('status', i) as string;

						// Try different possible endpoints for setting user status
						try {
							responseData = await this.helpers.request({
								method: 'PUT',
								url: `${baseUrl}/api/user/status`,
								headers: {
									'Authorization': `Bearer ${accessToken}`,
									'Content-Type': 'application/json',
								},
								body: {
									status,
								},
								json: true,
							});
						} catch (error: any) {
							if (error.statusCode === 404) {
								// Return a placeholder response since endpoint doesn't exist
								responseData = {
									message: 'User status setting not available in this API version',
									requestedStatus: status
								};
							} else {
								throw error;
							}
						}
					}

					if (operation === 'getInfo') {
						// Try different possible endpoints for user info
						try {
							responseData = await this.helpers.request({
								method: 'GET',
								url: `${baseUrl}/api/user/info`,
								headers: {
									'Authorization': `Bearer ${accessToken}`,
								},
								json: true,
							});
						} catch (error: any) {
							if (error.statusCode === 404) {
								// Try alternative endpoint
								try {
									responseData = await this.helpers.request({
										method: 'GET',
										url: `${baseUrl}/api/users/me`,
										headers: {
											'Authorization': `Bearer ${accessToken}`,
										},
										json: true,
									});
								} catch (error2: any) {
									if (error2.statusCode === 404) {
										// Return a placeholder response since endpoint doesn't exist
										responseData = {
											message: 'User info endpoint not available in this API version'
										};
									} else {
										throw error2;
									}
								}
							} else {
								throw error;
							}
						}
					}
				}

				// ==================== MESSAGE OPERATIONS ====================
				if (resource === 'message') {
					if (operation === 'send' || operation === 'sendContactCenter') {
						const from = this.getNodeParameter('from', i) as string;
						const to = this.getNodeParameter('to', i) as string;
						const message = this.getNodeParameter('message', i) as string;

						const toArray = to.split(',').map(num => num.trim());

						const body: IDataObject = {
							from,
							to: toArray,
						};

						if (message) {
							body.message = message;
						}

						const messageSendPath = operation === 'sendContactCenter' || accountType === 'contactCenter'
							? '/api/contactcenter/messages/send'
							: '/api/messages/send';

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}${messageSendPath}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
								'Content-Type': 'application/json',
							},
							body,
							json: true,
						});
					}

					if (operation === 'getAll') {
						const pageSize = this.getNodeParameter('messagePageSize', i) as number;
						const page = this.getNodeParameter('messagePage', i) as number;
						const resolveContacts = this.getNodeParameter('messageResolveContacts', i) as boolean;
						const showUsers = this.getNodeParameter('messageShowUsers', i) as boolean;
						const legacyFilters = this.getNodeParameter('filters', i, {}) as IDataObject;
						const messageFilters = this.getNodeParameter('messageFilters', i, {}) as IDataObject;
						const qs: IDataObject = {
							type: 'Message',
							state: 'Message',
						};

						if (pageSize) qs.pageSize = pageSize;
						if (page) qs.page = page;
						if (resolveContacts !== undefined) qs.resolveContacts = resolveContacts;
						if (showUsers !== undefined) qs.showUsers = showUsers;

						const fromFilter = legacyFilters.date_from;
						if (fromFilter) {
							qs.from = new Date(fromFilter as string).toISOString();
						}
						const toFilter = legacyFilters.date_to;
						if (toFilter) {
							qs.to = new Date(toFilter as string).toISOString();
						}
						if (messageFilters.phone) qs.phone = messageFilters.phone;
						if (messageFilters.businessNumber) qs.businessNumber = messageFilters.businessNumber;
						if (messageFilters.origin && messageFilters.origin !== 'All') qs.origin = messageFilters.origin;
						if (messageFilters.searchText) {
							qs.searchProperty = 'TextFields';
							qs.searchText = messageFilters.searchText;
						}

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/journal/requests`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							qs,
							json: true,
						});
					}
				}

				// ==================== TEAM OPERATIONS ====================
				if (resource === 'team' && operation === 'get') {
					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/api/team`,
						headers: {
							'Authorization': `Bearer ${accessToken}`,
							'x-api-key': credentials.apiKey as string,
						},
						json: true,
					});
				}

				// ==================== PROFILE OPERATIONS ====================
				if (resource === 'profile') {
					if (operation === 'get') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/profile`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							json: true,
						});
					}

					if (operation === 'getByExtension') {
						const extension = this.getNodeParameter('extension', i) as string;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/profile/${extension}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							json: true,
						});
					}

					if (operation === 'getStatus') {
						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/profile/status`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							json: true,
						});
					}

					if (operation === 'setStatus') {
						const profileStatus = this.getNodeParameter('profileStatus', i) as string;

						responseData = await this.helpers.request({
							method: 'PUT',
							url: `${baseUrl}/api/profile/status/${encodeURIComponent(profileStatus)}`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							json: true,
						});
					}
				}

				// ==================== PING OPERATIONS ====================
				if (resource === 'ping' && operation === 'ping') {
					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/api/ping`,
						headers: {
							'x-api-key': credentials.apiKey as string,
						},
						json: true,
					});
				}

				// ==================== COMMUNICATION OPERATIONS ====================
				if (resource === 'communication') {
					if (operation === 'getAll') {
						// Get all individual parameters (similar to Journal)
						const qs: IDataObject = {};
						const pageSize = this.getNodeParameter('pageSize', i) as number;
						const page = this.getNodeParameter('page', i) as number;
						const resolveContacts = this.getNodeParameter('resolveContacts', i) as boolean;
						const showUsers = this.getNodeParameter('showUsers', i) as boolean;
						const origin = this.getNodeParameter('origin', i) as string;
						const state = this.getNodeParameter('state', i) as string;
						const type = this.getNodeParameter('type', i) as string;
						const from = this.getNodeParameter('from', i) as string;
						const to = this.getNodeParameter('to', i) as string;
						const phone = this.getNodeParameter('phone', i) as string;
						const email = this.getNodeParameter('email', i) as string;
						const businessNumber = this.getNodeParameter('businessNumber', i) as string;
						const isRead = this.getNodeParameter('isRead', i) as string;
						const groupId = this.getNodeParameter('groupId', i) as string;
						const userId = this.getNodeParameter('userId', i) as string;
						const vmBoxId = this.getNodeParameter('vmBoxId', i) as string;
						const wfState = this.getNodeParameter('wfState', i) as string;
						const searchProperty = this.getNodeParameter('searchProperty', i) as string;
						const searchText = this.getNodeParameter('searchText', i) as string;

						// Pagination
						if (pageSize) qs.pageSize = pageSize;
						if (page) qs.page = page;

						// Contact resolution
						if (resolveContacts !== undefined) qs.resolveContacts = resolveContacts;
						if (showUsers !== undefined) qs.showUsers = showUsers;

						// Filtering
						if (origin && origin !== 'All') qs.origin = origin;
						if (state && state !== 'All') qs.state = state;
						if (type && type !== 'All') qs.type = type;

						// Date filtering
						if (from) {
							const fromDate = new Date(from);
							qs.from = fromDate.toISOString();
						}
						if (to) {
							const toDate = new Date(to);
							qs.to = toDate.toISOString();
						}

						// Contact filtering
						if (phone) qs.phone = phone;
						if (email) qs.email = email;
						if (businessNumber) qs.businessNumber = businessNumber;

						// Voicemail filtering
						if (isRead !== undefined && isRead !== '') qs.isRead = isRead === 'true';

						// ID filtering
						if (groupId) qs.groupId = groupId;
						if (userId) qs.userId = userId;
						if (vmBoxId) qs.vmBoxId = vmBoxId;

						// Workflow state
						if (wfState && wfState !== 'All') qs.wfState = wfState;

						// Search
						if (searchProperty) qs.searchProperty = searchProperty;
						if (searchText) qs.searchText = searchText;

						responseData = await this.helpers.request({
							method: 'GET',
							url: `${baseUrl}/api/contactCenter/communications`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							qs,
							json: true,
						});
					}

					if (operation === 'addComment') {
						const requestId = this.getNodeParameter('requestId', i) as string;
						const comment = this.getNodeParameter('comment', i) as string;

						responseData = await this.helpers.request({
							method: 'POST',
							url: `${baseUrl}/api/contactCenter/communications/${requestId}/comment`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
								'Content-Type': 'text/plain',
							},
							body: comment,
							json: true,
						});
					}

					if (operation === 'deleteComment') {
						const requestId = this.getNodeParameter('requestId', i) as string;

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/contactCenter/communications/${requestId}/comment`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							json: true,
						});
					}

					if (operation === 'deleteVoicemails') {
						const requestIds = this.getNodeParameter('requestIds', i) as string;
						const removeText = this.getNodeParameter('removeText', i) as boolean;

						responseData = await this.helpers.request({
							method: 'DELETE',
							url: `${baseUrl}/api/contactCenter/communications/voicemails`,
							headers: {
								'Authorization': `Bearer ${accessToken}`,
								'x-api-key': credentials.apiKey as string,
							},
							qs: {
								requestIds,
								removeText,
							},
							json: true,
						});
					}
				}

				// ==================== INTERACTION OPERATIONS ====================
				if (resource === 'interaction' && operation === 'getAll') {
					const tab = this.getNodeParameter('tab', i) as string;
					const pageSize = this.getNodeParameter('pageSize', i) as number;
					const pageNumber = this.getNodeParameter('pageNumber', i) as number;
					const latest = this.getNodeParameter('latest', i) as string;
					const earliest = this.getNodeParameter('earliest', i) as string;

					const qs: IDataObject = {};

					if (tab) qs.tab = tab;
					if (pageSize) qs.pageSize = pageSize;
					if (pageNumber) qs.pageNumber = pageNumber;

					if (latest) {
						const latestDate = new Date(latest);
						qs.latest = latestDate.toISOString();
					}
					if (earliest) {
						const earliestDate = new Date(earliest);
						qs.earliest = earliestDate.toISOString();
					}

					responseData = await this.helpers.request({
						method: 'GET',
						url: `${baseUrl}/api/contactcenter/interactions`,
						headers: {
							'Authorization': `Bearer ${accessToken}`,
							'x-api-key': credentials.apiKey as string,
						},
						qs,
						json: true,
					});
				}

				if (responseData) {
					// Handle Journal, Call, and Communication responses (has special structure with requests array)
					if ((resource === 'journal' && operation === 'getAll') || 
						(resource === 'call' && operation === 'getAll') ||
						(resource === 'message' && operation === 'getAll') ||
						(resource === 'communication' && operation === 'getAll')) {
						// Returns: [{ currentPage: 1, requests: [...] }]
						if (Array.isArray(responseData) && responseData.length > 0 && responseData[0].requests) {
							const requests = responseData[0].requests as IDataObject[];
							requests.forEach((request: IDataObject) => {
								returnData.push({ 
									json: {
										...request,
										_pagination: {
											currentPage: responseData[0].currentPage,
										},
									},
								});
							});
						} else if (responseData.requests) {
							// Single object with requests array
							const requests = responseData.requests as IDataObject[];
							requests.forEach((request: IDataObject) => {
								returnData.push({ 
									json: {
										...request,
										_pagination: {
											currentPage: responseData.currentPage,
										},
									},
								});
							});
						} else {
							// Fallback: return as-is
							returnData.push({ json: responseData });
						}
					} else {
						// Handle standard array/object responses for other operations
					if (Array.isArray(responseData)) {
						responseData.forEach((item: IDataObject) => {
							returnData.push({ json: item });
						});
					} else {
						// Handle object response
						returnData.push({ json: responseData });
						}
					}
				}
			} catch (error: any) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: error.message } });
					continue;
				}
				throw new NodeOperationError(this.getNode(), error);
			}
		}

		return [returnData];
	}
}
