// ==UserScript==
// @name         radiru plus
// @namespace    https://www.TakeAsh.net/
// @version      2026-11-14_14:30
// @description  enhance radiru
// @author       TakeAsh68k
// @match        https://www.nhk.or.jp/radio/player/*
// @require      https://raw.githubusercontent.com/TakeAsh/js-Modules/main/modules/Util.js
// @icon         https://www.google.com/s2/favicons?sz=64&domain=nhk.or.jp
// @grant        none
// ==/UserScript==

(async (w, d) => {
  'use strict';
  await sleep(1000);
  d.body.querySelector('#container_player').style.maxWidth = 'initial';
  d.body.querySelector('#detail').style.height = 'initial';
})(window, document);
