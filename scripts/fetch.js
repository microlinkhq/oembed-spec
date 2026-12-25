'use strict'

const got = require('got').default

module.exports = url => got(url).json()
