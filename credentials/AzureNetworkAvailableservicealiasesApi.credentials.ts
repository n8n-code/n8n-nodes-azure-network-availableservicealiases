import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkAvailableservicealiasesApi implements ICredentialType {
        name = 'N8nDevAzureNetworkAvailableservicealiasesApi';

        displayName = 'Azure Network Availableservicealiases API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkAvailableservicealiases/azure-network-availableservicealiases.png', dark: 'file:../nodes/AzureNetworkAvailableservicealiases/azure-network-availableservicealiases.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Availableservicealiases API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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


}
