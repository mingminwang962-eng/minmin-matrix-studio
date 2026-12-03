# 矩阵更新的自动检查与版本管理

用户仍通过「敏敏更新」发起更新。GitHub Actions运行测试、线上构建和Chromium/WebKit的PNG验收，Google Release Please整理版本PR；既有素材/许可检查、授权发布及线上读回继续由敏敏更新完成。

- `matrix-check.yml`：main提交、PR或手动指定commit时检查。
- `reusable-matrix-check.yml`：共同的测试、构建及版本/图库一致性检查。
- `release-please.yml`：敏敏更新检查实际源码后手动触发，仅生成版本PR，不自动创建正式Release。
- Release Please同时更新VERSION、应用package/lock、网页版release.json及发行manifest；不恢复已退役的安装包。

版本PR由GitHub内置token创建时不会自动触发下一条PR工作流，因此敏敏更新必须对该PR的实际head SHA手动运行matrix-check，读回成功后才进入合并和发布。不能把“PR已创建”说成“检查或发布完成”。

构建回执记录版本、commit、图库数量及dist文件SHA-256。浏览器内核验收不替代手机真机相册验收。正式发布以敏敏更新逐入口读回回执为准。

来源：[GitHub复用工作流](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)、[Google Release Please Action](https://github.com/googleapis/release-please-action)。Actions固定到已核实的上游commit；评估新版后再按实际问题更新。

## 图库事实从同一份源生成

`VERSION` 管理正式版本，`app/src/generated-backgrounds.json` 管理图库及分类。`node scripts/sync-product-facts.mjs --write` 从两者生成公开的 `app/public/product-facts.json`，同步当前使用说明、许可声明中的总数、来源清单计数及网页版 `release.json`；`--check` 发现未同步的投影即失败。构建前自动生成，CI先检查后构建。生成清单不含本机路径、发布凭据或时间戳。

增加图片时仍须逐张补齐来源及哈希；自动计数不代表版权审查通过，原许可与上游署名检查继续执行。正式版本仍由Release Please更新，不从下载目录猜版本。

主页更新读取最新资源清单，仅把矩阵常规介绍开头的背景总数投影进去；其余文案、图片、顺序及其他产品保持原样。历史海报和“新增600张”等批次记录不跟随现有总数改写。主页介绍格式变动时停止映射，先核对新格式。

准备、上传和读回由本机「敏敏更新」统一调用已登记命令。每次实际上传仍在原发布检查同一进程的 `--` 后执行；云端不保存本机部署私钥。重复运行沿用同一发行物与回执，不重复计数。机器读回通过后，仍须完成浏览器、PNG导出和主页交互验收，才可报告整轮发布完成。
