'use strict'

const test = require('ava')

const normalizeProviders = require('../../scripts/normalize')
const { providers } = require('../../src/providers.json')

const schemesAddedTo = oembedUrl =>
  normalizeProviders([
    {
      provider_name: 'Facebook',
      provider_url: 'https://www.facebook.com/',
      endpoints: [{ url: oembedUrl }]
    }
  ])[0].schemes

test('create a provider per every scheme', t => {
  t.snapshot(
    normalizeProviders([
      {
        provider_name: 'Facebook',
        provider_url: 'https://www.facebook.com/',
        endpoints: [
          {
            schemes: [
              'https://www.facebook.com/*/posts/*',
              'https://www.facebook.com/photos/*',
              'https://www.facebook.com/*/photos/*',
              'https://www.facebook.com/photo.php*',
              'https://www.facebook.com/photo.php',
              'https://www.facebook.com/*/activity/*',
              'https://www.facebook.com/permalink.php',
              'https://www.facebook.com/media/set?set=*',
              'https://www.facebook.com/questions/*',
              'https://www.facebook.com/notes/*/*/*'
            ],
            url: 'https://www.facebook.com/plugins/post/oembed.json',
            discovery: true
          },
          {
            schemes: [
              'https://www.facebook.com/*/videos/*',
              'https://www.facebook.com/video.php'
            ],
            url: 'https://www.facebook.com/plugins/video/oembed.json',
            discovery: true
          }
        ]
      }
    ])
  )
})

for (const version of ['v16.0', 'v27.0']) {
  test(`add the missing Facebook video schemes for ${version}`, t => {
    const added = schemesAddedTo(
      `https://graph.facebook.com/${version}/oembed_video`
    )
    const { schemes } = providers.find(({ oembedUrl }) =>
      oembedUrl.endsWith('/oembed_video')
    )

    t.true(added.length > 0)
    t.deepEqual(
      schemes.filter(([prefix]) => /\/(watch|reel)/.test(prefix)),
      added
    )
  })
}

for (const endpoint of ['oembed_post', 'oembed_page', 'instagram_oembed']) {
  test(`add no schemes to ${endpoint}`, t => {
    t.deepEqual(
      schemesAddedTo(`https://graph.facebook.com/v16.0/${endpoint}`),
      []
    )
  })
}
