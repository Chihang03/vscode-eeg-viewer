# 参与开发

这个插件专为 SSVEP 与 ASSR 两个采集项目维护。修改应优先保持现有输出的兼容性和日常查看操作的稳定性。

## 环境

- VS Code 1.85 或更新版本。
- Node.js 22 或更新版本；CI 同时运行于 Linux、Windows 和 macOS。
- Python / NumPy / SciPy 仅用于可选的开发验证，不是插件运行依赖。

```bash
npm ci --ignore-scripts
npm run check
npm run check:identity
npm test
npm run package
```

在 VS Code 中打开项目根目录，按 F5 启动扩展开发宿主。修改 Webview 后，应实际检查打开记录、切换 trial、拖动框选、缩放、PSD 参数和导出路径；构建成功不替代界面验证。

修改默认编辑器关联时，在全新的隔离宿主中同时加载本插件和普通 CSV 查看器，并以 `scripts/editor-association-smoke.cjs` 为 `--extensionTestsPath` 运行。脚本生成合成文件，检查无需手动配置的 EEG 默认打开、普通 CSV 共存、宽泛 CSV 规则及用户／工作区明确选择的优先级，并确认插件没有改写设置。默认对照插件为 Kieran Document Studio；可通过 `EEG_CSV_EXTENSION_ID` 和 `EEG_CSV_VIEW_TYPE` 指定其他 CSV 插件。该脚本会关闭测试宿主的编辑器，只应在隔离宿主运行。

## 数据和数值约定

- 采样率、单位、换算系数和目标频率来自元数据。
- ASSR trial 保持零基半开区间 `[start, end)`，不把音频提交当作实际声学起点。
- 收包时间与设备采样时间分别处理，不通过重复时间戳估算采样率。
- PSD 不使用绘图抽稀数据、不跨缺口，参数和密度单位必须明确。
- 修改 FFT、PSD 或滤波时，运行 `python scripts/verify-scipy.py` 并补充必要的数值验证。

## 提交与发行

提交应说明问题、用户可见变化和验证结果。不要提交真实 EEG、被试资料、本机绝对路径、访问凭据或本地 VSIX；问题复现优先使用合成数据或匿名化的最小样例。

版本号由 `package.json` 管理，按 `0.1.9 → 0.1.10 → 0.1.11` 连续递增，并同步 `package-lock.json`、`CHANGELOG.md` 和 `release.md`。交付前核对自上次版本更新后的 Git 提交，避免遗漏功能和修复。

使用 `npm run package`，由同一个入口执行发布一致性检查及既有验证，生成 `../outputs/vsix/kieran-eeg-viewer-<version>.vsix` 和同名 `.vsix.sha256`。VSIX 集中放置，不添加功能后缀；截图和测试记录另存版本目录。具体约定见 [AGENTS.md](AGENTS.md)。

发行时创建匹配的 `v<version>` tag；GitHub 工作流会核对版本并发布 VSIX 和 SHA256 校验文件。工作流不包含 VS Code Marketplace 发布。
