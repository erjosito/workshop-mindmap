param name string
param location string
param tags object

resource site 'Microsoft.Web/staticSites@2025-05-01' = {
  name: name
  location: location
  tags: tags
  sku: {
    name: 'Free'
    tier: 'Free'
  }
  properties: {}
}

output id string = site.id
output hostname string = site.properties.defaultHostname
