import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class YapkinApi implements ICredentialType {
	name = 'yapkinApi';

	displayName = 'Yapkin API';

	icon: Icon = {
		light: 'file:../icons/yapkin.svg',
		dark: 'file:../icons/yapkin.dark.svg',
	};

	documentationUrl = 'https://yapkin.app/developers';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			placeholder: 'yk_live_...',
			description:
				'Make a key in the Yapkin app or at https://learn.yapkin.app under Settings, then API keys. Keys start with yk_live_.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.yapkin.app/v1',
			url: '/me',
			method: 'GET',
		},
	};
}
