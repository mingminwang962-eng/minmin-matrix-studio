## 1.5.0 · 2026-12-03

新增600张背景，图库共928张；沿用网页版入口。

# 更新说明

## [1.5.3](https://github.com/mingminwang962-eng/minmin-matrix-studio/compare/v1.5.2...v1.5.3) (2026-12-03)


### Bug Fixes

* default the canvas to 9:16 portrait ([6cb742e](https://github.com/mingminwang962-eng/minmin-matrix-studio/commit/6cb742e4038b803abdd0c26123aed29242f9bba4))

## [1.5.2](https://github.com/mingminwang962-eng/minmin-matrix-studio/compare/v1.5.1...v1.5.2) (2026-12-03)


### Bug Fixes

* derive gallery facts and formalize web publishing ([79b2035](https://github.com/mingminwang962-eng/minmin-matrix-studio/commit/79b203538b3e90fc2516c2f98687a1e48e65b5dd))

## [1.5.1](https://github.com/mingminwang962-eng/minmin-matrix-studio/compare/v1.5.0...v1.5.1) (2026-12-03)


### Bug Fixes

* **ci:** connect matrix checks and release planning ([23048c7](https://github.com/mingminwang962-eng/minmin-matrix-studio/commit/23048c76c8880ef8b13ab3a09c409dbafded6aa0))
* **ci:** pin the supported Ubuntu browser environment ([316c4be](https://github.com/mingminwang962-eng/minmin-matrix-studio/commit/316c4be1fc665b61a950dd9b00d8970cf8c9858e))
* **ci:** publish the build verification receipt from a visible directory ([8da6260](https://github.com/mingminwang962-eng/minmin-matrix-studio/commit/8da626008ee43cca9b5904c4d545ed7e0850d2ab))

## v1.4.1 · 2026-11-03

- 修复 Safari/WebKit 首次导出漏掉背景和头像的问题，导出前完成预渲染。
- SVG 头像在导出时转为 PNG，避免嵌套 SVG 导致成品空白；页面与用户原图保持原样。
- 新增 PNG/SVG 头像与背景的像素内容验收，保留手机保存和电脑导出流程。

## v1.4.0 · 2026-11-03

- 手机生成后打开 PNG 原图，可长按保存；支持时提供系统分享，并保留打开原图与文件下载。
- 安卓、iPhone 和平板按浏览器实际能力使用保存入口；取消或无法分享时原图仍在页面中。
- 电脑继续直接下载 PNG；背景图与纯卡片沿用原有导出尺寸。
- Skill、安装页与完整包同步手机操作和验收说明；自动化浏览器测试不代替真机相册验收。

## v1.3.0 · 2026-10-27

- 新增30张9:16女性都市生活底图，图库共254张。
- 新增“女性都市”分类，覆盖阅读、艺术、出行、餐饮和日常生活；奢侈品配饰自然融入场景。
- 在线工作台、独立安装包与GitHub使用同一批图库，保留轻量缩略图与高清预览、PNG导出。

## v1.2.2 · 2026-10-23

- 移除工作台及安装页的整行底部署名、项目介绍、许可和上游 MIT 链接。
- 撤销新增的强制品牌署名规则和官网补链待办，回到普通使用流程。
- 上游 LICENSE 和第三方声明保留在分发文件中；导出、图库和用户内容不变。

## v1.2.1 · 2026-10-23

- 页面新增独立来源署名，位于导出画布之外；PNG 不加水印。
- 保留原 LICENSE 和全部第三方声明；新增署名内容的许可范围分别列明，不追溯收紧 MIT 旧版。
- Skill、说明书和安装说明补齐来源、用户成品规则与品牌官网待办。
- 原有 224 张图库、编辑与导出逻辑保持。
