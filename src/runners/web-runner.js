/*
 * HTML/CSS/JS preview in a sandboxed iframe (opaque origin: no access to the
 * Academy page, cookies or storage). A tiny injected script forwards console
 * output and errors to the parent so learners see clear messages.
 */
const bridge = (scriptLine) =>
  `<script>(function(){var first=${scriptLine};var send=function(kind,args){try{parent.postMessage({__dfPreview:true,kind:kind,text:Array.prototype.map.call(args,function(a){if(typeof a==="string")return a;try{var s=JSON.stringify(a);return s===undefined?String(a):s}catch(e){return String(a)}}).join(" ")},"*")}catch(e){}};["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){send(k,arguments);o&&o.apply(console,arguments)}});window.addEventListener("error",function(e){var n=e.lineno,js=first&&n>=first;send("error",[e.message+(n?" ("+(js?"script ":"")+"line "+(js?n-first+1:n)+")":"")])});window.addEventListener("unhandledrejection",function(e){send("error",["Unhandled promise rejection: "+(e.reason&&e.reason.message||e.reason)])})})();<\/script>`;

const CSP = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob: https:; font-src data:; media-src data: blob:; form-action 'none'; base-uri 'none'">`;

/**
 * Build the srcdoc for a full HTML document or a fragment. The policy and the
 * console bridge always come first, before anything the learner wrote: the
 * parser puts them in the head and then merges the learner's own <html> and
 * <head> into it. They share the learner's first line, so reported line numbers match.
 */
export function previewDocument(html, { css = "", js = "" } = {}) {
  const style = css ? `<style>${css.replace(/<\/style/gi, "<\\/style")}</style>` : "";
  const full = /<(html|head|body)[\s>]/i.test(html);
  const basics = full ? "" : `<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px/1.5 system-ui,sans-serif;margin:1rem;color:#212023;background:#fff}</style>`;
  const page = html.replace(/^\s*<!doctype[^>]*>/i, (doctype) => "\n".repeat(doctype.split("\n").length - 1));
  const build = (scriptLine) => `<!doctype html><meta charset="utf-8">${CSP}${bridge(scriptLine)}${basics}${style}${page}`;
  if (!js) return build(0);
  const before = build(0).split("\n").length;
  // A script after </body> still runs, with the whole page available to it.
  return `${build(before)}<script>${js.replace(/<\/script/gi, "<\\/script")}<\/script>`;
}

/** Mount (or refresh) a preview iframe; returns a stop function for console forwarding. */
export function mountPreview(iframe, srcdoc, onConsole) {
  iframe.setAttribute("sandbox", "allow-scripts allow-modals");
  iframe.setAttribute("referrerpolicy", "no-referrer");
  const handler = (e) => {
    if (e.source === iframe.contentWindow && e.data && e.data.__dfPreview) onConsole?.(e.data.kind, e.data.text);
  };
  window.addEventListener("message", handler);
  iframe.srcdoc = srcdoc;
  return () => window.removeEventListener("message", handler);
}
