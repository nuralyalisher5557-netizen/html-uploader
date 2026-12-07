// Builds index.html (uses vendor/ files, CDN fallback) and a fully self-contained single file.
import {readFileSync as r, writeFileSync as w} from 'fs';
const src = f => r(new URL('./src/' + f, import.meta.url), 'utf8');
const css = src('style.css'), body = src('body.html');
const js = ['core.js', 'three-world.js', 'sections-2d.js', 'sections-3d.js'].map(src).join('\n')
  + "\nApp.go(Math.max(0,SECTIONS.findIndex(s=>'#'+s[0]===location.hash)));requestAnimationFrame(loop);\n";
const head = `<!DOCTYPE html>
<html lang="kk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Адамның тыныс алу мүшелері</title>
<meta name="description" content="7-сынып биология, §27. Адамның тыныс алу мүшелері – интерактивті 3D сабақ">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Nunito:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
${css}
</style>
</head>
<body>
${body}
`;
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.147.0/';
const linked = head + `<script src="vendor/three.min.js"></script>
<script src="vendor/OrbitControls.js"></script>
<script>if(!window.THREE||!THREE.OrbitControls){document.write('<script src="${CDN}build/three.min.js"><\\/script><script src="${CDN}examples/js/controls/OrbitControls.js"><\\/script>')}</script>
<script>
${js}</script>
</body>
</html>
`;
const vend = r(new URL('./vendor/three.min.js', import.meta.url), 'utf8') + '\n' + r(new URL('./vendor/OrbitControls.js', import.meta.url), 'utf8');
const single = head + `<script>
${vend}
</script>
<script>
${js}</script>
</body>
</html>
`;
w(new URL('./index.html', import.meta.url), linked);
w(new URL('./tynys-alu-bir-fail.html', import.meta.url), single);
console.log('index.html', linked.length, 'bytes; single file', single.length, 'bytes');
