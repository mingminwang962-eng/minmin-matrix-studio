# 敏敏矩阵工作台

当前图库：928 张 · [打开网页版](https://tools.minmin11538.cn/cards/)

把自己的文字、头像与背景，做成想分享的图文卡片。

[在线使用](https://tools.minmin11538.cn/cards/) · [图库来源](app/public/gallery-provenance.json)

![工作台界面](website/workbench.png)

## 在线使用

直接打开 https://tools.minmin11538.cn/cards/ ，填写自己的资料和文案，选择背景，生成 PNG。当前公开产品只提供网页版，无需安装 Skill 或下载安装包。

手机有原图、下载和系统分享入口；相册保存结果需在具体手机浏览器确认。编辑参数与正文不会自动恢复，上传的当前头像与背景保存在当前浏览器，不上传服务器。

原安装说明保留在 [历史记录](references/archive/readme-before-web-only.md)，不作为当前使用入口。

## 可以做什么

- X、微博、朋友圈卡片，背景竖图或纯卡片 PNG 导出。
- 安卓、iPhone 和平板在线生成原图后长按保存；支持时使用系统分享，也保留打开原图和下载文件。
- 编辑名称、头像、账号和日期；左侧连续编辑，右侧实时预览。
- 928 张敏敏委托生成的背景（新增30张女性都市生活底图），按场景筛选、搜索、随机选图。
- 每页 12 张缩略图，提前加载下一页；点选只读取对应的高质量 WebP。
- 上传自己的图片，调整卡片位置、大小、背景亮度、字号和透明度。

互动数字是模拟展示值，不是平台实际数据。没有素材采集、固定改写模板、飞书接口或自动发帖。编辑内容不自动保存，刷新前请及时导出。自动填写网页和导出需要 Agent 有浏览器控制能力；没有时可由 Agent 启动，用户直接编辑。

## 手机使用

直接打开[在线工作台](https://tools.minmin11538.cn/cards/)，点击“生成并保存图片”，长按 PNG 原图，选择浏览器提供的保存图片或存储到照片；支持时也可用系统分享。取消或分享失败后原图仍可保存。请到设备相册确认保存结果。微信等内置浏览器若无保存选项，先试打开原图；仍无效则复制文案，在系统浏览器重新生成。手机无需安装电脑 Skill。

## 从源码运行

```sh
cd app
npm ci
npm run build
npm run build:server
cd ..
node scripts/start.mjs
```

源码开发与线上产品共用应用代码；更新缩略图时需要 Python/Pillow。`npm run build:thumbnails` 重新生成缩略图。依赖版本固定在 package-lock.json 中。

## 验证范围

首版在 macOS 上验证：无 node_modules 的完整 ZIP 解压目录启动、不同端口并行运行、分类与分页、随机选择、背景加载及 PNG 导出。Windows/Linux 的启动助手使用跨平台 Node API，但尚未实机验收，不声称全平台已经验证。

浏览器回归：启动工作台后，在 `app` 运行 `npx playwright install chromium webkit` 与 `npm run test:browser`；可用 `STUDIO_TEST_URL` 指向待测页面。测试覆盖窄屏、PNG 尺寸、原图、分享可用/取消/失败/不支持与电脑下载。浏览器内核与设备尺寸模拟不能替代真机长按菜单和相册验收。

历史安装包构建脚本保留为 `python3 scripts/build_release.py`，不用于当前网页版发布。图库事实同步及发布流程见 [更新流程](references/automation.md)。在线版在 `app` 中用 `VITE_ONLINE_DEMO=1 npm run build -- --base=/cards/ --outDir=../.build/online` 保留线上演示资料，分享包使用中性默认资料。在线部署需保留现有演示头像和统计脚本。

## 来源与许可

代码基于 [dontbesilent Tweet Card Studio](https://github.com/line-cell/dontbesilent-tweet-card-studio) 改编，保留 line-cell 原始 MIT 版权声明。敏敏版调整连续编辑布局、多平台卡片、图库与默认视觉，移除了文案库及固定改写模板。

本版不带上游原有图库，仅带敏敏委托 imagegen 生成并逐张对应核验的 928 张底图。图片使用说明见 [ASSET-LICENSE.md](ASSET-LICENSE.md)，来源与原始/发行版哈希见 [图片来源清单](app/public/gallery-provenance.json)。生成图不表示真实地点实拍或第三方品牌授权。代码遵循 [MIT LICENSE](LICENSE)，打包依赖声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

<!-- minmin-contact:start -->
## 联系敏敏

使用中有问题，或想交流新想法？欢迎联系敏敏。

<img src="https://tools.minmin11538.cn/matrix/contact/wechat-min11538.jpg" width="180" alt="敏敏的微信二维码">

微信：**min11538** · [敏敏的个人主页](https://me.minmin11538.cn/)
<!-- minmin-contact:end -->
