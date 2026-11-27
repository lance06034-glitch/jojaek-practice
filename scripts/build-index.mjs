// 건축도장_조색연습판.html(아티팩트용 원본)로 깃허브 페이지용 index.html을 만든다.
// 원본은 <html>/<head>/<body> 없이 내용만 들어 있으므로, 여기서 문서 뼈대를 씌운다.
// 실행: node scripts/build-index.mjs
import { readFileSync, writeFileSync } from "node:fs";

const SRC = new URL("../건축도장_조색연습판.html", import.meta.url);
const OUT = new URL("../index.html", import.meta.url);

const src = readFileSync(SRC, "utf8");
const split = src.indexOf('<div class="app">');
if (split < 0) throw new Error('원본에서 <div class="app">를 찾지 못했습니다.');

const reset =
  ":root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}" +
  "body{margin:0;font:14px/1.5 system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}";

const html = [
  "<!doctype html>",
  '<html lang="ko">',
  "<head>",
  '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">',
  '<meta name="description" content="수성 페인트 원색을 g 단위로 섞어 보고 목표색과의 색차를 확인하는 건축도장기능사 조색 연습 도구">',
  `<style>${reset}</style>`,
  "<!-- 자동 생성 파일: 건축도장_조색연습판.html을 고친 뒤 node scripts/build-index.mjs 로 다시 만드세요 -->",
  src.slice(0, split).trim(),
  "</head>",
  "<body>",
  src.slice(split).trim(),
  "</body>",
  "</html>",
  "",
].join("\n");

writeFileSync(OUT, html);
console.log(`index.html 생성 완료 (${Buffer.byteLength(html)} bytes)`);
