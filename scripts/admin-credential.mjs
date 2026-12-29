import {createHmac,randomBytes} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import {resolve,relative,isAbsolute} from 'node:path';

const target=process.argv[2];
if (!target) throw new Error('Informe um arquivo local fora do repositório.');
const destination=resolve(target);
const inside=relative(process.cwd(),destination);
if (!isAbsolute(inside) && !inside.startsWith('..'+(process.platform==='win32'?'\\':'/'))) {
 throw new Error('O arquivo com a senha deve ficar fora do repositório.');
}
const password=randomBytes(32).toString('base64url');
const salt=randomBytes(16);
const verifier=createHmac('sha256',salt).update(password).digest();
writeFileSync(destination,password+'\n',{flag:'wx',mode:0o600});
process.stdout.write(salt.toString('hex')+':'+verifier.toString('hex'));
