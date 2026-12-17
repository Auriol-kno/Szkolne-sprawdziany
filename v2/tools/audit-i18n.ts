/** Conservative audit of untranslated static JSX copy. Prints locations only.
 * Dynamic prompts, embedded HTML, Swift, JS game banks and user content require separate review. */
import {messages} from '../src/messages';
import {readFileSync} from 'node:fs';
const missing:string[]=[];
let pending=0;
for(const path of new Bun.Glob('src/**/*.tsx').scanSync('.')){
  const lines=readFileSync(path,'utf8').split('\n');
  let count=0;
  for(const [i,line] of lines.entries()){
    for(const match of line.matchAll(/\bui\(["']([^"']+)["']\)/g)){
      if(!Object.prototype.hasOwnProperty.call(messages,match[1]))missing.push(path+'#'+(i+1));
    }
    const text=Array.from(line.matchAll(/>([^<>{}]+)<|(?:aria-label|placeholder|title)="([^"]+)"/g),m=>m[1]||m[2]);
    for(const s of text)if(/[ąćęłńóśźż]/iu.test(s)&&!/[=`]/.test(s))count++;
  }
  if(count){pending+=count;console.log(path,count);}
}
console.log('Catalog entries:',Object.keys(messages).length,'Missing keys:',missing.length,'Potential untranslated fragments:',pending);
if(missing.length)console.error(missing);
if(missing.length||pending&&process.argv.includes('--strict'))process.exit(1);
