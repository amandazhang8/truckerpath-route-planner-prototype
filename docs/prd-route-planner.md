# PRD：网页路线规划（落地页 + 结果页）

**2026-12-23 · 弹窗变更记录**　保存相机改为 Sign in or create an account to save this camera. 保留书签图，不提示下载，不假设用户的会员身份。已登录直接保存。查看相机使用 App 地图示意，列表保留模糊图。Truck Route 展示绕开低桥，Avoid 展示避开收费路段，See the tolls 沿用收费杆。保存地点和路线分别用 this place 和 this route。 会员动画左上角使用 TP 官方标志，不放占位字、虚构车高或报价。减少动画时显示静态结果。仅更新对应弹窗，其他交互以 Confluence 最新版为准。

状态：这一版已发布。原型和这一页是同一版。

发给设计和工程：

- 原型：https://amandazhang8.github.io/truckerpath-route-planner-prototype/index.html
- PRD：https://truckerpath.atlassian.net/wiki/spaces/Truckerpath/pages/4695326835

打开原型先看落地页：表单、What the Check Shows、Google Maps、常见车道、底部 Membership。`Start 7 days free` 离开这一页，去 truckerpath.com 的 signup。再点 Check this route。页底切到「未登录」，点 Truck Route 1，再点「The truck route goes around this bridge.」。这两下先出会员那一句，点继续才离开。样式是 `planner.css?v=20261210a` 和 `prototype.css?v=20261209o`，脚本是 `prototype.js?v=20261223a`。`http://127.0.0.1:8893/index.html` 只有跑预览的那台电脑打得开，发给别人用上面的原型地址。

落地页对照 https://truckerpath.com/truck-route-planner 。下表没写到的，照线上做。结果页线上没有，从第 4 节起，整页是新的。

| 块 | 处理 | 这一版 |
| --- | --- | --- |
| 页头、Get a Demo | 复用 | 不动 |
| 眉题 Truck route planner | 复用 | 不动 |
| H1 | 改 | `Will your truck clear? Check it before you roll.` 不写 `Will your route clear?` |
| 标题下第一句 | 改 | 线上那句原样留下：`We show you the route a car GPS would give you, and the low bridges and weight limits we know about on it.` 地点和相机另起一句，说的是这次检查会出示：`The same check shows the truck stops, parking, and traffic cameras along it.` 不写 `Places and cameras are along the car route.` 那句只说路上有这些，没说这一页在做什么。 删掉 `Enter a start and end point`。不把新事实用 and 接进同一句。不写 `You see`。 |
| Start、Destination、Check this route | 复用 | 不动 |
| 途经点 | 加 | 最多 3 个，线上没有 |
| 按钮下的标准车 | 改一句 | 事实照线上：`Checked against a standard rig: 13 ft 6 in tall, 80,000 lbs, 5 axles.` 删掉 `Restrictions reported and verified`。加 `Free to check. No account needed.` |
| 蓝框 A car GPS routes you… | 复用 | 原文，含 13 ft 6 in 和 80,000 lbs |
| How it works 三步 | 复用 | 原文：Enter your route、We check it against a standard rig、See what’s in the way |
| What we check 两张卡 | 改 | 换成 What the Check Shows。低桥和限重留下，加上这一趟的地点和相机。不要和线上那两张卡并排再做一套 |
| Google Maps 对照 | 事实复用 | 美国没有卡车模式，没有身高和体重栏。句子按原型，加上地点、相机，以及卡车路线要会员 |
| Check a common lane 的城市 | 复用 | 同一批车道。引导句改成 `Major freight corridors.` 按钮改成 `Use this lane`，只把城市填进表单 |
| Find places along your route | 复用 | 页脚同一排链接，原文 |
| About this data | 改 | 留下不是保证、要看路上的牌子。删掉 verified 和 truck-safe。卡车路线写成 come with membership |
| Traffic Cameras、Membership | 加 | 线上没有。文案按原型 |

相机和路况在《网页 511 / 相机》里。这里只写从结果页链出去的那一下。

Mixpanel 项目：`Trucker Path All Projects`（775201）。沿用已经在 truckerpath.com 上跑的网页事件，不新开项目，不平行再起一套事件名。

## 1. 要解决的问题

司机用普通导航会走到限高、限重下面。这个网页让他输入起点和终点，先看到小车路线哪里过不去，再把「看完这一趟」和「会员才能开的卡车路线、过路费」分成两道墙。

成功不是把卡车路线画在网页上。成功是：他看懂这一趟有问题，注册后能在网页上看完限高、沿途地点和相机位置；要躲开低桥、要看或避开过路费，就去开会员，然后到 app 里开。

## 2. 用户

三种身份，整页同一套规则。

| 身份 | 网页上能看见 | 网页上不能看见 |
| --- | --- | --- |
| 未登录 | 小车路线；限高前 3 条；当前分类的前 3 家地点，不翻页；相机位置前 3 个 | 其余列表；过路费的收费站、金额、地图点；卡车路线本身；封路 |
| 免费账号 | 这一页上的全部限高、全部地点（分页）、全部相机位置 | 过路费细节；卡车路线。现场画面仍在 app |
| 会员 | 和免费账号一样的列表 | 过路费细节和卡车路线仍然不画。页上告诉他去 app 打开 |

