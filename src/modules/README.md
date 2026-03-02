## Modules

Auto-installed modules for the dev/demo UI. Place a `.ts` file exporting `install`, it will be loaded automatically.

```ts
import type { UserModule } from '~/types'

export const install: UserModule = ({ app, router, isClient }) => {
  // do something
}
```
