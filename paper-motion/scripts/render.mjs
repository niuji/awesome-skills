#!/usr/bin/env node
import {readFileSync,writeFileSync,existsSync,mkdtempSync,mkdirSync,rmSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawnSync} from 'node:child_process';
import {tmpdir} from 'node:os';

const usage = 'node render.mjs <project.json|--demo> [-o output/stem] [--format all|gif|png|check] [--force]\n'+
  'all writes .gif, .png, .html and .json. Set PAPER_MOTION_BROWSER to a Chromium executable if needed.';
function browser(){
  if(process.env.PAPER_MOTION_BROWSER)return process.env.PAPER_MOTION_BROWSER;
  const win=[process.env.ProgramFiles,process.env['ProgramFiles(x86)'],process.env.LOCALAPPDATA]
    .filter(Boolean).flatMap(p=>['Microsoft/Edge/Application/msedge.exe','Google/Chrome/Application/chrome.exe','Chromium/Application/chrome.exe'].map(f=>join(p,f)));
  const paths=[...win,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge','/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/chromium','/usr/bin/chromium-browser','/usr/bin/google-chrome','/usr/bin/microsoft-edge','/snap/bin/chromium'];
  const found=paths.find(p=>existsSync(p));if(found)return found;
  for(const name of ['msedge','chrome','chromium','chromium-browser','google-chrome','microsoft-edge']){
    const r=spawnSync(process.platform==='win32'?'where.exe':'which',[name],{encoding:'utf8',windowsHide:true});
    if(r.status===0)return r.stdout.trim().split(/\r?\n/)[0];
  }
  throw Error('未找到 Chrome、Edge 或 Chromium，请指定 PAPER_MOTION_BROWSER。也可直接打开 assets/paper-motion.html');
}
function render(html,mode){
  const exe=browser(),temp=mkdtempSync(join(tmpdir(),'paper-motion-'));
  try{
    const file=join(temp,'scene.html');writeFileSync(file,html);
    const r=spawnSync(exe,['--headless=new','--no-first-run','--no-default-browser-check','--disable-extensions',
      '--disable-background-networking','--disable-sync','--disable-gpu','--user-data-dir='+join(temp,'profile'),
      '--dump-dom',pathToFileURL(file).href+'#'+mode],{encoding:'utf8',maxBuffer:24*1024*1024,timeout:90000,windowsHide:true});
    if(r.error)throw r.error;
    const match=r.stdout.match(/<pre id="result">([^<]+)<\/pre>/);
    if(!match)throw Error('浏览器未完成渲染。'+(r.stderr||'').slice(-480));
    const result=JSON.parse(match[1].replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&'));
    if(result.error)throw Error(result.error);
    return result;
  }finally{
    try{rmSync(temp,{recursive:true,force:true,maxRetries:5,retryDelay:150})}
    catch{console.error('临时浏览器目录仍被占用：'+temp)}
  }
}
function main(){
  const args=process.argv.slice(2);
  if(args.includes('--help')||args.includes('-h')){console.log(usage);return}
  let input,stem,mode='all',force=false;
  while(args.length){
    const a=args.shift();
    if(a==='--force')force=true;
    else if(a==='-o'||a==='--out'){stem=args.shift();if(!stem)throw Error(usage)}
    else if(a==='--format')mode=args.shift();
    else if(!input&&(!a.startsWith('-')||a==='--demo'))input=a;
    else throw Error(usage);
  }
  if(!input||!['gif','png','all','check'].includes(mode))throw Error(usage);
  const tpl=readFileSync(new URL('../assets/paper-motion.html',import.meta.url),'utf8');
  const project=/(<script id="project" type="application\/json">)([\s\S]*?)(<\/script>)/;
  const raw=input==='--demo'?tpl.match(project)[2]:readFileSync(input,'utf8').replace(/^\uFEFF/,'');
  if(Buffer.byteLength(raw)>256*1024)throw Error('JSON 文件不能超过 256 KB');
  const json=JSON.stringify(JSON.parse(raw),null,2)+'\n';
  const embed=data=>tpl.replace(project,(_,start,original,end)=>start+'\n'+data.replaceAll('<','\\u003c')+end);
  stem=resolve(stem||(input==='--demo'?'paper-demo':input.replace(/\.json$/i,'')+'-motion'));
  const outputs=mode==='all'?['gif','png','html','json']:mode==='check'?[]:[mode];
  const norm=p=>process.platform==='win32'?resolve(p).toLowerCase():resolve(p);
  for(const ext of outputs){
    const path=stem+'.'+ext;
    if(input!=='--demo'&&norm(path)===norm(input))throw Error('请换一个输出前缀，避免覆盖输入文件');
    if(!force&&existsSync(path))throw Error('文件已存在，请改用其他前缀或指定 --force：'+path);
  }
  const {gif,png,canonical,...meta}=render(embed(json),mode);
  const saved=canonical?JSON.stringify(JSON.parse(Buffer.from(canonical,'base64').toString('utf8')),null,2)+'\n':json;
  const files={html:embed(saved),json:saved};
  if(gif)files.gif=Buffer.from(gif,'base64');
  if(png)files.png=Buffer.from(png,'base64');
  if(outputs.includes('gif')&&(files.gif?.toString('ascii',0,6)!=='GIF89a'||files.gif.at(-1)!==59))throw Error('GIF 数据不完整');
  if(outputs.includes('png')&&files.png?.toString('ascii',1,4)!=='PNG')throw Error('PNG 数据不完整');
  if(outputs.length)mkdirSync(dirname(stem),{recursive:true});
  for(const ext of outputs)writeFileSync(stem+'.'+ext,files[ext],{flag:force?'w':'wx'});
  console.log(JSON.stringify({...meta,files:outputs.map(ext=>stem+'.'+ext)},null,2));
}
try{main()}catch(e){console.error(e.message);process.exitCode=1}
