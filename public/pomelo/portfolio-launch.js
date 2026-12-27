// Load the complete, local reference animation bundle; no third-party service is called.
const root = document.getElementById('root');
let url;
try {
  const response = await fetch('/pomelo/portfolio-launch.js.gz?v=20261227-2');
  if (!response.ok) throw new Error('Portfolio animation could not be loaded');
  const source = await response.blob();
  const decompressed = await new Response(source.stream().pipeThrough(new DecompressionStream('gzip'))).blob();
  url = URL.createObjectURL(new Blob([decompressed], { type:'text/javascript' }));
  await import(url);
} catch (error) {
  console.error('Portfolio startup failed', error);
  const main = document.createElement('main');
  main.className = 'hero';
  const panel = document.createElement('div');
  panel.className = 'hero-copy';
  const title = document.createElement('h1');
  title.textContent = 'Ankit Kalluraya';
  const role = document.createElement('p');
  role.className='role';
  role.textContent='QA Engineer · Test Automation · AI Quality';
  const cv = document.createElement('a');
  cv.className='btn primary';
  cv.href='/resume.pdf?v=20261227-2';
  cv.textContent='Download CV (PDF)';
  panel.append(title,role,cv);
  main.append(panel); root.replaceChildren(main);
} finally { if (url) URL.revokeObjectURL(url); }
