<p align="center">
  <a href="https://github.com/talex-touch/tuff" target="_blank" rel="noopener noreferrer">
    <img width="180" src="https://avatars.githubusercontent.com/u/172330535?s=200&v=4" alt="tuff logo">
  </a>
</p>

<h1 align='center'>tuff 插件模板</h1>

<p align='center'>
<a href="./README.md">English</a> | <b>简体中文</b>
</p>

<br>

## 特性

- ⚡️ Tuff 插件模板 + 可直接运行的开发 UI（Vite + Vue）。
- 🧩 插件入口（`index.js`）+ 插件清单（`manifest.json`）。
- 🦾 提供插件开发所需类型声明与示例。
- ⚙️ `vue-tsc` 类型检查，使用 [Vitest](https://github.com/vitest-dev/vitest) 进行单元测试。

<br>

## 现在可以试试!

> 需要 Node >=22

### GitHub 模板

[在 GitHub 上从这个模板创建一个仓库](https://github.com/talex-touch/tuff-plugin-template/generate).

### 克隆到本地

如果你喜欢更干净的 git 历史记录，可以手动克隆

```bash
npx degit talex-touch/tuff-plugin-template my-tuff-plugin
cd my-tuff-plugin
pnpm i # 如果你没有安装 pnpm, 运行: npm install -g pnpm
```

## 清单

当你使用这个模板时，先把这些信息改干净：

- [ ] 在 `manifest.json` 中更新插件元信息（`id`/`name`/`version`/`icon`/`description`）
- [ ] 在 `manifest.json` 中更新 features 与命令词
- [ ] 在 `index.js` 中实现你的功能（`onFeatureTriggered`）
- [ ] （如需要）在 `LICENSE` 中更改作者名
- [ ] 如果不需要开发 UI，清理示例页面/路由与占位文档

然后，尽情享受吧 :)

## Plan / PRD

看 `docs/PLAN_PRD.zh-CN.md`，里面把“要做啥/做到啥算完/哪些还没做”写死了。

## 功能状态

- ✅ `touch-translate`：已实现（`index.js` 里 mock 翻译）
- ⏳ `multi-source-translate`：占位（`manifest.json` 已声明，尚未实现）
- ⏳ `screenshot-translate`：占位（`manifest.json` 已声明，尚未实现）

## 使用

### 开发

运行后访问 http://localhost:3333

Tuff 开发模式地址见 `manifest.json#dev`（默认：`http://localhost:3333/#/`）。

```bash
pnpm dev
```

### 构建

要构建应用，请运行

```bash
pnpm build
```

然后你会在 `dist` 目录中看到已准备好用于发布的生成文件。

### 类型检查 / 测试

```bash
pnpm typecheck
pnpm test
```
