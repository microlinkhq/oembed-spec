'use strict'

const { getDomainWithoutSuffix } = require('tldts')

// Schemes the endpoint embeds that https://oembed.com/providers.json leaves out.
const MISSING_SCHEMES = {
  'https://graph.facebook.com/v16.0/oembed_video': [
    'https://www.facebook.com/watch?*v=*',
    'https://www.facebook.com/watch/?*v=*',
    'https://www.facebook.com/watch/live/?*v=*',
    'https://www.facebook.com/reel/*'
  ]
}

module.exports = providers =>
  providers.reduce((acc, item) => {
    const { provider_name: name, provider_url: url, endpoints } = item

    endpoints.forEach(endpoint => {
      const { schemes = [], url: oembedUrl } = endpoint

      acc.push({
        schemes: [...schemes, ...(MISSING_SCHEMES[oembedUrl] ?? [])].map(
          scheme => scheme.toLowerCase().split(/[*]/g)
        ),
        name,
        url,
        domainWithoutSuffixOfUrl: getDomainWithoutSuffix(url),
        oembedUrl,
        domainWithoutSuffixOfOembedUrl: getDomainWithoutSuffix(oembedUrl)
      })
    })

    return acc
  }, [])
