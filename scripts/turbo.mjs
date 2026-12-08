import { turbo } from './process.mjs';

const [task, filter] = process.argv.slice(2);
const allowed = ['--filter=@neowo/desktop', '--filter=@neowo/desktop^...'];
if (!['build', 'typecheck'].includes(task) || (filter && !allowed.includes(filter))) {
    throw new Error('Expected a build or typecheck task and an optional desktop filter.');
}
await turbo(filter ? [task, filter] : [task]).finished;
