import { build, context } from 'esbuild';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

// 只把展示目录打包，原始日志、证书、模型和目录外资料永远不进入产物。
// 使用传统脚本：双击 dist/index.html 时无需服务器，也不会受 file:// 模块跨域限制。
// 每次发布都使用全新目录，避免旧的本地产物、临时文件或已停用素材被一并推送。
const publish=process.argv.includes('--pages');
if(publish)await mkdir('.cache',{recursive:true});
const outdir=publish?await mkdtemp('.cache/pages-'):'dist';
await mkdir(outdir, { recursive: true });
// 旧版静态封面只留作素材存档。实时列车与天空通过脚本绘制，打包时跳过这张大图。
await cp('public', outdir, { recursive: true, filter: path => !path.endsWith('sky.webp') });
const options = {
  entryPoints: { app: 'src/main.js', world: 'src/world/index.js' },
  outdir, bundle: true, format: 'iife', target: 'es2020',
  minify: true, legalComments: 'eof', logLevel: 'info',
  // 将绘图线程作为源码字符串内嵌，file:// 也能用 Blob 启动，不依赖额外请求。
  // 单独跟踪线程依赖，开发时修改笔触算法也会触发重建。
  plugins: [{name:'inline-worker',setup(builder){
    builder.onLoad({filter:/sky-worker\.js$/},async args=>{
      if(args.suffix!=='?inline')return;
      const result=await build({
        entryPoints:[args.path],bundle:true,write:false,minify:true,metafile:true,target:'es2020'
      });
      return {contents:result.outputFiles[0].text,loader:'text',
        watchFiles:Object.keys(result.metafile.inputs).map(file=>resolve(file))};
    });
  }}],
  // 字体和项目实拍图已由 public 复制，保留相对于 dist/app.css 的地址。
  // WebGL 从 file:// 读取外部图片会被跨域规则拦截，只把展墙小图内嵌进脚本。
  // 相册大图仍在 public，打开分组时才加载。
  loader: { '.webp':'dataurl' },
  external: ['./assets/*']
};
if (process.argv.includes('--serve')) {
  const engine = await context(options);
  await engine.watch();
  const { port } = await engine.serve({ servedir: 'dist', host: '127.0.0.1', port: 4173 });
  console.log(`Levi / http://127.0.0.1:${port}`);
} else if (publish) {
  try {
    await build(options);
    const { default: pages } = await import('gh-pages');
    const git = (...args) => execFileSync('git',args,{encoding:'utf8'}).trim();
    // Pages 会缓存同名脚本。让三个入口共用源码版本，离线构建仍可直接双击打开。
    const version=git('rev-parse','--short','HEAD');
    const index=outdir+'/index.html';
    const html=await readFile(index,'utf8');
    await writeFile(index,html.replace(/\.\/(?:app\.js|app\.css|world\.js)(?=")/g,url=>url+'?v='+version));
    // 发布工具会在独立目录中提交，显式传入当前仓库的身份，避免误用系统全局邮箱。
    const config = {
      branch: 'gh-pages',
      nojekyll: true,
      user: { name: git('config','user.name'), email: git('config','user.email') },
      message: '发布云海列车 · ' + version
    };
    // gh-pages 的返回值只覆盖部分错误。以完成回调为准，同时捕获初始化时的异常。
    await new Promise((resolve,reject) => {
      const job = pages.publish(outdir, config, error => error ? reject(error) : resolve());
      job?.catch(reject);
    });
    console.log('已推送到 gh-pages，等待 GitHub Pages 完成部署。');
  } finally {
    // 仅清理此次 mkdtemp 单独创建的发布目录，保留用户正在预览的 dist。
    await rm(outdir,{recursive:true,force:true});
  }
} else await build(options);
