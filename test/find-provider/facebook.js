'use strict'

const test = require('ava')

const findProvider = require('../../src/find-provider')

const endpointOf = url => findProvider(url).oembedUrl.split('/').pop()

const ENDPOINTS = {
  oembed_video: [
    'https://www.facebook.com/facebook/videos/10153231379946729/',
    'https://www.facebook.com/video.php?v=10153231379946729',
    'https://www.facebook.com/watch/?v=10153231379946729',
    'https://www.facebook.com/watch?v=10153231379946729',
    'https://www.facebook.com/watch/?ref=saved&v=10153231379946729',
    'https://www.facebook.com/watch?ref=saved&v=10153231379946729',
    'https://www.facebook.com/reel/10153231379946729',
    'https://www.facebook.com/reel/10153231379946729?ref=saved',
    'https://facebook.com/watch/?v=10153231379946729'
  ],
  oembed_page: [
    'https://www.facebook.com/',
    'https://www.facebook.com/?ref=saved',
    'https://www.facebook.com/facebook',
    'https://www.facebook.com/watch/',
    'https://www.facebook.com/watch/?v=',
    'https://www.facebook.com/watch/?ref=saved&v=',
    'https://www.facebook.com/video.php?v=',
    'https://www.facebook.com/watch/?v=&ref=saved',
    'https://www.facebook.com/watch/?v=#comments',
    'https://www.facebook.com/watch/?av=1',
    'https://www.facebook.com/watch/?rev=1',
    'https://www.facebook.com/watch?rev=1',
    'https://www.facebook.com/watch/live/?v=10153231379946729',
    'https://www.facebook.com/reel/',
    'https://www.facebook.com/reel/?ref=saved',
    'https://www.facebook.com/reel/#comments',
    'https://www.facebook.com/watchmaker'
  ],
  oembed_post: [
    'https://www.facebook.com/alternate.de/photos/a.391014166661/10156375231596662'
  ]
}

for (const [endpoint, urls] of Object.entries(ENDPOINTS)) {
  for (const url of urls) {
    test(`${url} is embedded by ${endpoint}`, t => {
      t.is(endpointOf(url), endpoint)
    })
  }
}
