import { hopeTheme } from "vuepress-theme-hope";
import { navbar } from "./navbar.js";
import { sidebar } from "./sidebar.js";

export default hopeTheme({
  navbar,
  sidebar,
  toc: true,
  footer:
    'CodexGuide | 面向小白的 Codex 中文使用教程 | <a href="https://codex-zh.net/">codex-zh.net</a> | <a href="/sitemap.xml">网站地图</a> | 合作邮箱：<a href="mailto:admin@codex-zh.net">admin@codex-zh.net</a>',
  displayFooter: true,
  repo: "https://github.com/",
  editLink: false,
  plugins: {
    slimsearch: true,
  },
});
