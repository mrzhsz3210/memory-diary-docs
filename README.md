# 记忆日记 · 文档站

[打开文档站](https://mrzhsz3210.github.io/memory-diary-docs/) · [五分钟上手](https://mrzhsz3210.github.io/memory-diary-docs/#start) · [QQ 双向绑定](https://mrzhsz3210.github.io/memory-diary-docs/#binding) · [插件仓库](https://github.com/mrzhsz3210/astrbot_plugin_memory_diary) · [正式版下载](https://github.com/mrzhsz3210/astrbot_plugin_memory_diary/releases/latest)

文档对应[记忆日记 v0.8.0](https://github.com/mrzhsz3210/astrbot_plugin_memory_diary/releases/tag/v0.8.0)。这个仓库只保存公开说明、界面和插画。页面不会访问 AstrBot 实例，也不接收日记或凭证。

## 本地阅读和部署

直接用现代浏览器打开根目录的 `index.html` 即可阅读。搜索与复制由浏览器本地执行。按 Ctrl + K、⌘ + K 或斜杠打开搜索，方向键选择，Enter 跳转，Esc 关闭。搜索历史不会保存，日间或夜间模式偏好保留在当前浏览器。

GitHub Pages 使用 `main` 分支根目录，保留 `.nojekyll`，不需要安装依赖、编译或预渲染。资源均使用相对路径，路由位于网址的井号之后。项目站点的公开子路径为 `/memory-diary-docs/`。

## 内容维护

| 位置 | 用途 |
| --- | --- |
| `index.html`、`style.css` | 首页、页头页脚、搜索窗、阅读布局和主题 |
| `app.js` | 栏目顺序、旧链接映射、锚点、目录、搜索索引和复制 |
| `guide.js`、`commands.js`、`binding.js` | 使用者教程、指令、QQ 绑定与合并 |
| `admin.js`、`settings.js` | 安装、隐私、备份、排查和逐项配置 |
| `integrations.js`、`project.js` | 联动与接口、原理、更新、共建与致谢、反馈及声明 |
| `assets/` | 首页水彩画、插件图标、下载破万纪念贺图 |

先核对插件的 `docs/README.md`、`admin-guide.md`、`user-guide.md`、`_conf_schema.json`、`CHANGELOG.md` 和对应实现。预览与正式版分开标识。叙述统一称 TA，实际指令名、配置键和 API 字段照录。

- 每页用 `diaryPages.push({ id, title, intro, sections })` 登记。每节包含 `id`、`title`、`body`。正文为人工维护的静态 HTML，禁止拼入外部输入。新增文章要同时加入 `app.js` 的 `groups`。新增脚本在 `index.html` 中放在 `app.js` 之前。
- 站内引用用 `#页面/章节`。已有地址应保持可用。插件 README 的 `#/admin/config` 定位到 `#coexistence/recommendations`，全部配置在 `#settings`。搜索从正文生成，表格行和指令块可直接定位。
- 单条指令或代码示例用 `<pre><code>…</code></pre>`，框架自动加复制按钮。密码、一次性口令及删除确认只展示格式。公开目录不放实际配置、私人日记、密钥、迁移包或测试日志。
- 正式版本发布后再同步首页、文章提示、更新记录和本页。保留正式下载入口 `releases/latest`。版本、作用域和默认值应与对应版本实现一致。

## 复查清单

1. 在项目子路径和本地文件模式分别打开网页，核对图片、首页、手机目录和章节直达。
2. 用 `/绑定日记 合并`、`qq_linked_groups`、`chat_mood.enabled` 试搜，检查能否定位具体指令或配置行。试复制、翻页、前进后退、主题切换与刷新。
3. 复查共存建议和绑定入口，核对实际下载版本、用户问卷、问题反馈、招募及[离线修复工具](https://github.com/mrzhsz3210/memory-diary-repair)。
4. 逐页检查手机窄屏和桌面宽屏，确保正文、表格和接口示例都能完整阅读。

## 美术来源

站点页头、页脚和浏览器标签使用插件仓库的原图 `assets/logo.png`，图中捧书的没药女士是 CELE杨 的原创角色。共建入口使用同图的 WebP 版本 `assets/myrrh.webp`。作者提供的下载破万纪念贺图 `assets/10000.png` 收录在[纪念页](https://mrzhsz3210.github.io/memory-diary-docs/#releases/milestone)。首页插画使用内置图像生成工具制作，文件为 `assets/diary.webp`。

<details>
<summary>首页插画生成提示词</summary>

Use case: illustration-story. A single beautiful spot illustration for the right half of the homepage of a literary diary website. Landscape 3:2 canvas, illustration only, no website UI, no logos, no legible text. Delicate Japanese watercolor and precise fine ink linework, airy luminous afternoon light, understated, polished stationery editorial illustration on a clean white background that fades to fully white at all four edges, no frame. A LARGE open thick vintage diary with indigo-blue linen binding and a narrow flowing periwinkle ribbon bookmark on the table, in three-quarter perspective viewed from slightly above. Its warm ivory pages curl a little at the edges. Fine faded blue cursive ink strokes suggest handwritten notes, illegible. A dark midnight-blue fountain pen with a gold nib rests diagonally across the right page. A small slightly crooked physical white-bordered instant photo of a lakeside sunset in peach and purple mountains tucked into the left page, held with a strip of pale lavender washi tape. A sprig of delicate blue forget-me-nots lies on the edge of the book and brushes the paper. A couple of scattered blue flower petals. Above the notebook, a small folded white paper airplane with blue-violet shaded underside flies up to the right on a playful looping dotted trajectory, surrounded by sparse, tiny golden four-point sparkles and very light, wispy periwinkle-blue watercolor patches suggesting sky. Emphasize the open book and photo as the main focal point with soft cool shadows beneath. Ink-blue, periwinkle, cornflower blue, ivory, tiny touches of warm golden ochre and peach. Keep everything well inside the canvas, balanced isolated vignette, realistic proportions and tactile watercolor pigment. No humans, no room or scene background, no digital effects, no labels.

</details>