原型里的「未登录 / 免费账号 / 会员」切换是内部工具，不上线，不埋点。

页头 Log in 和 Sign up 打开线上那张账号弹窗：顶上是站点商标，没有插图，没有标题。然后 Continue with Google、Apple、Email。底下一句 `New here? These sign you up too.` 不打开限高那面「看完这一页剩下的」。点继续之后留在当前页，身份是免费账号。邮箱里的 New here? Sign up 去 signup，`utm_content=tpw_planner_nav`。

## 3. 范围

做：

- 落地页：起点、终点，最多 3 个途经点，检查路线。表单下面照线上留两块：车载导航那一段，和 How it works 三步。再下面才是这一版多出来的：低桥、限重、地点、相机。然后是和 Google Maps 的对照。Check a common lane 的格子只把起点终点填进表单并滚到表单，不另开一条算好的路线。Check this route 才出结果。
- 结果页：左栏 456px，右侧通栏地图。检查之后，小车路线和两条卡车路线一直留在表格下面、沿途 Tab 上面。只有下面的列表滚动。
- 四个沿途层：Restrictions、Places、Cameras、Toll。Restrictions 是默认。
- 未登录的列表墙。卡车路线和过路费：未登录先看弹窗再去 signup，免费账号先看弹窗再去 checkout，会员去 app。Check 和 Call 直接开 app。

不做：

- 网页不画卡车路线，也不画「避开过路费」的那条线。
- 网页不放 app 里那一排路线开关（Truck Route、Hazmat、Avoid Tolls、Tunnels、Dirt Roads、U-Turns、Ferries）。开关拨了不会改这条线，就是假的。
- 不在网页上写出收费站名字、付款方式和金额。5 轴金额留在 app，和收费机构核对之后再说。
- 不把其他 511 警报写进结果页，包括藏在 HTML 里。
- 不发未核对的预报，不写地磅开没开，不说「剩下的路都通的」。
- 上线后按司机填的起点、终点和最多 3 个途经点计算。空的途经点不标在地图上，填了的按 1、2、3 标号。
- 现在这版原型的结果数字固定是 Rockford, IL → New York, NY：6 个限高、38 个地点、8 个相机。这是评审样例，用来对墙和文案。技术不要把「结果页不重算」做成上线行为。点 Check this route 在原型里仍出这条样例；上线出的是他刚填的那一趟。

## 4. 结果页结构

地图：Leaflet + Esri 街道图。路线颜色 `#005EE9`。起点、终点用现有的 start / destination 图标。限高是黄色高度图标加白底牌上的标高。Map 和 Satellite 是地图底部两颗分开的胶囊。缩放是右下角两个方按钮。地点钉用线上的类型图标和品牌图标，32px，品牌图裁成圆。列表用线上的附近卡片：40px 图标位、32px 图、14×16 内边距、12px 圆角。地点图标外面不要再套一层圆。主按钮用站点蓝，不要绿色按钮。

检查之后，地图标出这个身份能看见的全部限高、地点和相机。收费点不标。地图上方四个筛选和 Tab 用同样的词：All、Restrictions、Places、Cameras。默认 All。选一个，地图和左栏一起只留这一层。左栏打开时仍停在 Restrictions。All 或 Places 时，地图顶部还有地点分类菜单，和左栏是同一个筛选，带这一趟的数量。选 Toll 不在这四个里，收费点保持不标。

按钮全大写，和站点按钮一致。标题和设置名用词首大写。源文案保持正常大小写，由样式转成大写。Tab、芯片、设置名不大写。

起点和终点各一行城市，才能放进 456px。Tab 上的数字贴在词旁边，不能压住词。数字对所有身份都用警告色。

三条路线用线上结果页那一整条托盘，不要拆成三张各自描边的卡片。选中的小车路线是小车图标、`Car Route`、蓝边和浅蓝底，时间和里程居中。两条卡车路线是卡车图标、26px 的锁、`Members only`，这四个字是站点蓝、半粗，不是灰色。会员不显示锁，写成 `Open` 和 `In the app`，也都是站点蓝。不要蓝点，不要名字旁边的线框锁。卡片和 `Save route` 之间不写字。Joliet 那座桥只出现在下面的限高区。

### Restrictions

先写会挡住标准车的那一座：Joliet 的 US-30，净空 13 ft 1 in，标准车高 13 ft 6 in。页面上写 `The US-30 bridge in Joliet has 13 ft 1 in of clearance, 58 miles from Rockford. A standard rig is 13 ft 6 in tall.` 标题是 `A standard rig does not clear this car route`。然后是「The truck route goes around this bridge.」不写封路。封路是 app 里的 511 alert，网页没有接到同一条状态之前不写。

