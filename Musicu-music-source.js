/*!
 * @name m.yuafeng.cn 音乐源
 * @description 由 m.yuafeng.cn 自动生成，已内置 API Key（mk_de79158），请勿外传
 * @version 1.0.0
 * @generateTime 2026-11-09 00:51
 * 支持平台：QQ音乐 / 网易云音乐 / 酷我音乐 / 酷狗音乐 / 咪咕音乐
 */
'use strict'
const { EVENT_NAMES, on, send, request } = globalThis.lx
const API_BASE = 'https://m.yuafeng.cn'
const API_KEY = ''
const CACHE_TTL = 1000 * 60 * 20
const TIMEOUT = 10000
// 取不到目标音质时最多尝试的档位数（含目标档位本身）
const MAX_ATTEMPTS = 3

// 落雪音源标识 -> 本站接口平台
const SOURCE_MAP = {
  tx: 'qq',
  wy: 'wy',
  kw: 'kw',
  kg: 'kg',
  mg: 'mg'
}

// 落雪音质 -> 本站接口 type 参数
const QUALITY_MAP = {
  tx: { '128k': '9', '192k': '2', '320k': '10', flac: '12', flac24bit: '14', hires: '13', atmos: '15', atmos_plus: '16', master: '14' },
  wy: { '128k': 'standard', '320k': 'exhigh', flac: 'lossless', flac24bit: 'hires', hires: 'hires', atmos: 'dolby', master: 'jymaster' },
  kw: { '128k': '128kmp3', '192k': '192kogg', '320k': '320kmp3', flac: '2000kflac', flac24bit: '4000kflac', hires: '4000kflac', master: '4000kflac' },
  kg: { '128k': '128', '320k': '320', flac: 'flac', flac24bit: 'hires', hires: 'hires', atmos: 'hires', master: 'hires' },
  mg: { '128k': '128k', '320k': '320k', flac: 'flac', flac24bit: 'flac24bit', hires: 'hires', atmos: 'atmos', master: 'atmos' }
}

const QUALITYS = {
  tx: ['128k', '192k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus', 'master'],
  wy: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  kw: ['128k', '192k', '320k', 'flac', 'flac24bit', 'hires', 'master'],
  kg: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master'],
  mg: ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'master']
}

// 各平台歌曲 ID 在落雪 musicInfo 中的字段
const ID_FIELDS = {
  tx: ['songmid', 'mid'],
  wy: ['songmid', 'id'],
  kw: ['songmid', 'id'],
  kg: ['hash'],
  mg: ['songmid', 'id']
}

const SOURCE_NAMES = {
  tx: 'QQ音乐',
  wy: '网易云音乐',
  kw: '酷我音乐',
  kg: '酷狗音乐',
  mg: '咪咕音乐'
}

const cache = new Map()

function getCached (key) {
  const item = cache.get(key)
  if (!item) return null
  if (Date.now() > item.expire) {
    cache.delete(key)
    return null
  }
  return item.url
}

function setCached (key, url) {
  cache.set(key, { url, expire: Date.now() + CACHE_TTL })
}

function httpGet (url, timeout) {
  return new Promise((resolve, reject) => {
    request(url, { method: 'GET', timeout: timeout || TIMEOUT }, (err, resp) => {
      if (err) {
        reject(new Error('请求失败: ' + (err.message || err)))
        return
      }
      resolve(resp)
    })
  })
}

function pickSongId (source, musicInfo) {
  const fields = ID_FIELDS[source] || []
  for (let i = 0; i < fields.length; i++) {
    const value = musicInfo ? musicInfo[fields[i]] : ''
    if (value) return String(value)
  }
  return ''
}

// 按单个音质档位请求一次播放地址
async function fetchMusicUrl (platform, songId, type) {
  const params = ['select=play', 'key=' + encodeURIComponent(API_KEY)]
  if (platform === 'qq') {
    params.push('mid=' + encodeURIComponent(songId))
  } else if (platform === 'kg') {
    params.push('hash=' + encodeURIComponent(songId))
  } else {
    params.push('id=' + encodeURIComponent(songId))
  }
  if (type) params.push('type=' + encodeURIComponent(type))

  const url = API_BASE + '/api/music/' + platform + '?' + params.join('&')
  const resp = await httpGet(url)
  let body = resp ? resp.body : null
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch (e) {
      throw new Error('接口返回非 JSON: ' + String(resp.body).slice(0, 200))
    }
  }
  if (!body) throw new Error('接口无返回内容')
  if (Number(body.code) !== 0) throw new Error(body.msg || ('接口错误 code=' + body.code))

  const musicUrl = body.data ? body.data.music : ''
  if (!musicUrl) throw new Error('接口未返回播放地址')
  return musicUrl
}

// 取目标音质及以下更低的档位，按 type 去重，供失败时逐级降级
function buildAttempts (source, quality) {
  const list = QUALITYS[source] || []
  const map = QUALITY_MAP[source] || {}
  const start = list.indexOf(quality)
  if (start === -1) return [{ quality: quality, type: map[quality] }]

  const attempts = []
  const seenTypes = {}
  for (let i = start; i >= 0; i--) {
    const q = list[i]
    const type = map[q]
    if (!type || seenTypes[type]) continue
    seenTypes[type] = true
    attempts.push({ quality: q, type: type })
    if (attempts.length >= MAX_ATTEMPTS) break
  }
  return attempts
}

async function getMusicUrl (source, musicInfo, quality) {
  const platform = SOURCE_MAP[source]
  if (!platform) throw new Error('不支持的平台: ' + source)

  const songId = pickSongId(source, musicInfo)
  if (!songId) throw new Error('未找到歌曲 ID')

  const cacheKey = source + '_' + songId + '_' + quality
  const cached = getCached(cacheKey)
  if (cached) return cached

  const attempts = buildAttempts(source, quality)
  const errors = []
  for (let i = 0; i < attempts.length; i++) {
    const item = attempts[i]
    try {
      const musicUrl = await fetchMusicUrl(platform, songId, item.type)
      setCached(cacheKey, musicUrl)
      setCached(source + '_' + songId + '_' + item.quality, musicUrl)
      return musicUrl
    } catch (e) {
      errors.push(item.quality + ': ' + ((e && e.message) || e))
    }
  }

  // 降级到最低档仍失败则放弃，由落雪自行切到下一首
  throw new Error('音质获取失败（已尝试 ' + attempts.length + ' 档）: ' + errors.join('；'))
}

on(EVENT_NAMES.request, ({ action, source, info }) => {
  if (action !== 'musicUrl') return Promise.reject('不支持的 action: ' + action)
  return getMusicUrl(source, info.musicInfo, info.type)
})

const sources = {}
Object.keys(SOURCE_MAP).forEach((key) => {
  sources[key] = {
    name: SOURCE_NAMES[key] || key,
    type: 'music',
    actions: ['musicUrl'],
    qualitys: QUALITYS[key]
  }
})

send(EVENT_NAMES.inited, {
  openDevTools: false,
  sources,
  status: true,
  maxLimit: 5,
  timeout: TIMEOUT
})
