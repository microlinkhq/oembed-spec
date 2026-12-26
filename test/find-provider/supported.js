'use strict'

const test = require('ava')

const findProvider = require('../../src/find-provider')

const { supportedUrls } = require('../helpers/urls')

supportedUrls.forEach(([url]) => {
  const baseUrl = url.replace(/^\/\/|^https?:\/\/(?:www\.)?/, '')

  const variationsUrls = [
    `http://${baseUrl}`,
    `https://${baseUrl}`,
    `http://www.${baseUrl}`,
    `https://www.${baseUrl}`
  ]

  variationsUrls.forEach(url => {
    test(url, t => {
      t.true(findProvider(url) !== undefined)
    })
  })
})

test('suffix variation', t => {
  const url = 'https://gloria.pro/video/FRqEWoz7GfGt1pfhD4krcgyqC'
  t.true(findProvider(url) !== undefined)
})

test('case insensitive', t => {
  const url = 'https://Youtu.BE/I8u2NdWuaYs'
  t.true(findProvider(url) !== undefined)
})

test('an id that ends with an equals sign', t => {
  const url = 'https://www.facebook.com/video.php?v=abc='
  t.true(findProvider(url).oembedUrl.endsWith('/oembed_video'))
})

test('a wildcard that stands for nothing', t => {
  const url = 'https://bondbyisin.com/swap-curves'
  t.is(findProvider(url).name, 'BondByIsin')
})

test('a value that starts with a question mark', t => {
  const url = 'http://mathembed.com/latex?inputtext=?'
  t.is(findProvider(url).name, 'MathEmbed')
})