这 6 条的标高都在 13 ft 6 in 或以下。高于 13 ft 6 in 的不进这条列表，也不写 Tight fit。低于 13 ft 6 in 的标题是 `Won’t clear a standard rig`，Joliet 那条右侧写 `Stops you`，其余写 `Won’t clear`。正好 13 ft 6 in 的标题和右侧都写 `At the limit`。样本是：Joliet 13 ft 1 in，Gary 13 ft 2 in，Gary 以东 13 ft 4 in，Cleveland 以西 13 ft 5 in，俄亥俄东部 13 ft 6 in，Stroudsburg 13 ft 6 in。落地页那句是 `Overpasses at or under 13 ft 6 in of clearance, and the height on the sign.`

未登录只渲染 3 条，下面不留多余的半行。第一条的标高可读。后两条的标高盖住，盖住的数字不能是真标高。地图上的钉和悬停也不露出被盖住的标高。地图不标 Closed，这一页不报封路。Tab 和统计都写 6，按钮写 `See all 6 clearances`，点开注册墙。不要灰徽章、灰说明，也不要只写「See 3 more」。免费账号和会员看这一页上的全部 6 条。

会员卖的是卡车路线，在 app 里开。网页只做按钮。点 Truck Route 1、Truck Route 2，或「The truck route goes around this bridge.」，走下面同一道会员墙，不另做一面只有说明、没有注册的弹窗。

### Places

未登录只看当前分类的前 3 家，不翻页，地图只标这 3 家。第一条卡片是完整的。后两条保留店名，出口那一行盖住，盖住的文字不能是真的出口。每张卡都有 Check 和 Call，三个身份都直接去 app，不先要账号。列表上方写「3 of 6 truck stops on this route」，All 写「3 of 38 places on this route」。按钮写总数，例如 `See all 6 truck stops`、`See all 38 places`。不放不在这一趟上的赞助卡，不编评分。卡片样子不变。

排序：付费商家永远在最前，可以指定放在上面。同一档再按沿途里程。Parking 里 Reserved parking 排在其他停车前面，仍排在付费商家后面。样例里 `TA — Bloomsburg, PA` 是付费商家，所以它在 All 和 Truck stops 的第一条。`Reserved parking — Gary, IN` 是 Parking 的第一条。免费账号和会员看全部，分页。Check 和 Call 对所有身份都直接开 app，不先要账号。Save route 的按钮跟线上一样，是 `Save route`，存上之后是 `Saved`。未登录开现有账号墙，标题和那一句见下面那张表。免费账号和会员不弹墙。

### Cameras

Tab 的名字是 Cameras。不是 Road conditions，也不是 511。

这一层不写封路，不写事故，不写更新时间。标题下只一句：Check the cameras on this route. 数量行用同一套词，例如 `3 of 8 cameras on this route`。不写 on the drive。 这是普通说明，不是警告色块，也不在列表下再放一颗 Open in the Trucker Path app。不把第一句写成在 Trucker Path app 里看，也不在这一层放 `I-80 traffic cameras`。那是高速目录，不是这一趟的相机。单条相机的墙写 A free account lets you watch this camera. 看全部写 A free account lets you watch every camera on this route. 照片上的按钮才写去 app。 先列这一趟的相机位置。未登录 3 个位置，按钮 `See all 8 cameras`。这 3 张图不盖，因为现场画面在 app，网页本来就没有直播。未登录点一条相机，出免费账号的注册墙，不是会员墙。照片上写 `Log in to watch`。弹窗用现有账号墙。免费账号和会员看全部位置，点了去 app，按钮写 `Watch in the app`。看相机不收费，也不进过路费订单。其他警报不出现。`I-80 traffic` 和 `California traffic` 这种路况词不在这一层接，去 `/traffic/`，见《网页相机和路况》。

相机只给美国 IP 看。这是上线规则，不是这份评审原型的行为。原型里的相机一直画出来，方便对文案。上线时，结果页、`/traffic-cameras/` 的聚合页、高速页、州页同一条。请求 IP 在美国，才把相机地点、照片、数量、`See all` 和地图上的相机钉写进 HTML。美国以外的请求，这些内容不出现在 HTML 里，结果页不渲染 Cameras 这个 Tab。页面上不写原因，不写「你的地区不可用」。白名单不写在本文，也不写在页面上。我们另开一条需求给技术加白名单。白名单里的 IP 按美国 IP 渲染。路况页没有相机名单，不受这一条限制。

保存和保存一个地点是同一套，不另做一套。未登录点 Save，出保存地点那面账号墙，成功后这条相机写进账号 Saved 的 Cameras。不写进 Places，也不推进过路费订单。已登录点的是地点那颗书签，写入或取消。网页上没有画面。要看画面，去 Trucker Path app 的 Address Book。Saved 这一页怎么加，见第 8 节。

### Toll

未登录、免费账号、会员都看不到收费站名字、金额和地图上的收费点。

收费卡不写站名、金额、付款方式。那一行是 `Estimated tolls for this run, and the extra time and distance if you go around them.` 未登录和免费账号的按钮是 `See the tolls`。会员是 `Check your toll in the app`。卡下：`Avoid Tolls is a switch in the app, with the other route options.`

