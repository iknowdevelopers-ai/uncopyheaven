# Tuff 插件类型定义

这个目录包含了 Tuff 插件的类型定义文件，为开发提供完整的类型支持。

## 文件说明

### `plugin.ts`

从 `@talex-touch/utils/plugin` 与 `@talex-touch/utils/plugin/sdk` 导入并重新导出核心类型：

- `IPluginUtils`: 插件工具接口
- `IPluginFeature`: 功能配置接口
- `IPluginLifecycle`: 插件生命周期接口
- `FeatureSDK` / `BoxSDK`: 新版 Feature / Box SDK
- `TuffQuery` / `TuffInputType`: 查询与输入类型

## 使用方式

### 在 JavaScript 文件中使用

```javascript
/**
 * @typedef {import('@talex-touch/utils/plugin/sdk').IPluginUtils} TuffUtil
 * @typedef {import('@talex-touch/utils/plugin').IPluginFeature} TuffFeature
 * @typedef {import('@talex-touch/utils/plugin/sdk').IPluginLifecycle} PluginLifecycle
 */

// 现在可以获得完整的类型提示
const { plugin, feature, box, logger, TuffItemBuilder } = globalThis
```

### 在 TypeScript 文件中使用

```typescript
import type { IPluginFeature } from '@talex-touch/utils/plugin'
import type { IPluginLifecycle, IPluginUtils } from '@talex-touch/utils/plugin/sdk'

// 直接使用类型
const util: IPluginUtils = globalThis as unknown as IPluginUtils
```

## 插件生命周期

插件需要导出一个实现 `PluginLifecycle` 接口的对象：

```javascript
/** @type {PluginLifecycle} */
const pluginLifecycle = {
  async onFeatureTriggered(featureId, query, feature, signal) {
    // 处理功能触发
  }
}

module.exports = pluginLifecycle
```

## 类型检查

运行以下命令进行类型检查：

```bash
pnpm typecheck
```
