import { KATEX_CSS, KATEX_JS, AUTO_RENDER_JS } from '@/assets/katex/katex-template';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function preprocessContent(raw: string): string {
  const escaped = escapeHtml(raw);

  const paragraphs = escaped.split('\n\n');

  return paragraphs
    .map((para) => {
      const headerMatch = para.match(/^===\s*(.+?)\s*===$/m);
      if (headerMatch) {
        const rest = para.replace(/^===\s*.+?\s*===$\n?/m, '').trim();
        const heading = `<h3>${headerMatch[1]}</h3>`;
        return rest ? `${heading}<p>${rest.replace(/\n/g, '<br/>')}</p>` : heading;
      }

      const isDisplayMath = para.trim().startsWith('$$') && para.trim().endsWith('$$');
      if (isDisplayMath) return `<p>${para.trim()}</p>`;

      return `<p>${para.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('\n');
}

export function createMathHtml(content: string, theme: 'light' | 'dark'): string {
  const textColor = theme === 'light' ? '#11181C' : '#ECEDEE';
  const bgColor = theme === 'light' ? '#f5f5f5' : '#1e2022';
  const headingColor = theme === 'light' ? '#0a7ea4' : '#4fc3f7';
  const processed = preprocessContent(content);

  return `<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<style>${KATEX_CSS}</style>
<style>
*{box-sizing:border-box;-webkit-text-size-adjust:100%}
body{
  font-family:-apple-system,system-ui,'Helvetica Neue',sans-serif;
  color:${textColor};
  background:${bgColor};
  padding:12px 14px;
  margin:0;
  font-size:15px;
  line-height:1.65;
  word-wrap:break-word;
  overflow-wrap:break-word;
}
h3{
  color:${headingColor};
  font-size:16px;
  margin:18px 0 8px;
  padding-bottom:4px;
  border-bottom:1px solid ${theme === 'light' ? '#d0d7de' : '#3a3f44'};
}
h3:first-child{margin-top:0}
p{margin:0 0 10px}
.katex-display{
  overflow-x:auto;
  overflow-y:hidden;
  padding:4px 0;
  margin:6px 0;
}
.katex{font-size:1.05em}
</style>
</head>
<body>
<div id="content">${processed}</div>
<script>${KATEX_JS}</script>
<script>${AUTO_RENDER_JS}</script>
<script>
renderMathInElement(document.getElementById('content'),{
  delimiters:[
    {left:'$$',right:'$$',display:true},
    {left:'$',right:'$',display:false}
  ],
  throwOnError:false
});
var h=document.body.scrollHeight;
window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'resize',height:h}));
new MutationObserver(function(){
  var nh=document.body.scrollHeight;
  if(nh!==h){h=nh;window.ReactNativeWebView&&window.ReactNativeWebView.postMessage(JSON.stringify({type:'resize',height:h}));}
}).observe(document.body,{childList:true,subtree:true});
</script>
</body>
</html>`;
}