注册和登录用现在的 signup/signin，不新做弹窗，也不在本文重写按钮、邮箱、密码和墙底。邮箱验证用账号系统现成的那一步。这一页只新加标题和那一句。

| 从哪进来 | 标题 | 那一句 | 走完 |
| --- | --- | --- | --- |
| `Save route` | `Save this route` | `Sign in or create an account to save this route.` | 免费账号，留在这一页，不进订单。按钮变成 `Saved`。网页这一下不写进手机上的同一条路线。 |
| `See all 6 clearances`、`See all N places` | `See the rest on this page` | `An account lists the other clearances, the other places, and every camera location on this page.` | 免费账号，留在这一页，列表打开。不进订单。 |
| 一条相机 | 点名那一台 | `A free account lets you watch this camera.` | 免费账号，不进订单。已登录去 app，按钮 `Watch in the app`。 |
| `See all 8 cameras` | `See all 8 cameras` | `A free account lets you watch every camera on this route.` | 同上。 |
| 保存一个地点 | `Save {name}` | `Sign in or create an account to save this place.` | 留在当前 Tab。不跳走，不进订单。不写手机上已经有同一条。 |
| 保存一台相机 | `Save {name}` | `Sign in or create an account to save this camera.` | 留在当前 Tab。画面在 App 里打开，不写成两端已经同步。 |

### 会员

落地页 `Start 7 days free` 不弹窗，去 signup，`utm_content=tpw_planner_membership`。

结果页这张窗和 `Save this route` 是同一张账号框：居中，一句正文，下面是账号按钮。保存沿用书签插画。Truck Route 用低桥绕行动效，See the tolls 保留收费杆，Avoid 用避开收费路段动效。脚注说明这些按钮是去会员，不写 Free。不把一座桥写成所有卡车路线的理由。

| 点的 | 标题 | 正文 |
| --- | --- | --- |
| Truck Route 1、Truck Route 2 | `Plan the route for your truck` | `The truck route and turn-by-turn directions come with membership in the Trucker Path app.` |
| The truck route goes around this bridge | 同上 | `This route goes around the 13 ft 1 in bridge on US-30 in Joliet. It comes with membership in the Trucker Path app.` 只有算出来的路线确实绕开这座桥才写。 |
| See the tolls、收费卡 | `See the tolls on this run` | `The estimated tolls for this run, and the extra time and distance if you go around them, come with membership in the Trucker Path app.` |
| Avoid | `Go around the tolls` | `The extra time and distance if you go around the tolls on this run come with membership in the Trucker Path app.` |

| 身份 | 脚注 | 点完去 |
| --- | --- | --- |
| 未登录 | `Sign in or create an account to continue to membership.` 然后 Google、Apple、Email。 | signup。卡车路线 `tpw_planner_inline`，过路费 `tpw_planner_toll`。不在这一页变成会员。 |
| 免费账号 | `This continues to membership options.` 按钮 `Continue to membership`，样式和账号按钮一样。没有 Google、Apple、Email。 | `checkout?seats=1` |
| 会员 | 不弹这面窗。路线卡 `In the app`。过路费按钮 `Check your toll in the app`。 | app |

关掉未登录的窗，仍是未登录。限高、地点、相机、保存只变成免费账号，留在这一页。

### 途经点

`+ Add a stop` 在落地页表单和结果页表单上都有，和 app 里加一个 waypoint 是同一个功能。最多 3 个，加在起点和终点之间。空的不标在地图上。填了的按 1、2、3 标号。删掉用这一行的 ×。上线向 app 要现成的途经点接口，不要在网页另造一套途经点。原型只把名字留在表单上，Check this route 仍出 Rockford 样例，不按途经点重算。

## 5. 文案

会员文案和弹窗以上面那张表为准，和 `Save this route` 同一张框。过路费这一层的标题是 `Tolls on This Run`。正文是 `Estimated tolls for this run, and the extra time and distance if you go around them.` 不写成 `See What This Run Costs`，也不写成 `The Tolls Are in the App`。不写价格，不写付款方式，不写没核对过的 `no credit card`。

## 6. 搜索

这一页只承接 `truck route planner`。搜索结果里的标题是 `Truck Route Planner — Check Low Bridges | Trucker Path`。页面上的 H1 是 `Will your truck clear? Check it before you roll.` 眉题是 `Truck route planner`，查询词留在标题和眉题上，不拿产品名当大标题。第一句是线上原文 `We show you the route a car GPS would give you, and the low bridges and weight limits we know about on it.` 第二句是 `The same check shows the truck stops, parking, and traffic cameras along it.` 少了 `Enter a start and end point`。不写 `You see`，不缩成只剩一座桥，也不把地点和相机用 and 接进第一句。问句用司机会搜的那句，答案第一句就是能被引用的事实，和 FAQ 结构化数据同一句。卡车停、停车、柴油的细项，以及会员里的卡车路线和过路费，写在第一页标题下面的那一节。按钮下面：`Free to check. No account needed.` 以及 `Checked against a standard rig: 13 ft 6 in tall, 80,000 lbs, 5 axles.` 不写 verified。按钮仍是 `Check this route`。顶栏 `Get a Demo` 是现有站点头，和 truckerpath.com 这一页一样，这一版不改头。

