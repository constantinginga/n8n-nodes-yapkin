import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

const courseDescription =
	'A course ID from Course: Get My Courses. Leave empty to use the course you are learning now.';

export class Yapkin implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Yapkin',
		name: 'yapkin',
		icon: {
			light: 'file:../../icons/yapkin.svg',
			dark: 'file:../../icons/yapkin.dark.svg',
		},
		group: ['output'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Save words and phrases to your Yapkin language flashcards',
		defaults: {
			name: 'Yapkin',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'yapkinApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.yapkin.app/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Course',
						value: 'course',
					},
					{
						name: 'Flashcard',
						value: 'flashcard',
					},
					{
						name: 'Meaning',
						value: 'meaning',
					},
				],
				default: 'flashcard',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['flashcard'] } },
				options: [
					{
						name: 'Count Due',
						value: 'countDue',
						action: 'Count due flashcards',
						description: 'Count the flashcards that are due to review now',
						routing: { request: { method: 'GET', url: '/flashcards/due' } },
					},
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get many flashcards',
						description: 'List your flashcards, soonest due first',
						routing: {
							request: { method: 'GET', url: '/flashcards' },
							output: {
								postReceive: [{ type: 'rootProperty', properties: { property: 'cards' } }],
							},
						},
					},
					{
						name: 'Save',
						value: 'save',
						action: 'Save a flashcard',
						description: 'Save a word or phrase with its meaning',
						routing: { request: { method: 'POST', url: '/flashcards' } },
					},
				],
				default: 'save',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['meaning'] } },
				options: [
					{
						name: 'Suggest',
						value: 'suggest',
						action: 'Suggest a meaning',
						description: 'Get a short English meaning for a word or phrase',
						routing: { request: { method: 'POST', url: '/meanings' } },
					},
				],
				default: 'suggest',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['course'] } },
				options: [
					{
						name: 'Get My Courses',
						value: 'getMe',
						action: 'Get my courses',
						description: 'Get the course you are learning now and every course you can use',
						routing: { request: { method: 'GET', url: '/me' } },
					},
				],
				default: 'getMe',
			},
			{
				displayName: 'Word or Phrase',
				name: 'text',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'e.g. ¿Me trae la cuenta, por favor?',
				description: 'In the language you are learning, up to 80 characters',
				displayOptions: { show: { resource: ['flashcard'], operation: ['save'] } },
				routing: { send: { type: 'body', property: 'text' } },
			},
			{
				displayName: 'Meaning',
				name: 'meaning',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'e.g. Could you bring me the bill, please?',
				description: 'What it means, in English, up to 120 characters',
				displayOptions: { show: { resource: ['flashcard'], operation: ['save'] } },
				routing: { send: { type: 'body', property: 'meaning' } },
			},
			{
				displayName: 'Word or Phrase',
				name: 'text',
				type: 'string',
				required: true,
				default: '',
				description: 'In the language you are learning, up to 80 characters',
				displayOptions: { show: { resource: ['meaning'], operation: ['suggest'] } },
				routing: { send: { type: 'body', property: 'text' } },
			},
			{
				displayName: 'Return All',
				name: 'returnAll',
				type: 'boolean',
				default: false,
				description: 'Whether to return all results or only up to a given limit',
				displayOptions: { show: { resource: ['flashcard'], operation: ['getAll'] } },
				routing: {
					send: {
						paginate: '={{ $value }}',
					},
					operations: {
						pagination: {
							type: 'generic',
							properties: {
								continue: '={{ !!$response.body.nextCursor }}',
								request: {
									qs: {
										cursor: '={{ $response.body.nextCursor }}',
										limit: 100,
									},
								},
							},
						},
					},
				},
			},
			{
				displayName: 'Limit',
				name: 'limit',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 100 },
				default: 50,
				description: 'Max number of results to return',
				displayOptions: {
					show: { resource: ['flashcard'], operation: ['getAll'], returnAll: [false] },
				},
				routing: { send: { type: 'query', property: 'limit' } },
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: { show: { resource: ['flashcard'], operation: ['save'] } },
				options: [
					{
						displayName: 'Course',
						name: 'course',
						type: 'string',
						default: '',
						description: courseDescription,
						routing: { send: { type: 'body', property: 'course' } },
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: { show: { resource: ['meaning'], operation: ['suggest'] } },
				options: [
					{
						displayName: 'Context',
						name: 'context',
						type: 'string',
						default: '',
						description: 'The sentence the word or phrase came from, up to 400 characters',
						routing: { send: { type: 'body', property: 'context' } },
					},
					{
						displayName: 'Course',
						name: 'course',
						type: 'string',
						default: '',
						description: courseDescription,
						routing: { send: { type: 'body', property: 'course' } },
					},
				],
			},
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: { show: { resource: ['flashcard'], operation: ['getAll', 'countDue'] } },
				options: [
					{
						displayName: 'Course',
						name: 'course',
						type: 'string',
						default: '',
						description: courseDescription,
						routing: { send: { type: 'query', property: 'course' } },
					},
				],
			},
		],
	};
}
