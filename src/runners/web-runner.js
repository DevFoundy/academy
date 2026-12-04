/*
 * HTML/CSS/JS preview in a sandboxed iframe (opaque origin: no access to the
 * Academy page, cookies or storage). A tiny injected script forwards console
 * output and errors to the parent so learners see clear messages.
 */
const BRIDGE = `<script>(function(){var send=function(kind,args){try{parent.postMessage({__dfPreview:true,kind:kind,text:Array.prototype.map.call(args,function(a){if(typeof a==="string")return a;try{return JSON.stringify(a)}catch(e){return String(a)}}).join(" ")},"*")}catch(e){}};["log","info","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){send(k,arguments);o&&o.apply(console,arguments)}});window.addEventListener("error",function(e){send("error",[e.message+(e.lineno?" (line "+e.lineno+")":"")])});})();<\/script>`;

const CSP = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; img-src data: blob: https:; font-src data:; media-src data: blob:; form-action 'none'; base-uri 'none'">`;

/** Build the srcdoc for a full HTML document or a fragment. */
export function previewDocument(html, { css = "", js = "" } = {}) {
  const safeCss = css.replace(/<\/style/gi, "<\\/style");
  const safeJs = js.replace(/<\/script/gi, "<\\/script");
  const extra = `${css ? `<style>${safeCss}</style>` : ""}`;
  const tail = js ? `<script>${safeJs}<\/script>` : "";
  if (/<html[\s>]/i.test(html)) {
    let doc = html.replace(/<head([^>]*)>/i, `<head$1>${CSP}${BRIDGE}${extra}`);
    if (!/<head/i.test(html)) doc = html.replace(/<html([^>]*)>/i, `<html$1><head>${CSP}${BRIDGE}${extra}</head>`);
    return tail ? doc.replace(/<\/body>/i, `${tail}</body>`) : doc;
  }
  return `<!doctype html><html><head><meta charset="utf-8">${CSP}<meta name="viewport" content="width=device-width,initial-scale=1">${BRIDGE}<style>body{font:16px/1.5 system-ui,sans-serif;margin:1rem;color:#212023;background:#fff}</style>${extra}</head><body>${html}${tail}</body></html>`;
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