FAQ 的问法按司机和搜索会问的句子写。页面上的答案和 FAQ 结构化数据是同一句。能被引用的事实只有这几条：Google Maps 在美国没有卡车模式，也没有身高和体重栏；这一页列出汽车路线上的限高、限重、卡车停和相机；它不画卡车路线；检查本身不要账号；免费账号看完这一页的限高、地点和相机位置；`Membership includes the truck route.` 试用 7 天，从开始会员那一步起算，不是建免费账号的那一步。这一页不写价格。线上已经在答的问句留下，答案按这一页能兑现的写。`How do I avoid low bridges on my route?` 的答案是 `This check shows the low bridges on the car route, with the height on the sign. A free account shows every low bridge on this page. The truck route around those bridges comes with membership.` `What truck size is this checked against?` 的答案是 `A standard rig: 13 ft 6 in tall, 80,000 lbs, 5 axles.` `What does the truck route planner check?` 的答案是 `The truck route planner lists the low bridges and weight limits on the car route. The same check shows the truck stops, parking, diesel, and cameras along it.` `Where is the truck route?` 的答案是 `The truck route comes with membership in the Trucker Path app. This page shows the bridge or the weight limit that stops a standard rig.` 不写 `In the Trucker Path app, with membership.` 那句只说在 app 里。不写这一页本身是一条 truck-safe route。不写 `You see`。

落地页可索引。原型文件上的 `noindex` 只为了这台预览不被收成正式页，上线拿掉。用户自己查出来的结果页不索引，避免每一对城市都变成一页。Rockford 到 New York 这条样例，等有稳定地址再单独给可索引的一页，不在这一版把所有结果页放开。

结果页要能被引用的句子是 Joliet 这座桥的标高。不写封路。相机页负责公路本身，不负责这一趟封没封。

落地页会员区用线上地点页那张卡车卡片：圆角 14px，卡车照片，标题 30px，一句正文，按钮带箭头，右边四行白字加箭头。不铺满一条深色说明带。眉题 `Membership`。标题 `Directions for your truck`。正文 `They follow the truck's height and weight, around the low bridges and limits that stop it.` 右栏 `On that route`。四行：`Tolls before the booth` / `The cost on the route, and the time and miles if you go around.` `Turn-by-turn` / `The turns follow that route.` `Parking ahead` / `Parking predictions for the stops along that route.` `Where the signal drops` / `The map for that route stays on the phone.` 四行和按钮都去会员。停车预测和离线地图是 Gold 会员里这条路线的两项，地磅不写。按钮 `Start 7 days free`。不写某一座桥，不写 this run，不写成清单。实时车位、油价、地磅是免费能力，不写进这一块。停车预测和离线地图写。点过之后的 sheet 仍说明这页交不出那条路线。

## 7. 埋点

原型不打这些事件。技术上线时按这一节接到 775201。事件名和属性照下面写，不要在原型里先造一套。

### 7.1 沿用什么

全部打进 775201。和地点页、服务页用同一套事件，不平行再起名字：

| 事件 | 用来记什么 |
| --- | --- |
| `Web Page View` | 一次页面到达 |
| `Web Module Impression` | 一块内容进入视口 |
| `Web CTA Click` | 一次点击 |
| `Web POI List Impression` | 沿途地点里真正渲染出来的那几家 |
| `Sign Up Result` | 注册或登录的结果。已有事件，不要再造一个「注册成功」 |

`Sign Up Result` 现在的取值必须照抄：`Result` 是 `Success` 或 `Failed`。已有的 `Source=planner` 配 `Source Context=inline` 或 `nav`，和这条新网页分开。上线前让数据看一眼那条 `planner` 是不是旧的路线页。如果是同一页，就继续用 `Source=planner`，只用 `Source Context` 区分入口，并改掉下面的 `web_planner`。在确认之前，这条网页用新的 Source，避免和那 50 来次旧注册混成一条漏斗。

已有、这里要继续填的属性：`Site`、`Page Type`、`Page Path`、`Page Tree`、`Layout`、`Is Indexable`、`Module Name`、`Module Position`、`CTA Name`、`CTA Module`、`CTA Intent`、`CTA Text`、`CTA Position`、`Destination`、`Destination Type`、`List Count`、`List Module`、`Rank`、`POI Type`、`POI ID`、`POI Name`、`Highway`、`utm_source`、`utm_medium`、`utm_campaign`、`utm_content`、`utm_term`。

`Page Variant` 已经被服务品类占用（truck-stops、truck-repair 这种）。身份不要写进 `Page Variant`。

`City` 是 Mixpanel 从 IP 解析的城市。起点终点不要写进 `City`。

漏斗一律再滤 `Web Traffic Class = human`。这个属性已经存在，用来去掉内部 IP 和爬虫。不要在事件里再算一遍。

