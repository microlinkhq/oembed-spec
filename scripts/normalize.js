'use strict'

const { getDomainWithoutSuffix } = require('tldts')

const RE_FACEBOOK_VIDEO_ENDPOINT =
  /^https:\/\/graph\.facebook\.com\/v[\d.]+\/oembed_video$/

// Embedded by the endpoint, but not listed at https://oembed.com/providers.json.
const FACEBOOK_VIDEO_SCHEMES = [
  'https://www.facebook.com/watch?v=*',
  'https://www.facebook.com/watch?*&v=*',
  'https://www.facebook.com/watch/?v=*',
  'https://www.facebook.com/watch/?*&v=*',
  'https://www.facebook.com/reel/*'
]

const missingSchemes = oembedUrl =>
  RE_FACEBOOK_VIDEO_ENDPOINT.test(oembedUrl) ? FACEBOOK_VIDEO_SCHEMES : []

module.exports = providers =>
  providers.reduce((acc, item) => {
    const { provider_name: name, provider_url: url, endpoints } = item

    endpoints.forEach(endpoint => {
      const { schemes = [], url: oembedUrl } = endpoint

      acc.push({
        schemes: [...schemes, ...missingSchemes(oembedUrl)].map(scheme =>
          scheme.toLowerCase().split(/[*]/g)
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
