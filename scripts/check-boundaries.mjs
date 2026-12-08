import { turbo, pnpm } from './process.mjs';

await turbo(['build', '--filter=@neowo/desktop^...']).finished;
await pnpm(['exec', 'depcruise', '--config', 'tooling/dependency-cruiser.mjs', 'apps/desktop/src', 'packages/*/src'])
    .finished;