### 7.2 新增属性

 lexicon 里现在没有，需要加，而且只加这些：

| 属性 | 类型 | 取值 | 为什么要单列 |
| --- | --- | --- | --- |
| `Account Role` | string | `guest`、`free`、`member` | 同一页三种墙，漏斗必须能切开 |
| `Route Label` | string | 表单上的城市文字，例如 `Rockford, IL -> New York, NY` | 不能占用 IP 城市 |
| `Stop Count` | number | 0 到 3 | 看途经点有没有人用 |
| `List Total` | number | 按钮上的总数，例如 6、38、8 | `List Count` 只表示这次画出来的行数 |
| `Covered` | boolean | 这一行的关键事实是不是被盖住 | 只记有没有盖，不记被盖住的真值 |
| `Tab` | string | `restrictions`、`places`、`cameras`、`toll` | Tab 切换不是新的页面浏览 |
| `Opened From` | string | 打开注册墙或订单的那个 `CTA Name` | 和 `Sign Up Result` 的 `Source Context` 用同一个词 |

### 7.3 什么时候算一次浏览

`Web Page View` 只在这两种时候打：

- 落地页加载完成。`Page Type=route_planner_landing`，`Is Indexable=true`。
- 检查成功、结果页第一次画出来。`Page Type=route_planner_result`，`Is Indexable=false`。

不打的情况：切换四个 Tab、打开或关掉弹层、地图缩放、原型身份切换、同一结果上改筛选后再切回来。那些都是点击或模块曝光。

每次浏览都带：`Site=truckerpath.com`，`Layout=wide` 或 `narrow`（栏和地图并排是 wide，叠成一列是 narrow），`Account Role`，`Page Tree=truckerpath/route-planner` 或 `truckerpath/route-planner/result`。结果页再带 `Route Label`、`Stop Count`。能确定主要州际公路时带 `Highway`，不能确定就不填，不要猜。

### 7.4 模块曝光

`Web Module Impression` 在这块有 50% 进入视口时打一次。同一次页面浏览里，同一 `Module Name` 只打一次。弹层在打开时打，不算进页面滚动。

| Module Name | 什么时候 | 要带的数 |
| --- | --- | --- |
| `hero_form` | 落地页表单可见 | `Stop Count` |
| `route_choices` | 三条路线卡片可见 | |
| `restrictions_summary` | 限高结论可见。这一段不写封路 | |
| `restrictions_list` | 限高列表可见 | `List Count` 是画出来的行数，`List Total=6` |
| `places_list` | 地点列表可见 | `List Count`、`List Total`、`POI Type` 为当前分类 |
| `cameras_list` | 相机列表可见 | `List Count`、`List Total=8` |
| `toll_wall` | 收费卡可见。会员也是这一张，按钮文案换成 `Check your toll in the app`。不另做一块。 | 不带金额 |
| `membership_pitch` | 落地页底部会员带可见 | |
| `signup_wall` | 注册弹层打开 | `Opened From` |
| `membership_order` | 不在这一页打。订单是现有 checkout。 | |
| `app_sheet` | 去 app 的弹层打开 | `Opened From` |

地点列表另外打 `Web POI List Impression`，`List Module=places_list`。`POI ID` 和 `POI Name` 只包含这次真的画出来的卡。被墙挡住、没有渲染的店不进这个数组。`Rank` 是它们在当前页上的顺序。

限高和相机不走 POI 事件。

### 7.5 点击

`Web CTA Click` 每次点击一条。`CTA Intent` 只用已经在线上出现的三个词：`navigation`、`conversion`、`utility`。

