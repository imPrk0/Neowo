import { pnpm, run } from './process.mjs';

await run(process.execPath, ['scripts/doctor.mjs']).finished;
await pnpm(['exec', 'lefthook', 'install']).finished;
