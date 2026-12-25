'use strict'

const { createServer } = require('http')
const test = require('ava')

const fetch = require('../scripts/fetch')
const { fetchProvider } = require('../src')

const serve = async (t, statusCode = 200) => {
  const requests = []
  const server = createServer((req, res) => {
    requests.push(req)
    res.statusCode = statusCode
    res.end('{"type":"rich"}')
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.teardown(() => server.close())
  const url = `http://127.0.0.1:${server.address().port}/oembed`
  const provider = { name: 'name', url: 'url', oembedUrl: url }
  return { provider, requests, url }
}

test('send oEmbed parameters and got options to the provider', async t => {
  const { provider, requests } = await serve(t)

  const output = await fetchProvider(
    provider,
    'http://example.com',
    { maxHeight: 75 },
    { headers: { 'x-custom': 'value' } }
  )

  t.deepEqual(output, {
    type: 'rich',
    provider_name: 'name',
    provider_url: 'url'
  })
  t.is(
    requests[0].url,
    '/oembed?format=json&url=http%3A%2F%2Fexample.com&maxheight=75'
  )
  t.is(requests[0].headers['x-custom'], 'value')
})

test('expose the status code of a failed request without retrying', async t => {
  const { provider, requests } = await serve(t, 503)

  const error = await t.throwsAsync(
    fetchProvider(provider, 'http://example.com', {}, { retry: { limit: 0 } })
  )

  t.is(error.code, 'ERR_NON_2XX_3XX_RESPONSE')
  t.is(error.response.statusCode, 503)
  t.is(requests.length, 1)
})

test('fetch the providers list as JSON', async t => {
  const { url } = await serve(t)

  t.deepEqual(await fetch(url), { type: 'rich' })
})
