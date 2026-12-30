# UI（前端界面设计）

> 功能契约、页面、主题、预览与视觉评审

**版本**：0.3.0 · **许可证**：Apache-2.0 · **技能**：12 个

[English](README.en.md) · [安装](#安装) · [快速开始](#快速开始) · [项目结构](#项目结构)

## 技能分工

`ui-design-use` 是插件入口。12 个完整技能来自 [design-skills v1.16.0](https://github.com/full-stack-skills/design-skills/releases/tag/v1.16.0)，均随包安装。基础设计流程无需 MCP 服务。

| 任务 | 技能 |
|---|---|
| 需求规格、功能流程、导航和主题 | ui-design-spec、ui-design-feature、ui-design-nav、ui-design-theme |
| 真实前端的框架和版本识别、DESIGN.md、令牌、截图与修复复验 | ui-design-system |
| 界面、图片、多设备联动预览和评审 | ui-design-visual、ui-design-to-image、ui-design-preview、ui-design-review |
| 延续已有设计和恢复工作 | ui-design-continuity、ui-design-harness |

## 安装

```bash
codex plugin marketplace add partme-ai/full-stack-plugins
codex plugin add ui-design@full-stack-plugins
```

安装后重启宿主，先做只读检查。

## 快速开始

例如“检查订单列表在手机和平板上是否遮挡，保持项目原主题”。先读项目规范，再按实装框架检查。专项资料按显式目录、当前插件和用户安装目录查找，缺失时如实记录。需要恢复工作时，请使用项目内的绝对路径保存 Harness 状态。

## 预览验证

运行 `node scripts/verify_preview.cjs` 检查内置 React 案例。需 Python Playwright 和可用浏览器。可设置 `PYTHON_EXECUTABLE`、`BROWSER_EXECUTABLE_PATH` 或 `VISUAL_TEST_CHANNEL=chrome`。用 `PREVIEW_EVIDENCE_DIR` 指定外部目录，默认输出至 dist/preview-evidence。查看 receipt.json 和当次子目录中的手机、平板和桌面原图。样例检查仅覆盖随包预览，业务页面需另行实测。

## 扩展契约

新增技能时应使用 `ui-design-` 前缀，声明触发条件、权限边界和失败处理，先在 design-skills 发布，再更新 skills.lock.json 并校验完整快照。

## 重试、幂等与恢复

- 失败后先检查目标当前状态。
- 不自动重放已产生副作用的操作。
- 重试前确认幂等条件与回退路径。
- 保留命令、日志和结果证据。

## 数据与状态

- 凭据只从安全配置读取。
- 变更前后的状态分别记录。
- 不把生产数据复制到不受控目录。

## 安全

- 遵循最小权限原则。
- 高风险操作必须明确确认。
- 发现凭据泄露先轮换，再清理痕迹。
- 不绕过审计、权限或分支保护。

## 可观测性与运行

记录命令、目标、时间、结果和关键指标；交付前回读一次真实状态。

## 开发与验证

```bash
python3 scripts/check_snapshot.py
python3 -m unittest discover -s tests
python3 -m unittest discover -s skills/ui-design-harness/tests
python3 scripts/package_plugin.py
```

## 打包与发布

版本与清单、市场、tag 一致；发布后重新安装并做一次只读检查。

## 升级与迁移

升级前备份配置与状态；确认兼容性；迁移后重新核验连接和权限。

## 故障排查

| 现象 | 检查 |
|---|---|
| 连接失败 | 地址、网络、认证 |
| 权限不足 | 账号角色与令牌范围 |
| 操作无效果 | 回读目标状态与日志 |
| 结果不确定 | 停止重试，先核对现场 |

## 项目结构

```text
ui-design-plugin/
├── .zcode-plugin/      # ZCode 清单
├── .codex-plugin/      # Codex 清单
├── skills/             # 12 个技能
├── docs/               # 架构与验证记录
└── assets/             # 图标与静态资源
```

## 贡献与支持

提交问题时附上插件版本、宿主、目标环境、命令、日志和预期结果。不要附凭据或生产数据。

## 许可证

Apache-2.0，见 [LICENSE](LICENSE)。
