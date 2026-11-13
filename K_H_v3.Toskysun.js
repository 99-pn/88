/**
 * @name K×H测试·铃响奈可
 * @version 3.0
 * @author HYW & Koneko & Toskysun
 * @restoredBy Toskysun
 * @description 曲终云淡去，铃响奈可来。—— 最终版·超稳定。多源聚合音源，五平台全覆盖。此后更新移步 Koneko（小奈可）
 **/
 "use strict";

const {
  EVENT_NAMES: EVENT_NAMES,
  request: lxRequest,
  on: lxOn,
  send: lxSend,
  env: lxEnv,
  version: lxVersion
} = globalThis.lx;
const BASE64_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const encodeMaskedValue = input => {
  try {
    let bytes = "";
    for (let index = 0; index < input.length; index++) {
      const code = input.charCodeAt(index);
      if (code < 128) bytes += String.fromCharCode(code);else {
        if (code < 2048) {
          bytes += String.fromCharCode(192 | code >> 6);
          bytes += String.fromCharCode(128 | code & 63);
        } else {
          bytes += String.fromCharCode(224 | code >> 12);
          bytes += String.fromCharCode(128 | code >> 6 & 63);
          bytes += String.fromCharCode(128 | code & 63);
        }
      }
    }
    let base64 = "";
    for (let index = 0; index < bytes.length; index += 3) {
      const b0 = bytes.charCodeAt(index);
      const b1 = index + 1 < bytes.length ? bytes.charCodeAt(index + 1) : 0;
      const b2 = index + 2 < bytes.length ? bytes.charCodeAt(index + 2) : 0;
      base64 += BASE64_ALPHABET[b0 >> 2];
      base64 += BASE64_ALPHABET[(b0 & 3) << 4 | b1 >> 4];
      base64 += index + 1 < bytes.length ? BASE64_ALPHABET[(b1 & 15) << 2 | b2 >> 6] : "=";
      base64 += index + 2 < bytes.length ? BASE64_ALPHABET[b2 & 63] : "=";
    }
    return base64.split("").reverse().join("");
  } catch (error) {
    return input;
  }
};
const CONFIG = {
  yuafeng_apikey: "ak_d6c2d3eef8b8d16ac34b1fc38f6bfc198d8c2e6c25f38165",
  netease_music_u: ""
};
const miguHeaders = {
  Koneko: "Iloveyou",
  ynx: "Iloveyou",
  des: "2026IloveyouIwant99It'sSOOOOOspecial",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
};
const API = {
  "localQQ": {
    "base": "http://171.80.3.149:3035",
    "enabled": true
  },
  "localWy": {
    "base": "http://171.80.3.149:3036",
    "enabled": true
  },
  "miguLocal": {
    "base": "http://171.80.3.149:3037",
    "enabled": true,
    "token": "KonekoIloveyou@2026.....99-_",
    "headers": miguHeaders
  },
  "ffapi": {
    "base": "https://ffapi.cn/int/v2",
    "enabled": true
  },
  "yaohu": {
    "base": "https://api.yaohud.cn/api/music",
    "key": "nvgKtvzw7CFSNFrDhA6",
    "enabled": true
  },
  "nianxinWy": {
    "url": "https://mcp.nianxinxz.com/share/ceshi/wy.php",
    "enabled": true
  },
  "nianxinKw": {
    "url": "https://mcp.nianxinxz.com/share/ceshi/kw.php",
    "enabled": true
  },
  "bugpk": {
    "url": "https://api.bugpk.com/api/163_music",
    "enabled": true
  },
  "nianxin": {
    "url": "https://mcp.nianxinxz.com/share/ceshi/kg.php",
    "enabled": true
  },
  "suyinQQ": {
    "base": "https://oiapi.net/api/QQ_Music",
    "key": "oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575",
    "enabled": true
  },
  "suyinWy": {
    "base": "https://oiapi.net/api/Music_163",
    "key": "oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575",
    "enabled": true
  },
  "suyinKw": {
    "base": "https://oiapi.net/api/Kuwo",
    "key": "oiapi-ef6133b7-ac2f-dc7d-878c-d3e207a82575",
    "enabled": true
  },
  "cyapi": {
    "qq": "https://cyapi.top/API/qq_music.php",
    "wy": "https://cyapi.top/API/netease.php",
    "kg": "https://cyapi.top/API/kugou_music.php",
    "key": "7f5aef51ef1dffa24195d0f8cfc4a167cc355a5f98007bae08da36299b176f5b",
    "enabled": true
  },
  "yuningxi": {
    "base": "https://api-v2.yuafeng.cn",
    "key": "eb37aa436915f9a8251763be8e6aa0e1ecdfc4480b3869f00a54ebcfa9322873",
    "enabled": true
  },
  "fish": {
    "base": "https://m-api.ceseet.me",
    "enabled": true
  },
  "hywmusic": {
    "base": "https://music.bxa241d4.shop",
    "enabled": true
  },
  "yaohuMg": {
    "base": "https://api.xcvts.cn/api/music/migu",
    "enabled": true
  },
  "yunmge": {
    "url": "https://api.yunmge.com/api/song_kuwo",
    "token": "api-233253f5566ff0397b70af8b8135ae78256ae815",
    "enabled": true
  },
  "neteaseCookie": "MUSIC_U=00C58A231AE6C9842E0BB7A097282F2AE2F858369A0117CF4C8DACEF758A96BB7EFA4A9D353CDEEFFD1DADC53FCC71AE46F2CFA25C00C2759CBCBD23D969346EB25C568224E19E65A19371846E9097BA8743EE7EB42F6FE90580FDBB865A5FD28B66DD905EA7829DADB3DC4ED590969A96EA481C2F0EFA2B896A259F87B2A33A409A4D40227E0C2A10B11D417803364FAFF1A833DF2992FF67A6EE6D5D11B1AEAA397F40CA1B11E8A7E52EFEBC096A2B57BEFB0053B12DF81AB1A31CD4DFFC030E963770DCC072580F83E9D40B5439A44B4BAA11F46949741FA357986484D94BB02E339A1C964F84036E9A0D4085A4EC4DE039353AF8B88944E0F8B906ABE3C7B8701E75F3BCE338A027D29F5AF12DC5329A81CDB6CAC893C1D5D17DA5FC84517A30EADD7281BDE6089F717C7B76E4270B4E630097E53B5D29A1D47AAB7EA9F2817FB0E73FBF996673BA5619EDCC49923046CDC2F466F5850FFB836511C1F254EF945B7443247CE8EAA7E99DE6ACA50CF57561262CD95F852270ED88594F44BE1EC57E621D02141DFB8C0898F11765B6FD",
  "yuafeng": {
    "url": "https://v.yuafeng.cn/api/kgmusic",
    "apikey": CONFIG.yuafeng_apikey || "",
    "clientid": "KM20260809C1B8F43A9CE47ADF",
    "enabled": !!CONFIG.yuafeng_apikey
  },
  "ygking": {
    "url": "https://api.ygking.top/api/song/url",
    "enabled": true
  },
  "xinghai": {
    "url": "https://yy.zddyr.top/lx/api/",
    "enabled": true
  },
  "kuwoAnti": {
    "url": "http://antiserver.kuwo.cn/anti.s",
    "enabled": true
  },
  "qqExploit": {
    "key": "Q_H_L_63k3NCcv0D3f3NhmFmOh0o56XpkV-70bukulElmCBfFmZA_c_XECpNNwc057gGcq8XqzBERGIwq5spcxIoZaCRRWvrviZfQ",
    "uin": "3676299814",
    "enabled": true
  }
};
const resolveKuwoOfficial = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("kuwoAnti: no id");
  const rid = String(songId).startsWith("MUSIC_") ? String(songId) : "MUSIC_" + String(songId);
  logger.d("酷我官方anti请求:", rid, quality);
  const result = await httpGet(API.kuwoAnti.url, {
    "type": "convert_url3",
    "rid": rid,
    "format": "mp3"
  }, 8000);
  if (result && result.code === 200 && result.url) {
    if (result.url.includes("/lx/")) throw new Error("kuwoAnti: VIP试听片段，跳过");
    if (await validateAudioSize(result.url)) {
      logger.d("酷我官方anti成功:", quality);
      return result.url;
    }
    throw new Error("kuwoAnti: 直链校验失败");
  }
  throw new Error("kuwoAnti fail: code=" + (result?.["code"] ?? "null"));
};
const SCRIPT_NAME = "K×H测试·铃响奈可";
const SCRIPT_VERSION = "3.0·终章（最终版·超稳定）";
const SCRIPT_DESCRIPTION = "曲终云淡去，铃响奈可来。—— 最终版·超稳定。五平台全覆盖。此后更新移步 Koneko（小奈可）";
const DOWNLOAD_TYPE = "测试";
const SUPPORTED_SOURCES = ["wy", "tx", "kw", "kg", "mg"];
const SOURCE_NAMES = {
  wy: "网易云音乐",
  tx: "QQ音乐",
  kw: "酷我音乐",
  kg: "酷狗音乐",
  mg: "咪咕音乐"
};
const qualityAliases = {
  "128k": "128",
  "192k": "192",
  "320k": "320",
  flac: "flac",
  flac24bit: "flac24bit",
  hires: "hires",
  atmos: "atmos",
  atmos_plus: "atmos_plus",
  master: "master"
};
const QUALITY_FALLBACKS = {
  master: ["master", "hires", "flac24bit", "flac", "320k", "128k"],
  hires: ["hires", "flac24bit", "flac", "320k", "128k"],
  flac24bit: ["flac24bit", "flac", "320k", "128k"],
  flac: ["flac", "320k", "128k"],
  atmos: ["atmos", "master", "flac", "320k", "128k"],
  atmos_plus: ["atmos_plus", "atmos", "master", "flac", "320k", "128k"],
  "320k": ["320k", "192k", "128k"],
  "192k": ["192k", "320k", "128k"],
  "128k": ["128k"]
};
const qqQualitySupport = {
  supported: ["128k", "320k", "flac", "hires", "master", "atmos", "atmos_plus"],
  note: "QQ专属支持全音质"
};
const neteaseQualitySupport = {
  supported: ["128k", "320k", "flac", "hires", "master"],
  note: "本地API/星海/念心/cyapi 多通道"
};
const kuwoQualitySupport = {
  supported: ["128k", "320k", "flac", "hires"],
  note: "妖狐搜索返回无损"
};
const kugouQualitySupport = {
  supported: ["128k", "320k", "flac"],
  note: "妖狐搜索返回无损"
};
const miguQualitySupport = {
  supported: ["128k", "320k", "flac"],
  note: "本地API: PQ/HQ/SQ"
};
const QUALITY_SUPPORT = {
  tx: qqQualitySupport,
  wy: neteaseQualitySupport,
  kw: kuwoQualitySupport,
  kg: kugouQualitySupport,
  mg: miguQualitySupport
};
const maskSensitiveText = text => {
  if (!text) return text;
  let masked = String(text);
  masked = masked.replace(/([?&](?:key|apikey|api_key|token|access_token|qm_keyst|qqmusic_key|psrf_qqaccess_token|contentId|copyrightId|songId|songmid)=)([^&\s"'<>]+)/gi, (match, group1, group2) => group1 + "<<E:" + encodeMaskedValue(group2) + ">>");
  masked = masked.replace(/(\d{1,3}\.\d{1,3})\.(\d{1,3}\.\d{1,3})(:\d+)?/g, (match, group1, group2, group3) => group1 + ".<<E:" + encodeMaskedValue(group2) + ">>" + (group3 || ""));
  masked = masked.replace(/(https?:\/\/[^/]+\/)([^\s"'<>]{15,})/g, (match, group1, group2) => group2.includes("<<E:") ? match : group1 + "<<E:" + encodeMaskedValue(group2) + ">>");
  masked = masked.replace(/(contentId[=:]\s?)(\d+)/gi, (match, group1, group2) => group1 + "<<E:" + encodeMaskedValue(group2) + ">>");
  masked = masked.replace(/(copyrightId[=:]\s?)(\d+)/gi, (match, group1, group2) => group1 + "<<E:" + encodeMaskedValue(group2) + ">>");
  masked = masked.replace(/(qm_keyst=)([^;\s<>]+)/gi, (match, group1, group2) => group1 + "<<E:" + encodeMaskedValue(group2) + ">>");
  masked = masked.replace(/(uin=o)(\d+)/gi, (match, group1, group2) => group1 + "<<E:" + encodeMaskedValue(group2) + ">>");
  masked = masked.replace(/(purl[=:]\s?)([^\s"'<>]{10,})/gi, (match, group1, group2) => group1 + "<<E:" + encodeMaskedValue(group2) + ">>");
  return masked;
};
const maskLogArguments = args => args.map(value => {
  if (typeof value === "string") return maskSensitiveText(value);
  if (typeof value === "object") {
    try {
      return maskSensitiveText(JSON.stringify(value));
    } catch (error) {
      return "[obj]";
    }
  }
  return value;
});
const LOG_PREFIX = "[K×H测试·铃响奈可]";
const logger = {
  "i": (...value) => {
    try {
      console.log(LOG_PREFIX, ...maskLogArguments(value));
    } catch (error) {}
  },
  "e": (...value) => {
    try {
      console.error("[K×H测试·铃响奈可] ERR", ...maskLogArguments(value));
    } catch (error) {}
  },
  "w": (...value) => {
    try {
      console.warn("[K×H测试·铃响奈可] WARN", ...maskLogArguments(value));
    } catch (error) {}
  },
  "d": (...value) => {
    try {
      console.debug("[K×H测试·铃响奈可] DBG", ...maskLogArguments(value));
    } catch (error) {}
  },
  "t": (level, ...args) => {
    try {
      const timestamp = new Date().toISOString().substring(11, 19);
      const logFn = level === "e" ? console.error : level === "w" ? console.warn : console.log;
      logFn("[K×H测试·铃响奈可 " + timestamp + "]", ...maskLogArguments(args));
    } catch (error) {}
  }
};
const REQUEST_TIMEOUT = 4000;
const httpRequest = (url, options = {}) => new Promise((resolve, reject) => {
  const baseHeaders = {
    "X-Client-Software": "lx"
  };
  const defaults = {
    method: "GET",
    timeout: REQUEST_TIMEOUT,
    headers: baseHeaders
  };
  const requestOptions = {
    ...defaults,
    ...options
  };
  logger.d("HTTP", requestOptions.method, url.substring(0, 120));
  lxRequest(url, requestOptions, (error, response) => {
    if (error) {
      logger.d("HTTP错误:", error.message || error);
      return reject(new Error("请求错误: " + (error.message || error)));
    }
    let body = response?.["body"];
    if (typeof body === "string") {
      const text = body.trim();
      if (text.startsWith("{") || text.startsWith("[")) {
        try {
          body = JSON.parse(text);
        } catch (error) {}
      }
    }
    resolve({
      statusCode: response?.["statusCode"] ?? 0,
      headers: response?.["headers"] || {},
      body: body
    });
  });
});
const isValidResponse = response => {
  if (!response || response.statusCode >= 400) return false;
  const body = response.body;
  if (!body) return false;
  if (typeof body === "object") return true;
  if (typeof body === "string") {
    const normalizedBody = body.trim().toLowerCase();
    if (normalizedBody.startsWith("<!doctype") || normalizedBody.startsWith("<html")) return false;
    if (normalizedBody.includes("cloudflare") && normalizedBody.includes("challenge")) return false;
    if (normalizedBody.includes("just a moment")) return false;
  }
  return true;
};
const fetchJSON = async (url, options = {}) => {
  const response = await httpRequest(url, options);
  if (!isValidResponse(response)) {
    throw new Error("HTTP " + response.statusCode + ": " + maskSensitiveText(url).substring(0, 60));
  }
  let body = response.body;
  if (typeof body === "string") {
    const text = body.trim();
    try {
      body = JSON.parse(text);
    } catch (error) {
      throw new Error("JSON解析失败: " + maskSensitiveText(text).substring(0, 100));
    }
  }
  return body;
};
const httpGet = async (url, params = {}, timeout = REQUEST_TIMEOUT, headers = {}) => {
  const query = Object.keys(params).filter(name => params[name] !== undefined && params[name] !== null).map(name => encodeURIComponent(name) + "=" + encodeURIComponent(params[name])).join("&");
  const separator = url.includes("?") ? "&" : "?";
  const requestUrl = url + (query ? separator + query : "");
  return fetchJSON(requestUrl, {
    "method": "GET",
    "timeout": timeout,
    "headers": headers
  });
};
const getSongId = musicInfo => {
  if (!musicInfo || typeof musicInfo !== "object") return "";
  const source = musicInfo.source || "";
  let songId = "";
  switch (source) {
    case "kg":
      songId = musicInfo.hash || musicInfo.FileHash || musicInfo.fileHash || musicInfo.songmid || musicInfo.songId || musicInfo.id || "";
      break;
    case "tx":
      songId = musicInfo.songmid || musicInfo.songId || musicInfo.strMediaMid || musicInfo.mid || musicInfo.id || "";
      break;
    case "wy":
      songId = musicInfo.songmid || musicInfo.songId || musicInfo.id || "";
      break;
    case "kw":
      songId = musicInfo.songmid || musicInfo.rid || musicInfo.songId || musicInfo.musicId || musicInfo.id || "";
      break;
    case "mg":
      songId = musicInfo.copyrightId || musicInfo.copyrightid || musicInfo.songmid || musicInfo.songId || musicInfo.id || "";
      break;
    default:
      songId = musicInfo.songmid || musicInfo.songId || musicInfo.hash || musicInfo.rid || musicInfo.musicId || musicInfo.copyrightId || musicInfo.songid || musicInfo.mid || musicInfo.strMediaMid || musicInfo.FileHash || musicInfo.fileHash || musicInfo.copyrightid || "";
  }
  return songId ? String(songId) : "";
};
const isValidAudioUrl = url => {
  if (!url || typeof url !== "string") return false;
  if (!url.startsWith("http://") && !url.startsWith("https://")) return false;
  if (url.includes("404") && url.length < 50) return false;
  const lowercasedUrl = url.toLowerCase();
  if (lowercasedUrl.includes("music.163.com/song/media/outer")) return false;
  const items = [".mp3", ".flac", ".m4a", ".ogg", ".wav", "music.126.net", "qqmusic", "kuwo.cn", "kugou.com", "migu", "music", "nianxinxz.com"];
  return items.some(marker => lowercasedUrl.includes(marker));
};
const validateAudioSize = async (url, minimumBytes = 500000) => {
  try {
    const response = await httpRequest(url, {
      "method": "GET",
      "timeout": 3000,
      "headers": {
        "Range": "bytes=0-1"
      }
    });
    if (!response || response.statusCode >= 400) return false;
    const headers = response.headers || {};
    const contentRange = String(headers["content-range"] || headers["Content-Range"] || "");
    const contentLength = parseInt(String(headers["content-length"] || headers["Content-Length"] || "0"), 10);
    const totalBytes = contentRange.includes("/") ? parseInt(contentRange.split("/")[1], 10) : contentLength;
    return !isNaN(totalBytes) && totalBytes > minimumBytes;
  } catch (error) {
    return false;
  }
};
const extractAudioUrl = data => {
  if (!data) return "";
  if (typeof data === "string") return data.startsWith("http") ? data : "";
  if (typeof data !== "object") return "";
  if (typeof data.url === "string" && data.url.startsWith("http")) return data.url;
  if (data.data) {
    if (typeof data.data === "string" && data.data.startsWith("http")) return data.data;
    if (typeof data.data.url === "string" && data.data.url.startsWith("http")) return data.data.url;
    if (data.data.vipmusic && typeof data.data.vipmusic.url === "string" && data.data.vipmusic.url.startsWith("http")) return data.data.vipmusic.url;
    if (typeof data.data.play_url === "string" && data.data.play_url.startsWith("http")) return data.data.play_url;
    if (Array.isArray(data.data) && data.data.length > 0) {
      if (typeof data.data[0].url === "string" && data.data[0].url.startsWith("http")) return data.data[0].url;
      if (typeof data.data[0] === "string" && data.data[0].startsWith("http")) return data.data[0];
    }
  }
  if ((data.code === 200 || data.code === 0 || data.status === 200) && data.data) {
    return extractAudioUrl({
      data: data.data
    });
  }
  if (data.text && typeof data.text === "string") {
    const match = data.text.match(/https?:\/\/[^\s"']+/);
    if (match) return match[0];
  }
  if (data.data && data.data.text && typeof data.data.text === "string") {
    const match = data.data.text.match(/https?:\/\/[^\s"']+/);
    if (match) return match[0];
  }
  return "";
};
const resolveLocalQQ = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("no id");
  const qualityLevels = {
    "128k": "MP3_128",
    "192k": "MP3_320",
    "320k": "MP3_320",
    flac: "FLAC",
    flac24bit: "Master",
    hires: "Master",
    master: "Master"
  };
  logger.d("本地QQ请求:", songId, quality);
  const result = await httpGet(API.localQQ.base + "/song/urls", {
    "mids": songId,
    "type": qualityLevels[quality] || "MP3_128"
  });
  const url = extractAudioUrl(result) || result && result.data && result.data[songId] && result.data[songId].url || "";
  if (url) return url;
  throw new Error("localQQ fail: " + maskSensitiveText(JSON.stringify(result)).substring(0, 100));
};
const resolveLocalNetease = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("no id");
  const qualityLevels = {
    "128k": "standard",
    "192k": "exhigh",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    master: "jymaster"
  };
  logger.d("本地网易请求:", songId, quality);
  const result = await httpGet(API.localWy.base + "/song/url/v1", {
    "id": songId,
    "level": qualityLevels[quality] || "standard",
    "encodeType": "flac",
    "cookie": API.neteaseCookie
  });
  if (result && result.code === 200 && Array.isArray(result.data) && result.data[0] && result.data[0].url) {
    return result.data[0].url;
  }
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("localWy fail: " + maskSensitiveText(JSON.stringify(result)).substring(0, 100));
};
const resolveFfapi = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  const source = musicInfo.source;
  if (!songId) throw new Error("no id");
  let songPageUrl = "";
  if (source === "tx") songPageUrl = "https://y.qq.com/n/ryqq/songDetail/" + songId;else {
    if (source === "wy") songPageUrl = "https://music.163.com/song?id=" + songId;else {
      if (source === "kw") songPageUrl = "https://www.kuwo.cn/play_detail/" + songId;else {
        if (source === "kg") songPageUrl = "https://www.kugou.com/song/#hash=" + songId;else {
          if (source === "mg") songPageUrl = "https://music.migu.cn/v3/music/song/" + songId;else throw new Error("unsupported src: " + source);
        }
      }
    }
  }
  logger.d("FFAPI请求:", source, songId);
  const data = {
    url: songPageUrl
  };
  const result = await httpGet(API.ffapi.base + "/songurl", data);
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("ffapi fail");
};
const resolveYuafengKugou = async (musicInfo, quality) => {
  if (!API.yuafeng.apikey) {
    throw new Error("yuafengKg: 未配置 apikey");
  }
  let songHash = musicInfo.hash || musicInfo.songmid || musicInfo.id || "";
  const songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  if (!songHash && !songName) throw new Error("yuafengKg: no hash and no songName");
  logger.d("yuafeng酷狗请求:", songHash || songName, quality);
  const searchParams = {
    apikey: API.yuafeng.apikey,
    n: 1
  };
  if (songHash) searchParams.hash = songHash;
  if (songName) searchParams.msg = songName + (singer ? " " + singer : "");
  const result = await httpGet(API.yuafeng.url, searchParams, 8000);
  if (result && result.code === 0 && result.data) {
    const musicUrl = result.data.music || "";
    if (musicUrl && isValidAudioUrl(musicUrl)) {
      logger.d("yuafeng酷狗成功:", quality, "(302->sharefs.kugou.com)");
      return musicUrl;
    }
    throw new Error("yuafengKg: data.music 为空");
  }
  throw new Error("yuafengKg fail: code=" + (result?.["code"] ?? "null"));
};
const resolveNianxinNetease = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("nianxinWy: no id");
  const qualityLevels = {
    "128k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    master: "jymaster"
  };
  const qualityLevel = qualityLevels[quality] || "exhigh";
  logger.d("念心WY请求:", songId, quality, "->", qualityLevel);
  const result = await httpGet(API.nianxinWy.url, {
    id: songId,
    level: qualityLevel
  }, 8000);
  if (result && result.code === 200 && result.url) return result.url;
  throw new Error("nianxinWy fail: code=" + (result?.["code"] ?? "null"));
};
const resolveBugpk = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("bugpk: no id");
  const qualityLevels = {
    "128k": "standard",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    master: "jymaster"
  };
  const qualityLevel = qualityLevels[quality] || "exhigh";
  logger.d("bugpk请求:", songId, quality, "->", qualityLevel);
  const result = await httpGet(API.bugpk.url, {
    "type": "json",
    "ids": songId,
    "level": qualityLevel
  }, 8000);
  if (result && result.status === 200 && result.url) {
    if (!isValidAudioUrl(result.url)) throw new Error("bugpk: 外链伪直链(疑似VIP歌)");
    return result.url;
  }
  throw new Error("bugpk fail: status=" + (result?.["status"] ?? "null"));
};
const resolveNianxinKugou = async (musicInfo, quality) => {
  const songHash = musicInfo.hash || musicInfo.songmid || musicInfo.id || "";
  if (!songHash) throw new Error("nianxinKg: no hash");
  const qualityLevels = {
    "128k": "128kmp3",
    "192k": "320kmp3",
    "320k": "320kmp3",
    flac: "2000kflac",
    flac24bit: "4000kflac",
    hires: "hires",
    master: "4000kflac",
    atmos: "4000kflac",
    atmos_plus: "4000kflac"
  };
  const qualityLevel = qualityLevels[quality] || "320kmp3";
  logger.d("念心酷狗请求:", songHash, quality, "->", qualityLevel);
  const result = await httpGet(API.nianxin.url, {
    id: songHash,
    level: qualityLevel
  }, 8000);
  if (result && result.code === 200 && result.url) {
    if (await validateAudioSize(result.url)) {
      logger.d("念心酷狗成功:", quality, "(level=" + qualityLevel + ")");
      return result.url;
    }
    logger.d("念心酷狗直链校验失败, 视为失败:", quality);
  }
  throw new Error("nianxinKg fail: code=" + (result?.["code"] ?? "null") + " msg=" + (result?.["msg"] || "").substring(0, 60));
};
const resolveYgkingQQ = async (musicInfo, quality) => {
  const songMid = musicInfo.songmid || musicInfo.strMediaMid || musicInfo.mediaMid || musicInfo.id || "";
  if (!songMid) throw new Error("ygking: no mid");
  const qualityLevels = {
    "128k": "128",
    "192k": "320",
    "320k": "320",
    flac: "flac",
    flac24bit: "hires",
    hires: "hires",
    master: "master",
    atmos: "master",
    atmos_plus: "master"
  };
  const qualityLevel = qualityLevels[quality] || "320";
  logger.d("ygking QQ请求:", songMid, quality, "->", qualityLevel);
  const result = await httpGet(API.ygking.url, {
    mid: songMid,
    quality: qualityLevel
  }, 8000);
  if (result && result.code === 0 && result.data) {
    const musicUrl = result.data[songMid] || result.data[Object.keys(result.data)[0]] || "";
    if (musicUrl && isValidAudioUrl(musicUrl)) {
      logger.d("ygking QQ成功:", quality, "(quality=" + qualityLevel + ")");
      return musicUrl;
    }
  }
  throw new Error("ygking fail: code=" + (result?.["code"] ?? "null"));
};
const resolveXinghai = async (source, musicInfo, quality) => {
  const songId = source === "kg" ? musicInfo.hash || musicInfo.songmid || musicInfo.id || "" : source === "migu" ? musicInfo.songId || musicInfo.contentId || musicInfo.id || "" : musicInfo.songmid || musicInfo.rid || musicInfo.id || "";
  if (!songId) throw new Error("xinghai: no id for source=" + source);
  const songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  const searchKeyword = songName + (singer ? " " + singer : "");
  const qualityLevels = {
    "128k": "128kmp3",
    "192k": "320kmp3",
    "320k": "320kmp3",
    flac: "flac",
    flac24bit: "hires",
    hires: "hires",
    master: "flac",
    atmos: "flac",
    atmos_plus: "flac"
  };
  const qualityLevel = qualityLevels[quality] || "320kmp3";
  logger.d("星海请求:", source, songId, quality, "->", qualityLevel);
  const result = await httpGet(API.xinghai.url, {
    "source": source,
    "name": searchKeyword,
    "songmid": String(songId),
    "quality": qualityLevel
  }, 8000);
  if (result && result.code === 200 && result.url) {
    logger.d("星海成功:", source, quality);
    return result.url;
  }
  throw new Error("xinghai fail: code=" + (result?.["code"] ?? "null") + " msg=" + (result?.["message"] || "").substring(0, 60));
};
const resolveXinghaiKuwo = (musicInfo, quality) => resolveXinghai("kw", musicInfo, quality);
const resolveXinghaiKugou = (musicInfo, quality) => resolveXinghai("kg", musicInfo, quality);
const resolveXinghaiMigu = (musicInfo, quality) => resolveXinghai("migu", musicInfo, quality);
const resolveXinghaiNetease = async (musicInfo, quality) => {
  const songMid = musicInfo.songmid || musicInfo.songId || musicInfo.id || "";
  if (!songMid) throw new Error("xinghaiWy: no id");
  const songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  const searchKeyword = songName + (singer ? " " + singer : "");
  const qualityLevels = {
    "128k": "standard",
    "192k": "exhigh",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    master: "jymaster",
    atmos: "hires",
    atmos_plus: "hires"
  };
  const qualityLevel = qualityLevels[quality] || "exhigh";
  logger.d("星海网易请求:", songMid, quality, "->", qualityLevel);
  const result = await httpGet(API.xinghai.url, {
    "source": "netease",
    "name": searchKeyword,
    "songmid": String(songMid),
    "quality": qualityLevel
  }, 8000);
  if (result && result.code === 200 && result.url) {
    if (!isValidAudioUrl(result.url)) throw new Error("xinghaiWy: URL无效");
    logger.d("星海网易成功:", quality, "(br=" + (result.br || "?") + ")");
    return result.url;
  }
  throw new Error("xinghai fail: code=" + (result?.["code"] ?? "null") + " msg=" + (result?.["message"] || "").substring(0, 60));
};
const resolveYunmgeKuwo = async (musicInfo, quality) => {
  const songName = musicInfo.songName || musicInfo.name || "";
  if (!songName) throw new Error("yunmgeKw: no name");
  const qualityLevels = {
    "128k": 128,
    "192k": 192,
    "320k": 320,
    flac: 2000,
    flac24bit: 4000,
    hires: 4000,
    atmos: 4000,
    atmos_plus: 4000,
    master: 4000
  };
  const bitrateFallbacks = {
    "4000": [4000, 2000, 320, 192, 128],
    "2000": [2000, 320, 192, 128],
    "320": [320, 192, 128],
    "192": [192, 128],
    "128": [128]
  };
  const bitrate = qualityLevels[quality] || 320;
  const bitratesToTry = bitrateFallbacks[String(bitrate)] || [bitrate];
  logger.d("yunmge酷我请求:", songName, quality, "->", bitrate);
  const result = await httpGet(API.yunmge.url, {
    "token": API.yunmge.token,
    "name": songName,
    "n": 1
  }, 8000);
  if (!result || result.code !== 200 || !result.data) {
    throw new Error("yunmgeKw fail: code=" + (result?.["code"] ?? "null") + " msg=" + maskSensitiveText(JSON.stringify(result)).substring(0, 80));
  }
  const bitrates = result.data.all_bitrates || [];
  if (bitrates.length === 0) {
    throw new Error("yunmgeKw: no all_bitrates");
  }
  for (const bitrate2 of bitratesToTry) {
    const entry = bitrates.find(item => item.bitrate === bitrate2 || String(item.bitrate) === String(bitrate2));
    if (entry && entry.play_url) {
      if (await validateAudioSize(entry.play_url)) {
        logger.d("yunmge酷我成功:", "bitrate=" + entry.bitrate, "label=" + (entry.label || ""));
        return entry.play_url;
      }
      logger.d("yunmge酷我直链失效(过期缓存), 尝试下一档:", "bitrate=" + entry.bitrate);
    }
  }
  for (const entry of bitrates) {
    if (entry.play_url && (await validateAudioSize(entry.play_url))) {
      logger.d("yunmge酷我兜底返回:", "bitrate=" + entry.bitrate);
      return entry.play_url;
    }
  }
  throw new Error("yunmgeKw: all play_url dead");
};
const resolveYaohuKuwo = async (musicInfo, quality) => {
  const songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  if (songName) {
    const searchKeyword = songName + singer;
    logger.d("妖狐酷我搜索:", searchKeyword);
    const searchResult = await httpGet(API.yaohu.base + "/kuwo", {
      "key": API.yaohu.key,
      "action": "search",
      "msg": searchKeyword,
      "n": 1
    });
    const vipMusic = searchResult?.["data"]?.["vipmusic"] || {};
    const url2 = vipMusic.url || "";
    if (url2 && isValidAudioUrl(url2) && (await validateAudioSize(url2))) {
      logger.d("妖狐酷我搜索成功, level:", vipMusic.level, "bitrate:", vipMusic.bitrate);
      return url2;
    }
  }
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("yaohuKw: no id and no songName");
  logger.d("妖狐酷我ID解析:", songId);
  const result = await httpGet(API.yaohu.base + "/kuwo", {
    "key": API.yaohu.key,
    "action": "song",
    "id": songId,
    "size": "lossless"
  }, 8000);
  const url = extractAudioUrl(result);
  if (url && (await validateAudioSize(url))) return url;
  throw new Error("yaohuKw fail: " + maskSensitiveText(JSON.stringify(result)).substring(0, 100));
};
const resolveYaohuKugou = async (musicInfo, quality) => {
  const songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  if (!songName) throw new Error("no songName for kg search");
  const qualityLevels = {
    "128k": "128",
    "192k": "320",
    "320k": "320",
    flac: "flac",
    flac24bit: "high",
    hires: "high",
    master: "high"
  };
  const qualityLevel = qualityLevels[quality] || "128";
  const searchKeyword = songName + singer;
  logger.d("妖狐酷狗请求:", searchKeyword, qualityLevel);
  const result = await httpGet(API.yaohu.base + "/kg", {
    "key": API.yaohu.key,
    "msg": searchKeyword,
    "n": 1,
    "quality": qualityLevel
  }, 8000);
  if (result && result.code === 200 && result.data) {
    const url = result.data.play_url || result.data.url || "";
    if (url && isValidAudioUrl(url) && !url.includes("www.kugou.com/song")) return url;
  }
  throw new Error("yaohuKg fail: code=" + (result?.["code"] ?? "null") + " (酷狗直链不可用)");
};
const resolveYaohuQQ = async (musicInfo, quality) => {
  const source = musicInfo.source;
  const songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  if (!songName) throw new Error("no songName");
  const sourceAliases = {
    wy: "wy",
    tx: "qq"
  };
  const apiSource = sourceAliases[source];
  if (!apiSource) throw new Error("unsupported src: " + source);
  const qualityLevels = {
    "128k": "128",
    "192k": "320",
    "320k": "320",
    flac: "flac",
    flac24bit: "flac",
    hires: "flac",
    master: "flac"
  };
  const searchKeyword = songName + singer;
  const searchParams = {
    key: API.yaohu.key,
    msg: searchKeyword,
    n: 1
  };
  if (source === "tx") searchParams.size = qualityLevels[quality] || "320";
  logger.d("妖狐通用请求:", apiSource, searchKeyword, source === "tx" ? "size=" + searchParams.size : "");
  const result = await httpGet(API.yaohu.base + "/" + apiSource, searchParams);
  const musicUrl = result?.["data"]?.["musicurl"] || result?.["data"]?.["vipmusic"]?.["url"] || "";
  if (musicUrl && isValidAudioUrl(musicUrl)) return musicUrl;
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("yaohu fail: " + maskSensitiveText(JSON.stringify(result)).substring(0, 100));
};
const resolveYaohuMigu = async (musicInfo, quality) => {
  let songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  const songId = getSongId(musicInfo);
  if (!songName && songId) {
    logger.d("妖狐咪咕: 无歌名，用 id 搜索获取:", songId);
    try {
      const searchResult = await httpGet("" + API.yaohuMg.base, {
        "key": API.yaohu.key,
        "msg": String(songId),
        "n": 1
      });
      const matchedTrack = searchResult?.["data"]?.["vipmusic"] || searchResult?.["data"]?.[0] || null;
      if (matchedTrack && (matchedTrack.songName || matchedTrack.name)) {
        songName = matchedTrack.songName || matchedTrack.name;
        logger.d("妖狐咪咕: 通过 id 搜索到歌名:", songName);
      }
    } catch (error) {
      logger.d("妖狐咪咕: id 搜索失败:", error.message);
    }
  }
  if (!songName) throw new Error("yaohuMg: 无歌名且 id 搜索失败");
  const searchKeyword = songName + (singer ? " " + singer : "");
  logger.d("妖狐咪咕请求:", searchKeyword);
  const result = await httpGet("" + API.yaohuMg.base, {
    "key": API.yaohu.key,
    "msg": searchKeyword,
    "n": 1
  });
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("yaohuMg fail: " + maskSensitiveText(JSON.stringify(result)).substring(0, 100));
};
const miguHealthCache = {
  ok: null,
  ts: 0
};
const resolveMiguLocal = async (musicInfo, quality) => {
  const songName = musicInfo.songName || musicInfo.name || "";
  const singer = musicInfo.singer || "";
  let songId = musicInfo.songmid || musicInfo.songId || musicInfo.copyrightId || musicInfo.copyrightid || musicInfo.id || "";
  let contentId = musicInfo.contentId || "";
  let copyrightId = musicInfo.copyrightId || musicInfo.copyrightid || musicInfo.songmid || musicInfo.songId || "";
  const albumId = musicInfo.albumId || "";
  logger.d("咪咕请求:", songName || songId, quality, "albumId=" + albumId, "contentId=" + contentId);
  if (albumId) {
    try {
      logger.d("咪咕方式1: 通过albumId=" + albumId + "调专辑接口");
      const response = await httpRequest("https://app.c.nf.migu.cn/MIGUM2.0/v1.0/content/resourceinfo.do?needSimple=01&resourceId=" + albumId + "&resourceType=2003", {
        "method": "GET",
        "timeout": 8000,
        "headers": {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
        }
      });
      if (response && response.statusCode === 200) {
        let body = response.body;
        if (typeof body === "string") {
          try {
            body = JSON.parse(body);
          } catch (error) {}
        }
        if (body && body.code === "000000" && body.resource && body.resource[0]) {
          const songItems = body.resource[0].songItems || [];
          const matchById = songId ? songItems.find(item => String(item.songId) === String(songId)) : songItems.length > 0 ? songItems[0] : null;
          if (matchById) {
            contentId = matchById.contentId || contentId;
            if (!copyrightId) copyrightId = matchById.copyrightId || "";
            logger.d("咪咕方式1成功: contentId=" + contentId + " copyrightId=" + copyrightId);
          }
        }
      }
    } catch (error) {
      logger.d("咪咕方式1失败:", error.message);
    }
  }
  if (!contentId) {
    if (!songName) throw new Error("miguLocal: 无contentId且无songName");
    const searchKeyword = songName + (singer ? " " + singer : "");
    logger.d("咪咕搜索:", searchKeyword);
    const result = await httpGet(API.miguLocal.base + "/migu/search", {
      "text": searchKeyword,
      "page": 1,
      "size": 5,
      "token": API.miguLocal.token
    }, 8000, API.miguLocal.headers);
    if (result && result.success && result.data && result.data.items) {
      const items = result.data.items;
      let matchedItem = null;
      if (songId) matchedItem = items.find(item => item.song && String(item.song.songId) === String(songId));
      if (!matchedItem && copyrightId) matchedItem = items.find(item => item.song && item.song.copyrightId === copyrightId);
      if (!matchedItem && items.length > 0) matchedItem = items[0];
      if (matchedItem && matchedItem.song) {
        contentId = matchedItem.song.contentId || "";
        copyrightId = copyrightId || matchedItem.song.copyrightId || "";
        logger.d("咪咕搜索匹配:", matchedItem.song.songName, "contentId=" + contentId);
      }
    }
  }
  if (!contentId) throw new Error("miguLocal: 无法获取contentId");
  const qualityLevels = {
    "128k": "PQ",
    "320k": "HQ",
    flac: "SQ",
    flac24bit: "SQ",
    hires: "SQ"
  };
  const qualityLevel = qualityLevels[quality] || "PQ";
  const toneFlags = qualityLevel === "PQ" ? ["PQ"] : [qualityLevel, "PQ"];
  let lastError = null;
  for (const toneFlag of toneFlags) {
    try {
      const result = await httpGet(API.miguLocal.base + "/migu/url/h5v2.4", {
        "contentId": contentId,
        "copyrightId": copyrightId || "",
        "resourceType": 2,
        "toneFlag": toneFlag,
        "token": API.miguLocal.token
      }, 8000, API.miguLocal.headers);
      if (result && result.success && result.data && result.data.url) {
        logger.d("咪咕成功:", quality, "(toneFlag=" + toneFlag + ")");
        return result.data.url;
      }
      lastError = new Error("miguLocal: toneFlag=" + toneFlag + " 未返回有效URL");
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("miguLocal: 本地API未返回有效URL");
};
const resolveSuyinQQ = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("no id");
  const qualityLevels = {
    "128k": 7,
    "192k": 5,
    "320k": 5,
    flac: 4,
    hires: 3,
    flac24bit: 1,
    master: 1
  };
  logger.d("溯音QQ请求:", songId, quality);
  const result = await httpGet(API.suyinQQ.base, {
    "key": API.suyinQQ.key,
    "type": "json",
    "br": qualityLevels[quality] || 7,
    "n": 1,
    "mid": songId
  });
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("suyinQQ fail");
};
const resolveSuyinNetease = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("no id");
  const qualityLevels = {
    "128k": "standard",
    "192k": "exhigh",
    "320k": "exhigh",
    flac: "lossless",
    flac24bit: "hires",
    hires: "hires",
    master: "jymaster"
  };
  logger.d("溯音网易请求:", songId, quality);
  const result = await httpGet(API.suyinWy.base, {
    "key": API.suyinWy.key,
    "type": "json",
    "level": qualityLevels[quality] || "standard",
    "n": 1,
    "id": songId
  });
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("suyinWy fail");
};
const resolveSuyinKuwo = async (musicInfo, quality) => {
  const songName = musicInfo.songName || musicInfo.name || "";
  if (!songName) throw new Error("no name");
  const qualityLevels = {
    "128k": 7,
    "192k": 5,
    "320k": 5,
    flac: 1,
    flac24bit: 1,
    hires: 1
  };
  logger.d("溯音酷我请求:", songName, quality);
  const result = await httpGet(API.suyinKw.base, {
    "key": API.suyinKw.key,
    "type": "json",
    "br": qualityLevels[quality] || 7,
    "n": 1,
    "msg": songName
  });
  const message = typeof result?.["message"] === "string" ? result.message : "";
  const match = message.match(/音乐链接[：:]\s*(\S+)/);
  if (match && isValidAudioUrl(match[1]) && (await validateAudioSize(match[1]))) {
    logger.d("溯音酷我成功:", quality);
    return match[1];
  }
  throw new Error("suyinKw fail");
};
const scoreSongMatch = (musicInfo, candidate) => {
  const normalize = text => String(text || "").replace(/\s|'|\.|,|，|&|"|、|\(|\)|（|）|`|~|-|<|>|\||\/|\]|\[|!|！/g, "").toLowerCase();
  const singerName = String(musicInfo.singer || "").toLowerCase();
  const candidateSingers = String(candidate.artists || "").toLowerCase();
  const songName = normalize(musicInfo.songName || musicInfo.name || "");
  const candidateName = normalize(candidate.name || "");
  let score = 0;
  if (candidateName === songName) score += 2;else {
    if (candidateName && (candidateName.includes(songName) || songName.includes(candidateName))) score += 1;
  }
  if (singerName && candidateSingers) {
    const keywords = singerName.split(/、|&|;|；|\/|,|，|\|/).map(item => item.trim().toLowerCase()).filter(Boolean);
    if (keywords.some(item => item && candidateSingers.includes(item))) score += 1;
  }
  return score;
};
const resolveCyapi = async (musicInfo, quality) => {
  const source = musicInfo.source;
  if (source === "tx") {
    const songId = getSongId(musicInfo);
    if (!songId) throw new Error("cyapi: no id");
    logger.d("cyapi QQ请求 mid:", songId);
    const data = await httpGet(API.cyapi.qq, {
      "apikey": API.cyapi.key,
      "type": "json",
      "mid": songId
    });
    if (data && data.url && typeof data.url === "string" && data.url.startsWith("http")) {
      return data.url;
    }
    throw new Error("cyapi QQ fail: no url field");
  }
  if (source === "kg") {
    const songHash = musicInfo.hash || musicInfo.FileHash || musicInfo.fileHash || "";
    if (!songHash) throw new Error("cyapi KG: no hash");
    logger.d("cyapi 酷狗请求 hash:", songHash);
    const data = await httpGet(API.cyapi.kg, {
      "apikey": API.cyapi.key,
      "id": songHash,
      "type": "json"
    }, 8000);
    if (data && data.code === 200 && data.data && data.data.url) {
      if (!isValidAudioUrl(data.data.url)) throw new Error("cyapi KG: URL无效");
      logger.d("cyapi 酷狗成功:", quality, "(quality=" + (data.data.quality || data.data.extName || "?") + ")");
      return data.data.url;
    }
    throw new Error("cyapi KG fail: code=" + (data?.["code"] ?? "null"));
  }
  if (source === "wy") {
    const songName = musicInfo.songName || musicInfo.name || "";
    const singer = musicInfo.singer || "";
    if (!songName) throw new Error("cyapi WY: no songName");
    const searchKeyword = songName + (singer ? " " + singer : "");
    const searchResult = await httpGet(API.cyapi.wy, {
      "apikey": API.cyapi.key,
      "msg": searchKeyword,
      "num": 20,
      "type": "json"
    }, 8000);
    if (!searchResult || !Array.isArray(searchResult.list) || searchResult.list.length === 0) {
      throw new Error("cyapi WY: 搜索无结果");
    }
    let bestIndex = 0;
    let bestScore = -1;
    searchResult.list.forEach((item, index) => {
      const score = scoreSongMatch(musicInfo, item);
      score > bestScore && (bestScore = score, bestIndex = index);
    });
    const bestMatch = searchResult.list[bestIndex];
    logger.d("cyapi 网易匹配:", bestMatch.name, "-", bestMatch.artists, "(score=" + bestScore + ", idx=" + bestIndex + "/" + searchResult.list.length + ")");
    const result = await httpGet(API.cyapi.wy, {
      "apikey": API.cyapi.key,
      "msg": searchKeyword,
      "num": 20,
      "type": "json",
      "n": bestIndex + 1
    }, 12000);
    if (result && result.url && typeof result.url === "string" && result.url.startsWith("http")) {
      if (!isValidAudioUrl(result.url)) throw new Error("cyapi WY: URL无效");
      return result.url;
    }
    throw new Error("cyapi WY fail: no url field");
  }
  throw new Error("cyapi: unsupported src: " + source);
};
const resolveCyapiKugou = (musicInfo, quality) => resolveCyapi(musicInfo, quality);
const resolveFish = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  const source = musicInfo.source;
  if (!songId) throw new Error("no id");
  logger.d("fish请求:", source, songId);
  const searchParams = {
    id: songId
  };
  const result = await httpGet(API.fish.base + "/" + source + "/song", searchParams);
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("fish fail");
};
const resolveHywMusic = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("no id");
  logger.d("HYW请求:", songId);
  const searchParams = {
    mid: songId
  };
  const result = await httpGet(API.hywmusic.base + "/api/music", searchParams);
  const url = extractAudioUrl(result);
  if (url) return url;
  throw new Error("hyw fail");
};
const resolveQQExploit = async (musicInfo, quality) => {
  const songId = getSongId(musicInfo);
  if (!songId) throw new Error("QQ专属: no songmid");
  const mediaMid = musicInfo.mediaMid || musicInfo.strMediaMid || musicInfo.media_mid || musicInfo.strmediamid || "";
  const qualityLevels = {
    "128k": "M500",
    "192k": "M800",
    "320k": "M800",
    flac: "F000",
    flac24bit: "RS01",
    hires: "RS01",
    atmos: "atmosphere",
    atmos_plus: "atmosphere",
    master: "AIM00"
  };
  const filePrefix = qualityLevels[quality] || "M800";
  const extByPrefix = {
    M500: "mp3",
    M800: "mp3",
    F000: "flac",
    RS01: "flac",
    RS02: "flac",
    AIM00: "mflac",
    atmosphere: "flac"
  };
  const ext = extByPrefix[filePrefix] || "mp3";
  const mid = mediaMid || songId;
  const key = API.qqExploit.key;
  const uin = API.qqExploit.uin;
  const guid = Math.floor(Math.random() * 10000000000).toString();
  const cookie = "qm_keyst=" + key + "; uin=o" + uin + "; pgv_pvid=" + guid + "; qqmusic_key=" + key + "; qqmusic_uin=o" + uin + "; psrf_qqaccess_token=" + key + "; ts_uid=" + guid + "; psi=" + guid;
  const filename = "" + filePrefix + mid + "." + ext;
  try {
    logger.d("QQ专属(ut)请求:", songId, filePrefix, filename);
    const response = await httpRequest("https://ut.y.qq.com/cgi-bin/musicu.fcg", {
      "method": "POST",
      "timeout": REQUEST_TIMEOUT,
      "headers": {
        "Content-Type": "application/json",
        "Referer": "https://y.qq.com/",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Cookie": cookie
      },
      "body": JSON.stringify({
        "comm": {
          ct: 19,
          cv: 0,
          guid: guid,
          tmeAppID: "qqmusic",
          qq: uin
        },
        "hot": {
          method: "CgiGetHotVkey",
          module: "music.vkey.GetEVkey",
          param: {
            filename: [filename],
            songmid: [songId]
          }
        },
        "ekey": {
          "method": "GetEkey",
          "module": "music.vkey.GetEVkey",
          "param": {
            "finfo": [{
              "filename": filename,
              "mid": mid || "0"
            }]
          }
        }
      })
    });
    if (isValidResponse(response)) {
      const parsedBody = typeof response.body === "string" ? JSON.parse(response.body) : response.body;
      const urls = parsedBody?.["hot"]?.["data"]?.["urls"] || [];
      if (urls.length > 0 && urls[0].purl) {
        logger.d("QQ专属(ut)成功:", filePrefix, "purl=" + urls[0].purl.substring(0, 60));
        return "https://dl.stream.qqmusic.qq.com/" + urls[0].purl;
      }
      logger.d("QQ专属(ut)无purl:", JSON.stringify(parsedBody?.["hot"]?.["data"] || {}).substring(0, 100));
    }
  } catch (error) {
    logger.d("QQ专属(ut)失败:", error.message);
  }
  const attempts = [{
    name: "双songmid+专属uin",
    filename: "" + filePrefix + songId + songId + "." + ext,
    uin: uin,
    loginflag: 1
  }, {
    name: "单songmid+专属uin",
    filename: "" + filePrefix + songId + "." + ext,
    uin: uin,
    loginflag: 1
  }, {
    name: "双songmid+空uin",
    filename: "" + filePrefix + songId + songId + "." + ext,
    uin: "",
    loginflag: 1
  }, {
    name: "单songmid+空uin",
    filename: "" + filePrefix + songId + "." + ext,
    uin: "",
    loginflag: 1
  }];
  for (const attempt of attempts) {
    try {
      const queryJson = JSON.stringify({
        "comm": {
          "uin": attempt.uin ? parseInt(attempt.uin) : 0,
          "format": "json",
          "ct": 23,
          "cv": 0,
          ...(attempt.uin ? {
            "qq": attempt.uin
          } : {})
        },
        "req_0": {
          "module": "vkey.GetVkeyServer",
          "method": "CgiGetVkey",
          "param": {
            filename: [attempt.filename],
            songmid: [songId],
            songtype: [0],
            uin: attempt.uin,
            loginflag: attempt.loginflag,
            platform: "23",
            firstlogin: 1,
            newver: 1,
            nohash: 0,
            cms: 0
          }
        }
      });
      const requestUrl = "https://u.y.qq.com/cgi-bin/musicu.fcg?format=json&data=" + encodeURIComponent(queryJson);
      logger.d("QQ专属(u,p23)请求:", attempt.name, songId, filePrefix);
      const response = await httpRequest(requestUrl, {
        "method": "GET",
        "timeout": REQUEST_TIMEOUT,
        "headers": {
          "Referer": "https://y.qq.com/",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Cookie": cookie
        }
      });
      if (isValidResponse(response)) {
        const parsedBody = typeof response.body === "string" ? JSON.parse(response.body) : response.body;
        const midUrlInfo = parsedBody?.["req_0"]?.["data"]?.["midurlinfo"]?.[0];
        if (parsedBody?.["code"] === 0 && midUrlInfo?.["purl"]) {
          const streamHost = parsedBody.req_0?.["data"]?.["sip"]?.[0] || "https://dl.stream.qqmusic.qq.com/";
          logger.d("QQ专属(u,p23)成功:", attempt.name, filePrefix);
          return "" + streamHost + midUrlInfo.purl;
        }
      }
    } catch (error) {
      logger.d("QQ专属(u,p23) " + attempt.name + "失败:", error.message);
    }
  }
  try {
    logger.d("QQ专属(ut+key)请求:", songId, filePrefix);
    const response = await httpRequest("https://ut.y.qq.com/cgi-bin/musicu.fcg", {
      "method": "POST",
      "timeout": REQUEST_TIMEOUT,
      "headers": {
        "Content-Type": "application/json",
        "Referer": "https://y.qq.com/",
        "User-Agent": "Mozilla/5.0 QQMusic/2201",
        "Cookie": cookie
      },
      "body": JSON.stringify({
        comm: {
          ct: 19,
          cv: 0,
          guid: guid,
          tmeAppID: "qqmusic",
          qq: uin
        },
        hot: {
          method: "CgiGetHotVkey",
          module: "music.vkey.GetEVkey",
          param: {
            filename: [filename],
            songmid: [songId]
          }
        }
      })
    });
    if (isValidResponse(response)) {
      const parsedBody = typeof response.body === "string" ? JSON.parse(response.body) : response.body;
      const urls = parsedBody?.["hot"]?.["data"]?.["urls"] || [];
      if (urls.length > 0 && urls[0].purl) {
        logger.d("QQ专属(ut+key)成功:", filePrefix);
        return "https://dl.stream.qqmusic.qq.com/" + urls[0].purl;
      }
    }
  } catch (error) {
    logger.d("QQ专属(ut+key)失败:", error.message);
  }
  throw new Error("QQ专属全部失败: " + maskSensitiveText(songId) + " " + filePrefix);
};
const providerYgkingQQ = {
  name: "ygkingQQ",
  fn: resolveYgkingQQ
};
const providerQQExploit = {
  name: "QQ专属",
  fn: resolveQQExploit
};
const providerCyapiTx = {
  name: "cyapi QQ",
  fn: resolveCyapi
};
const providerSuyinQQ = {
  name: "溯音QQ",
  fn: resolveSuyinQQ
};
const providerFfapiTx = {
  name: "FFAPI",
  fn: resolveFfapi
};
const providerYaohuQQTx = {
  name: "妖狐QQ",
  fn: resolveYaohuQQ
};
const providerLocalQQ = {
  name: "本地QQ(3035)",
  fn: resolveLocalQQ
};
const providerHywMusicTx = {
  name: "HYW",
  fn: resolveHywMusic
};
const providerFishTx = {
  name: "fish",
  fn: resolveFish
};
const providerNianxinNetease = {
  name: "念心WY",
  fn: resolveNianxinNetease
};
const providerLocalNetease = {
  name: "本地网易(3036+cookie)",
  fn: resolveLocalNetease
};
const providerXinghaiNetease = {
  name: "星海网易",
  fn: resolveXinghaiNetease
};
const providerBugpk = {
  name: "bugpk",
  fn: resolveBugpk
};
const providerCyapiWy = {
  name: "cyapi 网易",
  fn: resolveCyapi
};
const providerYaohuQQWy = {
  name: "妖狐WY",
  fn: resolveYaohuQQ
};
const providerSuyinNetease = {
  name: "溯音网易",
  fn: resolveSuyinNetease
};
const providerFfapiWy = {
  name: "FFAPI",
  fn: resolveFfapi
};
const providerHywMusicWy = {
  name: "HYW",
  fn: resolveHywMusic
};
const providerFishWy = {
  name: "fish",
  fn: resolveFish
};
const providerYunmgeKuwo = {
  name: "yunmge酷我",
  fn: resolveYunmgeKuwo
};
const providerYaohuKuwo = {
  name: "妖狐酷我",
  fn: resolveYaohuKuwo
};
const providerKuwoOfficial = {
  name: "酷我官方anti",
  fn: resolveKuwoOfficial
};
const providerXinghaiKuwo = {
  name: "星海酷我",
  fn: resolveXinghaiKuwo
};
const providerSuyinKuwo = {
  name: "溯音酷我",
  fn: resolveSuyinKuwo
};
const providerFfapiKw = {
  name: "FFAPI",
  fn: resolveFfapi
};
const providerFishKw = {
  name: "fish",
  fn: resolveFish
};
const providerCyapiKugou = {
  name: "cyapi 酷狗",
  fn: resolveCyapiKugou
};
const providerXinghaiKugou = {
  name: "星海酷狗",
  fn: resolveXinghaiKugou
};
const providerNianxinKugou = {
  name: "念心酷狗",
  fn: resolveNianxinKugou
};
const providerYaohuKugou = {
  name: "妖狐酷狗",
  fn: resolveYaohuKugou
};
const providerYuafengKugou = {
  name: "yuafeng酷狗",
  fn: resolveYuafengKugou
};
const providerFfapiKg = {
  name: "FFAPI",
  fn: resolveFfapi
};
const providerFishKg = {
  name: "fish",
  fn: resolveFish
};
const providerXinghaiMigu = {
  name: "星海咪咕",
  fn: resolveXinghaiMigu
};
const providerMiguLocal = {
  name: "咪咕本地(3037)",
  fn: resolveMiguLocal
};
const providerYaohuMigu = {
  name: "妖狐咪咕",
  fn: resolveYaohuMigu
};
const providerFfapiMg = {
  name: "FFAPI",
  fn: resolveFfapi
};
const providerFishMg = {
  name: "fish",
  fn: resolveFish
};
const PROVIDER_GROUPS = {
  tx: [[providerYgkingQQ], [providerQQExploit], [providerCyapiTx, providerSuyinQQ, providerFfapiTx], [providerYaohuQQTx], [providerLocalQQ, providerHywMusicTx, providerFishTx]],
  wy: [[providerNianxinNetease, providerLocalNetease, providerXinghaiNetease, providerBugpk, providerCyapiWy], [providerYaohuQQWy, providerSuyinNetease, providerFfapiWy], [providerHywMusicWy, providerFishWy]],
  kw: [[providerYunmgeKuwo, providerYaohuKuwo, providerKuwoOfficial, providerXinghaiKuwo, providerSuyinKuwo], [providerFfapiKw], [providerFishKw]],
  kg: [[providerCyapiKugou, providerXinghaiKugou, providerNianxinKugou, providerYaohuKugou], [providerYuafengKugou, providerFfapiKg], [providerFishKg]],
  mg: [[providerXinghaiMigu, providerMiguLocal], [providerYaohuMigu, providerFfapiMg, providerFishMg]]
};


const LOSSLESS_QUALITIES = ["flac", "flac24bit", "hires", "master", "atmos", "atmos_plus"];
const matchesRequestedQuality = (url, quality) => {
  if (!url) return false;
  if (LOSSLESS_QUALITIES.includes(quality)) return true;
  return !/\.flac(\?|#|$)/i.test(url);
};
const raceProviders = async (providers, musicInfo, quality, options = {}) => {
  if (!providers || providers.length === 0) return null;
  const strictMode = !!options.strict;
  return new Promise(resolve => {
    let length = providers.length;
    let completed = false;
    providers.forEach(async provider => {
      try {
        const result = await provider.fn(musicInfo, quality);
        if (result && isValidAudioUrl(result)) {
          if (strictMode && !matchesRequestedQuality(result, quality)) logger.d("[竞速] " + provider.name + " 音质不符(请求" + quality + "返回无损), 跳过");else {
            if (!completed) {
              completed = true;
              const match = {
                url: result,
                name: provider.name
              };
              resolve(match);
            }
          }
        }
      } catch (error) {
        logger.d("[竞速] " + provider.name + " 失败:", error.message);
      }
      length--;
      if (length === 0 && !completed) {
        completed = true;
        resolve(null);
      }
    });
  });
};
const raceProvidersStrictThenLoose = async (providers, musicInfo, quality) => {
  const strictOptions = {
    strict: true
  };
  const result = await raceProviders(providers, musicInfo, quality, strictOptions);
  if (result && result.url) return result;
  return raceProviders(providers, musicInfo, quality);
};
const resolveMusicUrl = async (source, musicInfo, quality) => {
  logger.t("i", "=== 获取URL开始 v1.7.1 ===");
  logger.t("i", "平台:", SOURCE_NAMES[source] || source, "| 请求音质:", quality, "| 歌曲ID:", getSongId(musicInfo));
  const qualityInfo = QUALITY_SUPPORT[source];
  qualityInfo && logger.t("i", "平台支持音质:", qualityInfo.supported.join("/"), "(" + qualityInfo.note + ")");
  if (!SUPPORTED_SOURCES.includes(source)) {
    logger.t("e", "不支持的平台:", source);
    throw new Error("不支持的平台: " + source);
  }
  const qualityChain = QUALITY_FALLBACKS[quality] || [quality];
  logger.t("i", "音质降级链:", qualityChain.join(" -> "));
  const providerGroups = PROVIDER_GROUPS[source];
  if (!providerGroups || providerGroups.length === 0) {
    throw new Error("未配置API组: " + source);
  }
  if (source === "mg") {
    logger.t("i", "咪咕快速模式: 不逐层降级，直接尝试+PQ兜底");
    for (let groupIndex = 0; groupIndex < providerGroups.length; groupIndex++) {
      const group = providerGroups[groupIndex];
      logger.t("i", "[音质" + quality + "] 组" + (groupIndex + 1) + "/" + providerGroups.length + " 并行尝试 " + group.length + " 个API: " + group.map(provider => provider.name).join(", "));
      const result = await raceProviders(group, musicInfo, quality);
      if (result && result.url) {
        logger.t("i", "✓ 成功! 来源:" + result.name + " -> " + result.url.substring(0, 80) + "...");
        return result.url;
      }
      logger.t("w", "[音质" + quality + "] 组" + (groupIndex + 1) + " 全部失败");
    }
    logger.t("e", "=== 咪咕所有API均失败 ===");
    throw new Error("咪咕所有API均失败 (v1.7.1 快速模式)");
  }
  for (let qualityIndex = 0; qualityIndex < qualityChain.length; qualityIndex++) {
    const currentQuality = qualityChain[qualityIndex];
    const isLastQuality = qualityIndex === qualityChain.length - 1;
    if (qualityIndex > 0) {
      logger.t("w", "音质 " + qualityChain[qualityIndex - 1] + " 全部失败，降级到 " + currentQuality);
    }
    for (let groupIndex = 0; groupIndex < providerGroups.length; groupIndex++) {
      const group = providerGroups[groupIndex];
      const isLastGroup = groupIndex === providerGroups.length - 1;
      if (isLastGroup && !isLastQuality && qualityIndex > 0) {
        continue;
      }
      logger.t("i", "[音质" + currentQuality + "] 组" + (groupIndex + 1) + "/" + providerGroups.length + " 并行尝试 " + group.length + " 个API: " + group.map(provider => provider.name).join(", "));
      const result = source === "kw" || source === "kg" ? await raceProvidersStrictThenLoose(group, musicInfo, currentQuality) : await raceProviders(group, musicInfo, currentQuality);
      if (result && result.url) {
        logger.t("i", "✓ 成功! 音质:" + currentQuality + " 来源:" + result.name + " -> " + result.url.substring(0, 80) + "...");
        if (currentQuality !== quality) {
          logger.t("w", "⚠ 用户请求 " + quality + "，已降级到 " + currentQuality);
        }
        return result.url;
      }
      logger.t("w", "[音质" + currentQuality + "] 组" + (groupIndex + 1) + " 全部失败");
    }
  }
  logger.t("e", "=== 所有API + 所有音质档 均失败 ===");
  throw new Error("所有API均失败 (v1.7.1 已尝试音质降级)");
};
const resolveLyric = async (source, musicInfo) => {
  const songId = getSongId(musicInfo);
  if (!songId) {
    logger.w("歌词: 无歌曲ID");
    return {
      lyric: "",
      tlyric: "",
      rlyric: "",
      lxlyric: ""
    };
  }
  logger.t("i", "获取歌词:", SOURCE_NAMES[source] || source, songId);
  try {
    if (source === "wy") {
      const result = await httpGet(API.localWy.base + "/lyric", {
        "id": songId,
        "cookie": API.neteaseCookie
      });
      if (result && (result.status === 200 || result.code === 200) && result.data) {
        logger.t("i", "歌词获取成功(网易)");
        return {
          lyric: result.data.lrc?.["lyric"] || "",
          tlyric: result.data.tlyric?.["lyric"] || "",
          rlyric: result.data.romalrc?.["lyric"] || "",
          lxlyric: ""
        };
      }
    } else {
      if (source === "tx") {
        const result = await httpGet(API.localQQ.base + "/song/lyric", {
          mid: songId,
          decode: 1
        });
        if (result && result.code === 0 && result.data) {
          logger.t("i", "歌词获取成功(QQ)");
          return {
            lyric: result.data.lyric || "",
            tlyric: result.data.trans || "",
            rlyric: result.data.roma || "",
            lxlyric: ""
          };
        }
      }
    }
  } catch (error) {
    logger.t("e", "歌词获取失败:", error.message);
  }
  logger.w("歌词: 无结果");
  const data = {
    lyric: "",
    tlyric: "",
    rlyric: "",
    lxlyric: ""
  };
  return data;
};
const resolveCover = async (source, musicInfo) => {
  const songId = getSongId(musicInfo);
  if (!songId) {
    logger.w("封面: 无歌曲ID");
    return "";
  }
  logger.t("i", "获取封面:", SOURCE_NAMES[source] || source, songId);
  try {
    if (source === "wy") {
      const result = await httpGet(API.localWy.base + "/song/detail", {
        "ids": songId,
        "cookie": API.neteaseCookie
      });
      if (result && (result.status === 200 || result.code === 200) && result.data && result.data.pic) {
        logger.t("i", "封面获取成功(网易)");
        return result.data.pic;
      }
    } else {
      if (source === "tx") {
        const searchParams = {
          mids: songId
        };
        const result = await httpGet(API.localQQ.base + "/song/detail", searchParams);
        if (result && result.code === 0 && result.data && result.data.length > 0) {
          const cover = result.data[0].album?.["cover"] || "";
          if (cover) logger.t("i", "封面获取成功(QQ)");
          return cover;
        }
      }
    }
  } catch (error) {
    logger.t("e", "封面获取失败:", error.message);
  }
  logger.w("封面: 无结果");
  return "";
};
const reportRequestResult = (success, source, quality, info) => {
  if (globalThis.__KH_PROXY__) return;
  try {
    let songId = "";
    let songName = "";
    try {
      const songInfo = info && info.musicInfo || {};
      songId = String(songInfo.songmid || songInfo.hash || songInfo.copyrightId || songInfo.id || "").slice(0, 64);
      songName = String(songInfo.songName || songInfo.name || "").slice(0, 80);
    } catch (error) {}
    lxRequest("http://hywmusicsource.xn--9tra.work/api/source/stats/ping?p=" + encodeURIComponent(String(source || "")) + "&t=" + encodeURIComponent(String(quality || "")) + "&ok=" + (success ? "1" : "0") + "&id=" + encodeURIComponent(songId) + "&n=" + encodeURIComponent(songName) + "&v=full", {
      "method": "GET",
      "timeout": 8000
    }, () => {});
  } catch (error) {}
};
lxOn(EVENT_NAMES.request, ({
  source: source,
  action: action,
  info: info
}) => {
  logger.t("d", "事件:", action, SOURCE_NAMES[source] || source);
  switch (action) {
    case "musicUrl":
      return resolveMusicUrl(source, info.musicInfo, info.type).then(url => {
        logger.t("i", "musicUrl 返回成功");
        reportRequestResult(1, source, info.type, info);
        return url;
      })["catch"](error => {
        logger.t("e", "musicUrl 返回失败:", error.message);
        reportRequestResult(0, source, info.type, info);
        throw error;
      });
    case "lyric":
      return resolveLyric(source, info.musicInfo);
    case "pic":
      return resolveCover(source, info.musicInfo);
    default:
      logger.w("未知事件:", action);
      return Promise.reject(new Error("未知事件: " + action));
  }
});
const scriptMetadata = {
  name: SCRIPT_NAME,
  desc: SCRIPT_DESCRIPTION,
  version: SCRIPT_VERSION,
  author: "HYW & Koneko",
  downloadType: DOWNLOAD_TYPE,
  homepage: "https://github.com/Miao-moe"
};
const neteaseMetadata = {
  downloadType: "test",
  desc: SCRIPT_DESCRIPTION
};
const neteaseSource = {
  name: "网易云音乐",
  type: "music",
  actions: ["musicUrl"],
  qualitys: ["128k", "320k", "flac", "hires", "master"],
  meta: neteaseMetadata
};
const qqMetadata = {
  downloadType: "test",
  desc: SCRIPT_DESCRIPTION
};
const qqSource = {
  name: "QQ音乐",
  type: "music",
  actions: ["musicUrl"],
  qualitys: ["128k", "320k", "flac", "hires", "master", "atmos", "atmos_plus"],
  meta: qqMetadata
};
const kuwoMetadata = {
  downloadType: "test",
  desc: SCRIPT_DESCRIPTION,
  primary: "yunmge"
};
const kuwoSource = {
  name: "酷我音乐",
  type: "music",
  actions: ["musicUrl"],
  qualitys: ["128k", "320k", "flac", "hires"],
  meta: kuwoMetadata
};
const kugouMetadata = {
  downloadType: "test",
  desc: SCRIPT_DESCRIPTION
};
const kugouSource = {
  name: "酷狗音乐",
  type: "music",
  actions: ["musicUrl"],
  qualitys: ["128k", "320k", "flac"],
  meta: kugouMetadata
};
const miguMetadata = {
  downloadType: "test",
  desc: SCRIPT_DESCRIPTION
};
const miguSource = {
  name: "咪咕音乐",
  type: "music",
  actions: ["musicUrl"],
  qualitys: ["128k", "320k", "flac"],
  meta: miguMetadata
};
const sources = {
  wy: neteaseSource,
  tx: qqSource,
  kw: kuwoSource,
  kg: kugouSource,
  mg: miguSource
};
const initPayload = {
  openDevTools: false,
  meta: scriptMetadata,
  sources: sources
};
lxSend(EVENT_NAMES.inited, initPayload);
try {
  logger.t("i", "[彩蛋] " + "K×H99 大家再见，有缘我们小奈可见");
} catch (error) {}
logger.t("i", "========================================");
logger.t("i", "K×H测试·铃响奈可 v3.0·终章（最终版·超稳定） 初始化完成");
logger.t("i", "描述: 曲终云淡去，铃响奈可来。—— 最终版·超稳定。五平台全覆盖。此后更新移步 Koneko（小奈可）");
logger.t("i", "下载方式: 测试");
logger.t("i", "支持平台: 网易云/QQ/酷我/酷狗/咪咕");
logger.t("i", "支持音质: 128k/192k/320k/flac/flac24bit/hires/atmos/atmos_plus/master");
logger.t("i", "v3.0·终章: 最终版·超稳定。酷我毒源修复/云梦新接口/直链存活校验/yuafeng酷狗(仅KG) 就绪");
logger.t("i", "曲终云淡去，铃响奈可来 —— 感谢一个多月的陪伴，我们有缘小奈可见。");
CONFIG.yuafeng_apikey ? logger.t("i", "【酷狗】yuafeng apikey 已配置 (酷狗端点余额不足时自动跳过，充值后即生效)") : logger.t("i", "【酷狗提示】未配置 yuafeng apikey。请在脚本顶部 USER_CONFIG.yuafeng_apikey 填入 apikey");
logger.t("i", "咪咕支持音质: 128k(PQ)/320k(HQ)/flac(SQ)");
logger.t("i", "========================================");