| CTA Name | Intent | CTA Module | 点了之后 | Destination Type |
| --- | --- | --- | --- | --- |
| `check_route` | navigation | `hero_form` | 出结果页 | `route_result` |
| `add_stop` | utility | `hero_form` | 多一个空途经点 | |
| `remove_stop` | utility | `hero_form` | 删一个途经点 | |
| `select_car_route` | navigation | `route_choices` | 保持小车路线 | |
| `select_truck_route` | conversion | `route_choices` | 未登录先开弹窗，点继续去 signup，`utm_content=tpw_planner_inline`。免费账号先看同一句，按钮去 checkout。会员去 app。`CTA Text` 区分 `truck_route_1`、`truck_route_2` 和 `avoids_bridge`。只有 `avoids_bridge` 提 Joliet 那座桥。 | 未登录点继续后是 `signup`，免费账号是 `checkout`，会员是 `app` |
| `membership_pitch` | conversion | `membership_pitch` | 落地页 `Start 7 days free`。未登录去 signup，`utm_content=tpw_planner_membership`。免费账号去 `/checkout?seats=1`。已是会员的按钮是 `Open in the app`。这一下不是 `start_trial`。 | 未登录是 `signup`，免费账号是 `checkout`，会员是 `app` |
| `see_cameras` | conversion | `camera_cards` | 落地页和 `/traffic-cameras/` 卡片上的 `See cameras`。未登录开免费账号墙，标题 `See the {road} cameras`，那一句 `These traffic cameras open in the Trucker Path app.` 已登录去 app。点路名仍进高速页，不打这一下。 | 未登录是 `account`，已登录是 `app` |
| `save_route` | conversion | `route_choices` | 未登录开注册墙；已登录只出「已保存」 | 未登录是 `account`，已登录空 |
| `tab` | navigation | `along_tabs` | 换层。`Tab` 写目标层 | |
| `see_all_clearances` | conversion | `restrictions_list` | 开注册墙 | `account` |
| `see_all_places` | conversion | `places_list` | 开注册墙。带 `POI Type` 和 `List Total` | `account` |
| `see_all_cameras` | conversion | `cameras_list` | 开注册墙 | `account` |
| `place_check` | conversion | `places_list` | 直接开 app，不先要账号。带 `POI ID`、`Rank` | `app` |
| `place_call` | conversion | `places_list` | 同上 | `app` |
| `camera_row` | conversion | `cameras_list` | 未登录开免费账号墙，不进订单。已登录去 app。带 `Rank`、`Covered=false`。画面不盖 | 未登录是 `account`，已登录是 `app` |
| `road_report` | navigation | `camera_cards` | 落地页那句 `Traffic and road conditions`，去 `/traffic/`。结果页相机层没有这颗，也不要加。 | `road_report` |
| `restriction_row` | conversion | `restrictions_list` | 被盖住的那几行。带 `Rank`、`Covered` | 未登录是 `account` |
| `unlock_tolls` | conversion | `toll_wall` | 未登录和免费账号的按钮文案是 `See the tolls`。未登录先开弹窗，点继续去 signup。免费账号先看同一句，再去 checkout。`utm_content=tpw_planner_toll`。会员的按钮文案是 `Check your toll in the app`，点了去 app | 未登录点继续后是 `signup`，免费账号是 `checkout`，会员是 `app` |
| `toll_card` | conversion | `toll_wall` | 同 `unlock_tolls`，`Opened From=toll_card` | 同上 |
| `toll_avoid` | conversion | `toll_wall` | 同上一行，用来区分他点的是 Avoid 还是 See the tolls | 同上 |
| `open_in_app` | conversion | `app_sheet` | 去商店或深链。会员的过路费按钮仍记 `unlock_tolls`，不要因为文案变成 `Check your toll in the app` 就改名。 | `app` |
| `signup_google` | conversion | `signup_wall` | 走 Google。注册和登录都是这一下 | `account` |
| `signup_apple` | conversion | `signup_wall` | 走 Apple。同上 | `account` |
| `signup_email` | conversion | `signup_wall` | 走邮箱。下一步是密码。已有账号是登录，新客户从这一步 signup。不另打 `login` | `account` |
| `map_focus` | navigation | `map` | 地图筛选。`Tab` 写 `all`、`restrictions`、`places` 或 `cameras`。选中后左栏跟着换，但不另打一次 `tab`，也不另打 `Web Page View` | |
| `map_style` | utility | `map` | `CTA Text` 为 `map` 或 `satellite` | |
| `zoom_in` | utility | `map` | | |
| `zoom_out` | utility | `map` | | |

`CTA Text` 用界面上的英文原文，方便和按钮改字对照。`CTA Name` 不随文案改。

注册墙打开时打 `signup_wall` 的曝光，同时那次点击已经打过 `see_all_*` 或 `save_route`。不要在打开墙时再打一次同样的 `CTA Name`。

### 7.6 注册和会员怎么闭环

账号墙真正成功时，打已有的 `Sign Up Result`。新客户走 Email，成功是邮箱验证码通过，不是密码提交。Google、Apple 是供应商返回成功。验证码失败是 `Result=Failed`。关掉验证、还没通过，不打 Success，也不打 `start_trial`。不新造「验证码成功」事件。

- `Result`：`Success` 或 `Failed`。大小写照现有值。
- `Source`：`web_planner`。确认旧的 `planner` 就是这一页之后，改回 `planner`。
- `Source Context`：打开这面墙的 `CTA Name`，例如 `see_all_clearances`、`see_all_places`、`see_all_cameras`、`see_cameras`、`save_route`、`unlock_tolls`、`toll_card`、`toll_avoid`、`select_truck_route`。`membership_pitch` 不打开墙，来源看 signup 上的 `utm_content=tpw_planner_membership`。
- 成功的同一刻调用 identify，distinct id 换成账号 id。下一次 `Web Page View` 的 `Account Role` 必须已经是 `free` 或 `member`。

限高、地点、相机、保存路线的成功，角色是 `free`，墙关掉，停在原层。没有 `membership_order`，也不打 `start_trial`。

卡车路线和过路费的成功，到离开这一页为止。未登录先看那一句，然后去 signup。免费账号先看那一句，再去 checkout。已经是会员的去 app，留在结果页的下一次浏览仍是 `Account Role=member`。这一页不打 `start_trial`，也不打 `close_order`。试用成功在现有下单页绑卡之后，由那一页已有的事件记。

