'use strict'

const test = require('ava')

const findProvider = require('../../src/find-provider')

const { unsupportedUrls } = require('../helpers/urls')

unsupportedUrls.forEach((url, index) => {
  test(`case ${index} (${String(url)})`, t => {
    t.true(findProvider(url) === undefined)
  })
})

test('a reel without an id', t => {
  t.is(findProvider('https://www.instagram.com/reel/'), undefined)
})
