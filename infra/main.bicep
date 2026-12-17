targetScope = 'subscription'

param resourceGroupName string = 'rg-workshop-mindmap-prod-74da'
param staticSiteName string = 'swa-workshop-mindmap-prod-74da'
param location string = 'westeurope'
param environmentName string = 'workshop-mindmap-prod-74da'
param sessionId string
param deployedBy string
param createdAt string

var tags = {
  'app-onboard-skill': 'true'
  'app-onboard-session-id': sessionId
  'created-at': createdAt
  environment: environmentName
  'deployed-by': deployedBy
}

resource rg 'Microsoft.Resources/resourceGroups@2026-06-01' = {
  name: resourceGroupName
  location: location
  tags: tags
}

module site './static-site.bicep' = {
  name: 'workshop-mindmap-static-site'
  scope: rg
  params: {
    name: staticSiteName
    location: location
    tags: tags
  }
}

output resourceGroupId string = rg.id
output staticSiteId string = site.outputs.id
output hostname string = site.outputs.hostname