网页侧不新造「订阅成功」事件，也不在这一页打 `start_trial`、`close_order`、`back_to_route`。安装和付费以账号系统和 AppsFlyer 为准。这一页的会员漏斗停在把人送到 signup 或 checkout。试用成功是现有下单页的绑卡。这一页不记价格，也不记月付、半年付、年付。

### 7.7 禁止进属性的东西

- 被盖住的标高、出口、金额。可以记 `Covered=true` 和 `Rank`，不能记 `13'10"`、真出口、`$11.19` 这种真值。
- 收费站名字、付款方式、任何过路费数字。
- 没有渲染出来的地点 id、相机城市、其余 511 警报原文。
- 原型身份开关。

### 7.8 要建的漏斗

窗口都是 1 天。每条都滤 `Web Traffic Class=human`。

1. 检查：`route_planner_landing` 的浏览 → `check_route` → `route_planner_result` 的浏览。
2. 限高注册：结果页且 `Account Role=guest` → `see_all_clearances` → `Sign Up Result` 且 `Source=web_planner`、`Source Context=see_all_clearances`、`Result=Success`。成功的同一页 `Account Role` 变成 `free`，不要求再打开一次结果页。
3. 地点、相机各做一条，`Source Context` 换成 `see_all_places`、`see_all_cameras`。
4. 会员：`select_truck_route`、`membership_pitch`、`unlock_tolls`、`toll_card` 或 `toll_avoid` 把人送去 signup 或 checkout。未登录的下一页是 signup 的浏览。免费账号的下一页是 checkout。试用成功不在这条网页的事件里接，接到现有下单页的绑卡成功。已经是会员的没有 signup，去 app。
5. 去 app：`place_check`、`place_call`、`camera_row`、`open_in_app`。网页成功就是这次点击。不要在 Mixpanel 里把点击当成安装。

看数时按 `Account Role` 和 `Source Context` 拆开。三个身份混在一个转化率里，墙的效果会被会员的浏览冲掉。

### 7.9 上线前对一下

- 落地页浏览、检查、结果页浏览，三次 distinct id 能串上。
- 未登录点 `See all 6 clearances`，只有一条 `see_all_clearances`，一条 `signup_wall` 曝光。属性里没有第二、第三条的真标高。
- 点 Check 或 Call，没有 `signup_wall`。
- 未登录点 `See the tolls`，下一条是账号墙。点继续去 signup，中间没有 `membership_order`，身份没有变成会员。关掉墙，仍是未登录。
- 从限高注册成功，没有 signup 的跳转，也没有 `membership_order`。
- 落地页 `Start 7 days free` 没有账号墙，直接是 signup 的浏览，`utm_content=tpw_planner_membership`。
- 未登录点 Truck Route 1，打开的是 signup/signin（Google、Apple、Email），不是只有说明的弹窗。点继续去 signup，不是订单。
- Tab 切换不增加 `Web Page View`。
- 内部 IP 和爬虫被 `Web Traffic Class` 滤掉之后，漏斗还在。

## 8. Saved 加 Cameras

在线上已有的 `/account/saved` 加上 Cameras，和 Places、Routes 并排。不新做一页。下图只说明这个 Tab 和空着时的位置。左边栏、升级卡、未登录那一句按线上 Saved，不按原型重画。

![Cameras is the third tab. Empty state is centered.](saved-cameras.png)

未登录打开这一页，仍是线上的 You’re Logged Out，不出现这三个 Tab，也没有写着 0 的空列表。免费账号和会员才看见 Tab。Cameras 旁边的数字是这个账号已经保存的相机数，和 Places、Routes 同一套。

没保存的时候，中间是空态，和 Places 空着时同一套位置：一个标记、标题、两句、一颗按钮。

- 标题：`No cameras saved yet`
- 正文：`This traffic camera opens in the Trucker Path app. Saved cameras are in Address Book.`
- 按钮：`See traffic cameras`，打开 `/traffic-cameras/`

有保存的时候，空态整块消失。下面是列表，一行一个，和一条已保存的地点同一排：左边是名字，有路名就写在名字下面，右边是已经填上的书签。没有照片，没有封路，没有时间。列表上方留一句：`This traffic camera opens in the Trucker Path app. Saved cameras are in Address Book.` 点书签取消，读出来是 `Remove {name} from Saved`。取消到 0，回到上面的空态，数字回到 0。

保存从地点页、结果页、高速页上的那颗书签进来，用保存地点那面现成的账号墙。

| 当时的身份 | 点 Save |
| --- | --- |
| 未登录 | 现有账号墙。标题 `Save {name}`。那一句 `Sign in or create an account to save this camera.` 账号建成或登录成功，这条相机出现在这一页的 Cameras。人留在点保存的那一页。不跳到 Saved，不进订单。不写成 App 里已经有同一台。 |
| 免费账号、会员 | 书签直接写入或取消。不另开说明。 |

一条相机只有名字。没有路名就不编一个地方。不把相机放进 Places。副题和 Open in the App 用线上现成的，不改。网页上不放画面，也不写必须开会员才能看。
