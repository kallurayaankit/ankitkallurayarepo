import { cp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { gzipSync, gunzipSync } from 'node:zlib';
import { experienceData, projectsData, skills, socialLinks } from '../src/data/portfolioData.js';
const template = gunzipSync(await readFile(new URL('../vendor/launch-runtime.template.gz', import.meta.url))).toString('utf8');
const bindings = {
  '__PORTFOLIO_LINKS__': { ...socialLinks, x:'https://x.com/uhnkitcalorieya', youtube:'https://www.youtube.com/@kitcalorieyeah', resume:'/resume.pdf?v=20261227' },
  '__PORTFOLIO_PROJECTS__': projectsData,
  '__PORTFOLIO_SKILLS__': [['Languages', skills.languages], ['Test engineering', skills.testing], ['CI/CD & tooling',skills.ciCd], ['AI evaluation',['LLM-as-judge','Calibration','Regression evaluation','Evidence reporting']]],
  '__PORTFOLIO_EXPERIENCE__': experienceData
};
let bundle = template;
for (const [key, value] of Object.entries(bindings)) {
  if (!bundle.includes(key)) throw new Error('Missing data binding '+ key);
  bundle = bundle.replace(key, JSON.stringify(value));
}
await rm(new URL('../dist/',import.meta.url),{recursive:true,force:true});
await mkdir(new URL('../dist/pomelo/',import.meta.url),{recursive:true});
await cp(new URL('../public/',import.meta.url),new URL('../dist/',import.meta.url),{recursive:true});
await writeFile(new URL('../dist/pomelo/portfolio-launch.js.gz',import.meta.url),gzipSync(bundle,{level:9}));
await cp(new URL('../index.html',import.meta.url),new URL('../dist/index.html',import.meta.url));
console.log('Built standalone portfolio with reference animation and verified data.');
