# 技术笔记

个人前端学习笔记，按主题整理成可阅读的文档站。章节结构、代码示例与原文一致，只做了链接与格式的站点化处理。

## 目录

### 前端

| 主题 | 内容概要 | 笔记 |
| --- | --- | --- |
| React | 组件与 JSX、state 与事件、Hook、Effect、ref、Reducer 与 Context、React Compiler、在 React 中使用 TypeScript | [frontend/react.md](frontend/react.md) |
| TypeScript | 基础类型与类型注解、函数与泛型、对象类型与元组、类型操作、类与模块 | [frontend/typescript.md](frontend/typescript.md) |
| JavaScript | 语法与类型、数据结构、控制流与错误处理、函数与闭包、数字与字符串、索引与键控集合、对象与类、Promise 与异步、迭代器与生成器、模块 | [frontend/javascript.md](frontend/javascript.md) |

### 工具链

| 主题 | 内容概要 | 笔记 |
| --- | --- | --- |
| Git | 仓库与提交、分支的新建/合并/管理、分支开发工作流、远程分支、变基、标签与常见操作 | [tooling/git.md](tooling/git.md) |

### 面试

| 主题 | 内容概要 | 笔记 |
| --- | --- | --- |
| 笔试查漏补缺 | 笔试与专项练习的错题沉淀：网络与操作系统、React 渲染与 Hook、JS 输出题与作用域陷阱 | [interview/written.md](interview/written.md) |

## 在线阅读

- 站点首页：<https://cherryi6081.github.io/tech-notes/>
- React：<https://cherryi6081.github.io/tech-notes/frontend/react.html>
- TypeScript：<https://cherryi6081.github.io/tech-notes/frontend/typescript.html>
- JavaScript：<https://cherryi6081.github.io/tech-notes/frontend/javascript.html>
- Git：<https://cherryi6081.github.io/tech-notes/tooling/git.html>
- 笔试查漏补缺：<https://cherryi6081.github.io/tech-notes/interview/written.html>

## 站点说明

- `frontend/*.md` 是笔记正文；`index.html` 与各目录下的 `.html` 由 `scripts/build-site.mjs` 从 Markdown 生成，本地构建命令：`node scripts/build-site.mjs`。
- 站内按前端 / 工具链 / 面试分组，带侧边章节导航、当前章节高亮、代码块语言标记与一键复制，支持深色 / 浅色主题，移动端使用抽屉式目录。
- 原笔记中的 Obsidian 双链：指向本仓库其余笔记的保留为相对链接，指向未迁移笔记的转为纯文本，站内不存在失效链接。
- 内嵌截图单独存放在 `assets/` 下的主题子目录，按笔记归属，正文改为相对引用。
- 笔记原文来自个人 Obsidian 库，技术内容、章节顺序与代码块均保持原样。
