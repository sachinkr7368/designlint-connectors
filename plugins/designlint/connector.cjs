'use strict'
const {homedir}=require('node:os')
const {resolve,join,parse,isAbsolute}=require('node:path')
const {statSync,realpathSync,lstatSync,existsSync}=require('node:fs')
const {spawn}=require('node:child_process')
function fail(message) {console.error(message);process.exit(1)}
function start() {
 if(Number(process.versions.node.split('.')[0]) < 22) fail('Use Node.js 22.13 or later.')
 const home=realpathSync(homedir())
 const path=process.env.DESIGNLINT_ROOT || process.cwd()
 if(!isAbsolute(path))fail('Set DESIGNLINT_ROOT to an absolute project folder.')
 const root=realpathSync(path)
 if(root===home || root===parse(root).root || !statSync(root).isDirectory() ||
    !['.git','package.json','components.json','.designlintrc.json'].some(f=>existsSync(join(root,f))))
   fail('Select the root of one trusted Git or JavaScript project.')
 const dir=join(home,'.designlint')
 if(!existsSync(join(dir,'designlint.cjs')) || !existsSync(join(dir,'key')))
   fail('Install the DesignLint toolkit from Dashboard → Setup and authenticate locally first.')
 for(const path of [dir,join(dir,'designlint.cjs'),join(dir,'key')]){
   const st=lstatSync(path)
   if(st.isSymbolicLink() || (path===dir ? !st.isDirectory():!st.isFile()) ||
     (process.getuid && (st.uid!==process.getuid() || (st.mode & (path===join(dir,'key')?0o077:0o022)))))
     fail('Check toolkit ownership and permissions. The key must be private.')
 }
 const env={HOME:home,DESIGNLINT_HOME:dir,DESIGNLINT_ROOT:root,DESIGNLINT_URL:'https://designlint.in'}
 for(const key of ['SystemRoot','USERPROFILE','LANG']) if(process.env[key])env[key]=process.env[key]
 const child=spawn(process.execPath,[join(dir,'designlint.cjs'),'mcp'],{env,cwd:root,stdio:'inherit'})
 child.on('error',()=>fail('Toolkit failed to start.'))
 for(const signal of ['SIGINT','SIGTERM']) process.once(signal,()=>child.kill(signal))
 child.on('exit',code=>{process.exitCode=code??1})
}
try { start() } catch { fail('Cannot open the project or the installed toolkit.') }
