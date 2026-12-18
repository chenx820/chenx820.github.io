# 启用首页访客统计

首页读取 `visitor-stats` 分支中的 `visitors.json`。该分支及历史快照公开，包含截止日期、全站去重访客估计数、浏览量及各国家和地区的访客数，包括访问量很小的地区。没有用户标识、IP、城市、访问时间或访问路径。

## 一次性配置

1. 在 [Google Analytics](https://analytics.google.com/) 中找到网站数据流 `G-6S4PRFFZ9P` 所属的 GA4 媒体资源。在管理页的媒体资源详情中复制纯数字的 Property ID。先确认后台能看到本站的浏览量。
2. 在 [Google Cloud](https://console.cloud.google.com/apis/library/analyticsdata.googleapis.com) 选择项目，启用 Google Analytics Data API。在[服务账号](https://console.cloud.google.com/iam-admin/serviceaccounts)中创建专用账号，无需授予项目管理权限。
3. 在 GA4 的媒体资源访问权限管理中，将服务账号邮箱添加为 Viewer（查看者）。在 Google Cloud 的该服务账号密钥页生成 JSON 密钥。请把文件保存在仓库外。
4. 在仓库的 [Actions Secrets](https://github.com/chenx820/chenx820.github.io/settings/secrets/actions) 添加名为 `GA4_SERVICE_ACCOUNT_JSON` 的 Repository secret，内容为完整 JSON。请勿将密钥放在 Variables、源码、对话或公开文件中。
5. 在 [Actions Variables](https://github.com/chenx820/chenx820.github.io/settings/variables/actions) 添加名为 `GA4_PROPERTY_ID` 的 Repository variable，值为第一步得到的数字。

[Google 官方接入文档](https://developers.google.com/analytics/devguides/reporting/data/v1/quickstart)

## 首次发布和检查

- 将功能代码和工作流同步到主分支，按本站现有的 `./deploy.sh` 流程发布首页。该脚本会处理其他未提交改动，发布前请检查工作区。
- 在 [Actions](https://github.com/chenx820/chenx820.github.io/actions) 选择 Visitor statistics，选择 main 并执行 Run workflow。任务需要仓库允许 Actions 写入 visitor-stats 分支。未设置 GA4_PROPERTY_ID 时任务会跳过。
- 确认[汇总文件](https://raw.githubusercontent.com/chenx820/chenx820.github.io/visitor-stats/visitors.json)可读，再查看[英文首页](https://chenx820.github.io/#visitors)和[中文首页](https://chenx820.github.io/zh/#visitors)。GitHub 缓存可能延迟显示。此后每天北京时间 10:17 计划更新，无需重新构建网站。
- 统计范围为 GA4 媒体资源时区的昨天往前共 30 天，只计入 chenx820.github.io。国家和地区按网络位置估算，未知地区不计入地区数。用户可能跨地区，全站人数单独查询。最近一天可能因 GA4 延迟而修订。
- 请求失败或无法取得有效访客总数时保留旧快照。页面无法读取有效快照时会隐藏整个统计区。日期以快照为准。

地图使用 [world-atlas 2.0.2](https://github.com/topojson/world-atlas) 的 Natural Earth 1:50m 数据，简化后采用 Natural Earth I 投影。面积过小的地区使用圆点，完整统计见可展开列表。授权声明见 visitorMap.json。
