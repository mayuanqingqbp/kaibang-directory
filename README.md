# kaibang-directory · 开源工具精选目录数据仓库

> 这里是 [kaibang.net](https://kaibang.net/) 的**数据开放层**：500 个人工精选的开源/免费工具，脱水成一份机器友好的 `tools-data.json`，欢迎白嫖、 Fork、二次加工。

## 一句话背景

主站 kaibang.net 维护着 500 条精选工具数据（221 主流 + 279 小众），每条都带分类、许可证、仓库地址和中文一句话描述。与其让这些数据躺在我们自家数据库里，不如开出来给大家用——你做导航站、做 awesome-list、做 CLI 查询工具，数据直接拿走。

## 数据长什么样

```jsonc
{
  "id": 1,
  "name": "VS Code",
  "cat": "dev",            // dev/ai/design/sys/prod/net/media/host 共 8 类
  "desc": "微软开源的代码编辑器，插件市场庞大，主流语言都能覆盖。",
  "lang": "TypeScript",
  "lic": "MIT",
  "repo": "microsoft/vscode",
  "repo_url": "https://github.com/microsoft/vscode",
  "official": "https://code.visualstudio.com",
  "tags": "编辑器,跨平台,插件",
  "page": "https://kaibang.net/tools/vs-code.html"
}
```

- `tools-data.json` —— 全量 500 条，UTF-8，字段稳定（只加不减）
- 字段口径：`repo` 有值 = GitHub 开源项目；`lic: "Proprietary"` = 免费但闭源的条目（约几十条，主站已标注）

## 收录标准（想让你提的工具进主站，先过这四关）

1. **开源优先**：OSI 认可的许可证；闭源软件仅收「免费可用且无流氓行为」的例外条目
2. **还活着**：近 12 个月有提交，或社区活跃（issue 有人回）
3. **真有用**：解决具体场景的具体问题，不收纯 demo、不收刷星项目（stars 曲线陡得反常的直接拉黑）
4. **说得清**：能用一句中文讲明白它是干嘛的，讲不明白的不收

## 怎么投稿

- 最快的路：开个 [Submit a tool](../../issues/new?template=submit-tool) issue，表单 60 秒填完
- 数据改动走 PR 的直接改 `tools-data.json` 也行，但**最终收录以主站数据源为准**（本仓库数据由 `scripts/export-directory-data.mjs` 从主站单向导出，PR 不会直接改线上）
- 被拒也会回复理由，不搞已读不回

## 数据刷新

主站是唯一事实源（single source of truth），本仓库的 JSON 单向从主站导出刷新。想要最新数据但看到文件落后了？开个 issue 提醒即可。

## License

- **数据**（`tools-data.json` 及所有文案）：[CC BY 4.0](LICENSE-data.md) —— 用就行，注明出处「数据来自 kaibang.net」
- **代码**（`scripts/`）：[MIT](LICENSE)
- 各工具版权归原作者与原仓库许可证所有

---

*主站数据管线：500 条数据 → `data/tools-data.js` → 500 个静态 SEO 页 + sitemap 522 条，全程 CI 自动构建，见 [kaibang.net 仓库](https://github.com/mayuanqingqbp/mayuanqingqbp.github.io)。*
