# 矩阵更新的自动检查与版本管理

用户仍通过「敏敏更新」发起更新。GitHub Actions运行测试、线上构建和Chromium/WebKit的PNG验收，Google Release Please整理版本PR；既有素材/许可检查、授权发布及线上读回继续由敏敏更新完成。

- `matrix-check.yml`：main提交、PR或手动指定commit时检查。
- `reusable-matrix-check.yml`：共同的测试、构建及版本/图库一致性检查。
- `release-please.yml`：敏敏更新检查实际源码后手动触发，仅生成版本PR，不自动创建正式Release。
- Release Please同时更新VERSION、应用package/lock、网页版release.json及发行manifest；不恢复已退役的安装包。

版本PR由GitHub内置token创建时不会自动触发下一条PR工作流，因此敏敏更新必须对该PR的实际head SHA手动运行matrix-check，读回成功后才进入合并和发布。不能把“PR已创建”说成“检查或发布完成”。

构建回执记录版本、commit、图库数量及dist文件SHA-256。浏览器内核验收不替代手机真机相册验收。正式发布以敏敏更新逐入口读回回执为准。

来源：[GitHub复用工作流](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)、[Google Release Please Action](https://github.com/googleapis/release-please-action)。Actions固定到已核实的上游commit；评估新版后再按实际问题更新。
