# Plan / PRD（tuff-plugin-template）

本文件用于把“这是个啥、要做啥、做到啥算完”说清楚，避免文档和代码各写各的。

## 背景

这是一个 Tuff 插件模板仓库，当前内置了一个“翻译演示”插件能力：

- 插件入口：`index.js`
- 插件清单：`manifest.json`
- 开发 UI（仅用于开发/演示）：`vite` + `vite-ssg`（`pnpm dev`）

## 目标（Goals）

- 提供一个可直接运行的 Tuff 插件模板（含开发 UI）。
- 提供一个最小可用的示例功能：触发翻译后返回列表项（目前为 mock 翻译）。
- 让开发者能快速替换：插件 id/name/icon/命令词/功能实现。

## 非目标（Non-goals）

- 不在模板内内置真实第三方翻译服务（避免网络/密钥/风控复杂度）。
- 不承诺所有 `manifest.json` 中的示例 feature 都已实现（未实现的会明确标注状态）。

## 用户与场景

- 插件开发者：基于模板快速起一个插件项目。
- Tuff 用户：通过命令词触发插件功能，得到可交互结果列表或打开 webcontent/widget。

## 功能清单（对齐 `manifest.json`）

### 1) `touch-translate`（翻译 / `fy`）

- 交互：列表推送（`push: true`）。
- 现状：已实现（`index.js` 中 `onFeatureTriggered` + `handleTranslation`），但为 mock 翻译结果。
- 验收：输入非空 query 后，列表出现 1 个结果项，标题包含翻译结果，副标题展示 from/to。

### 2) `multi-source-translate`（多源翻译 / `fy-multi`）

- 交互：`webcontent`，路径：`/multi-translate`。
- 现状：未实现（仓库当前无对应页面/路由/逻辑）。
- 计划：补一个 `/multi-translate` 页面，展示多源翻译 UI（哪怕先 mock），并与插件侧事件/参数约定对齐。

### 3) `screenshot-translate`（截图翻译 / `s-fy`）

- 交互：`widget`，路径：`screenshot-translate`。
- 现状：未实现（`src/widgets` 为空）。
- 计划：补一个 widget（最小占位 UI + 参数展示），再根据 Tuff widget API 接入截图/识别/翻译流程。

## 里程碑（Milestones）

- M0：模板可运行（dev/build/typecheck 通过），文档对齐，无明显“模板残留误导”。
- M1：`touch-translate` 从 mock 升级为可替换的翻译适配层（至少抽出接口与错误处理）。
- M2：实现 `multi-source-translate` 页面占位与基础数据流。
- M3：实现 `screenshot-translate` widget 占位与基础数据流。

## 验收标准（Done Criteria）

- 文档与代码一致：README 写到的功能，仓库里能找到入口；未实现的功能明确标“未实现/占位”。
- `manifest.json` 的每个 feature 都在文档中有状态说明（已实现/占位/计划）。
- 新人照 README 走能跑起来：`pnpm i && pnpm dev` 能打开页面；`pnpm build` 能构建；`pnpm typecheck` 不报错。

## 待确认（Questions）

- Node 版本最低要求：建议统一为 `>=22`（与主仓一致），如需放宽需在 README/CI 明确。
- `multi-source-translate` 与 `screenshot-translate`：是否保留为“示例占位”，还是要删掉保持最小模板？
