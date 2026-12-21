# 启用首页访客统计

首页读取 `visitor-stats` 分支中的 `visitors.json`。该分支及历史快照公开，包含截止日期、全站去重访客估计数、浏览量及各国家和地区的访客数，包括访问量很小的地区。没有用户标识、IP、城市、访问时间或访问路径。

## 身份与权限

- [Actions 变量](https://github.com/chenx820/chenx820.github.io/settings/variables/actions)中的 `GA4_PROPERTY_ID` 指向本站 GA4 媒体资源。使用纯数字的属性 ID，网站代码中的 `G-` 编号是采集用的衡量 ID。
- [Google Cloud 项目](https://console.cloud.google.com/iam-admin/workload-identity-pools/pool/website-visitors?project=chen-website-analytics)启用了 Analytics Data API 和 IAM Service Account Credentials API。服务账号 `ga4-visitor-reader` 在 GA4 属性上拥有查看者权限，无需 Google Cloud 项目级角色。
- [访客统计工作流](https://github.com/chenx820/chenx820.github.io/actions/workflows/visitors.yml)通过 GitHub OIDC 和 Google 工作负载身份联合获取有效期 5 分钟的 Analytics 只读令牌。无需创建或保存服务账号私钥。
- 身份池 `website-visitors` 的 `github-actions` 提供方将 `assertion.repository_id` 映射到 `google.subject`。仅允许所有者 ID `147047538` 下的仓库 `882593585` 通过 `main` 分支的 `.github/workflows/visitors.yml` 执行定时或手动任务。该主体获准模拟上述服务账号。迁移仓库或重命名工作流时需同步核查提供方条件。
- 要暂停每日更新，可在 Actions 中停用该工作流。要撤销服务账号的数据访问权限，可在 GA4 媒体资源访问权限管理中移除该查看者。停用或撤权不会删除已公开的历史快照。

[Google 身份联合配置说明](https://cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines)

## 验证更新

- 在 [Actions](https://github.com/chenx820/chenx820.github.io/actions) 选择 Visitor statistics，选择 main 并执行 Run workflow。任务需要仓库允许 Actions 写入 visitor-stats 分支。未设置 GA4_PROPERTY_ID 时任务会跳过。
- 确认[汇总文件](https://raw.githubusercontent.com/chenx820/chenx820.github.io/visitor-stats/visitors.json)可读，再查看[英文首页](https://chenx820.github.io/#visitors)和[中文首页](https://chenx820.github.io/zh/#visitors)。GitHub 缓存可能延迟显示。此后每天北京时间 10:17 计划更新，无需重新构建网站。
- 统计范围为 GA4 媒体资源时区的昨天往前共 30 天，只计入 chenx820.github.io。国家和地区按网络位置估算，未知地区不计入地区数。用户可能跨地区，全站人数单独查询。最近一天可能因 GA4 延迟而修订。
- 请求失败或无法取得有效访客总数时保留旧快照。页面无法读取有效快照时会隐藏整个统计区。日期以快照为准。

地图使用 [world-atlas 2.0.2](https://github.com/topojson/world-atlas) 的 Natural Earth 1:50m 数据，简化后采用 Natural Earth I 投影。面积过小的地区使用圆点，完整统计见可展开列表。授权声明见 visitorMap.json。
