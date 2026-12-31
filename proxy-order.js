const prototypeNow = new Date("2026-12-21T10:03:00");
const pageSize = 10;
const courses = [
  { id: "5", name: "《仲圣经方薪火传承讲座》" },
  { id: "4", name: "元气针灸《问道三十六讲座》" },
  { id: "6", name: "元气针灸《针道无极》" },
];
const pickProductName = "【车前草】1kg/袋5-10mm段2号筛（选）";
const pickProductThumb = "/assets/pick-cheqiancao.jpg";
const pickCourses = [
  { id: "pick-1", name: pickProductName, thumb: pickProductThumb, spec: "切制", place: "安徽孚明", teacher: "涂华新先生", origin: 230, price: 4800 },
  { id: "pick-2", name: "限时秒杀！ 【龙骨】", thumb: "/assets/catalog-longgu-BpvSyd4I.png", spec: "选", place: "宁夏吴忠", teacher: "刘长青先生", origin: 100, price: 9890 },
  { id: "pick-3", name: "热门团购！ 【大黄】", thumb: "/assets/catalog-dahuang-CRqvFs7z.png", spec: "选", place: "", teacher: "涂华新", origin: 500, price: 9981 },
  { id: "pick-4", name: pickProductName, thumb: pickProductThumb, teacher: "刘长青", origin: 16000, price: 16000 },
  { id: "pick-5", name: pickProductName, thumb: pickProductThumb, teacher: "涂华新", origin: 6800, price: 1980 },
  { id: "pick-6", name: pickProductName, thumb: pickProductThumb, teacher: "刘长青", origin: 2980, price: 2980 },
  { id: "pick-7", name: pickProductName, thumb: pickProductThumb, teacher: "刘长青先生", origin: 7800, price: 7800 },
  { id: "pick-8", name: pickProductName, thumb: pickProductThumb, teacher: "刘清华先生", origin: 980, price: 980 },
  { id: "pick-9", name: pickProductName, thumb: pickProductThumb, teacher: "刘长青先生", origin: 7800, price: 7800 },
  { id: "pick-10", name: pickProductName, thumb: pickProductThumb, teacher: "刘溪源", origin: 4800, price: 4800 },
  { id: "pick-11", name: pickProductName, thumb: pickProductThumb, teacher: "涂华新", origin: 3800, price: 3800 },
  { id: "pick-12", name: pickProductName, thumb: pickProductThumb, teacher: "刘长青", origin: 2600, price: 2600 },
  { id: "pick-13", name: pickProductName, thumb: pickProductThumb, teacher: "涂华新先生", origin: 1980, price: 1680 },
  { id: "pick-14", name: pickProductName, thumb: pickProductThumb, teacher: "刘清华先生", origin: 1280, price: 1280 },
  { id: "pick-15", name: pickProductName, thumb: pickProductThumb, teacher: "刘溪源", origin: 3200, price: 3200 },
  { id: "pick-16", name: pickProductName, thumb: pickProductThumb, teacher: "刘长青先生", origin: 2400, price: 2400 },
  { id: "pick-17", name: pickProductName, thumb: pickProductThumb, teacher: "涂华新", origin: 1800, price: 1800 },
  { id: "pick-18", name: pickProductName, thumb: pickProductThumb, teacher: "刘清华先生", origin: 980, price: 980 },
  { id: "pick-19", name: pickProductName, thumb: pickProductThumb, teacher: "涂华新先生", origin: 4200, price: 4200 },
  { id: "pick-20", name: pickProductName, thumb: pickProductThumb, teacher: "刘长青", origin: 3600, price: 3600 },
];
const wenchuangProducts = [
  { id: "wc-1", goodsId: "106", name: "仲圣专属定制 仲圣健康门贴 + 仲圣安康入户地垫（预售）", thumb: "", spec: "", place: "", origin: 59 },
  { id: "wc-2", goodsId: "68", name: "玉灵机 经络按摩梳 立体浮雕中式国风伴手礼 送知己送长辈", thumb: "", spec: "", place: "", origin: 399 },
  { id: "wc-3", goodsId: "95", name: "仲圣经方处方笺", thumb: "/assets/wenchuang-chufang.png", spec: "", place: "", origin: 39 },
  { id: "wc-4", goodsId: "98", name: "元气针灸设计包包单肩百搭典雅潮流两种风格", thumb: "/assets/wenchuang-bag.png", spec: "", place: "", origin: 59 },
  { id: "wc-5", goodsId: "105", name: "一抹唇纹淡 草本特护润唇膏 保湿滋润补水 修护干裂破皮 呵", thumb: "", spec: "", place: "", origin: 69 },
  { id: "wc-6", goodsId: "74", name: "何首乌草本手工洗发皂滋润护发 生发 防断发", thumb: "/assets/wenchuang-soap.png", spec: "", place: "", origin: 39 },
  { id: "wc-7", name: "元气针灸特制：针道八戒金卡饰品手机贴999足金 百福纳吉", thumb: "", spec: "", place: "" },
];
let pickPage = 1;
const pickPageSize = 10;
const createMerchants = ["宛中旗舰店", "仲圣高科旗舰店", "仲圣文创旗舰店", "安徽孚明中药饮片有限公司"];
const merchantFreight = {
  "宛中旗舰店": 12,
  "仲圣高科旗舰店": 10,
  "仲圣文创旗舰店": 8,
  "安徽孚明中药饮片有限公司": 15,
};
const qualificationMerchant = "安徽孚明中药饮片有限公司";
const createCoupons = [
  { id: "cp-1", amount: 5, title: "焕新回归5元无门槛", threshold: 0, start: "2026-10-19", end: "2027-01-17", stackable: true },
  { id: "cp-2", amount: 200, title: "满10000减200", threshold: 0, start: "2026-12-21", end: "2027-03-23", stackable: false },
  { id: "cp-3", amount: 50, title: "满3000减50", threshold: 0, start: "2026-12-21", end: "2027-03-23", stackable: false },
  { id: "cp-4", amount: 100, title: "满5000减100", threshold: 0, start: "2026-12-21", end: "2027-03-23", stackable: false },
  { id: "cp-5", amount: 30, title: "满2000减30", threshold: 0, start: "2026-10-20", end: "2027-01-31", stackable: false },
  { id: "cp-6", amount: 400, title: "满20000减400", threshold: 20000, start: "2026-10-20", end: "2027-01-31", stackable: false },
  { id: "cp-7", amount: 200, title: "满10000减200", threshold: 10000, start: "2026-10-20", end: "2027-01-31", stackable: false },
];
let couponGroupId = 0;
let couponDraft = [];
let nextGroupId = 1;
function emptyCreateGroup() {
  return { id: nextGroupId++, merchant: "", products: [], page: 1, couponIds: [] };
}
let createGroups = [emptyCreateGroup()];
let activeGroupId = createGroups[0].id;
const createProductPageSize = 5;
const periods = [
  { id: "75", name: "2027年第一期传承课程郑州站", courseId: "5" },
  { id: "76", name: "2027年第一期无极课程郑州站", courseId: "6" },
];
const groups = [
  { label: "首页", icon: "home" },
  { label: "人员管理", icon: "people", items: ["人员列表"] },
  {
    label: "订单管理",
    icon: "order",
    open: true,
    items: ["线下课订单", "酒店订单", "线上学习订单", "积分商品订单", "充值订单", "会员卡订单", "代客下单", "退款状态", "优惠退款", "顾问变更审核"],
  },
  { label: "学习中心", icon: "study", items: ["课程管理"] },
  { label: "内容管理", icon: "content", items: ["内容列表"] },
  { label: "短视频管理", icon: "video", items: ["短视频列表"] },
  { label: "发现管理", icon: "discover", items: ["发现列表"] },
  { label: "祈福管理", icon: "bless", items: ["祈福列表"] },
  { label: "导出记录", icon: "export", items: ["导出列表"] },
  { label: "财务管理", icon: "finance", items: ["财务记录"] },
  { label: "拼车", icon: "carpool", items: ["拼车列表"] },
  { label: "评论列表", icon: "comment", items: ["评论管理"] },
  { label: "统计", icon: "stats", items: ["数据统计"] },
];
const icons = {
  home: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2.5 7.2 8 2.8l5.5 4.4V13a1 1 0 0 1-1 1H3.5a1 1 0 0 1-1-1V7.2Z"/><path d="M6.2 14V9.2h3.6V14"/></svg>',
  people: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="5.2" r="2.2"/><path d="M3.4 13c.7-2.4 2.4-3.6 4.6-3.6S11.9 10.6 12.6 13"/></svg>',
  order: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3.2" y="2.4" width="9.6" height="11.2" rx="1.2"/><path d="M5.4 5.4h5.2M5.4 8h5.2M5.4 10.6h3.4"/></svg>',
  study: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2.4 4.2 8 2.6l5.6 1.6v7.2L8 13.4 2.4 11.4V4.2Z"/><path d="M8 2.6v10.8"/></svg>',
  content: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.6" y="3" width="10.8" height="10" rx="1"/><path d="M2.6 6.2h10.8M6.2 6.2V13"/></svg>',
  video: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="2.4" y="3.4" width="11.2" height="9.2" rx="1.2"/><path d="m6.6 6.2 3.4 1.8-3.4 1.8V6.2Z"/></svg>',
  discover: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="8" cy="8" r="5.4"/><path d="m9.8 6.2-1.2 3.2-3.2 1.2 1.2-3.2 3.2-1.2Z"/></svg>',
  bless: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M8 13.4 3.4 8.8A2.8 2.8 0 0 1 8 5.2a2.8 2.8 0 0 1 4.6 3.6L8 13.4Z"/></svg>',
  export: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M8 2.8v7.2M5.4 7.4 8 10l2.6-2.6"/><path d="M3.2 12.6h9.6"/></svg>',
  finance: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3.2 12.4V7.2M6.4 12.4V4.6M9.6 12.4V8.2M12.8 12.4V3.6"/></svg>',
  carpool: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 10.2 4.4 6.4h7.2L13 10.2v2.2H3v-2.2Z"/><circle cx="5.2" cy="12.4" r=".8"/><circle cx="10.8" cy="12.4" r=".8"/></svg>',
  comment: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 3.4h10v7.2H7.2L4.2 13V10.6H3V3.4Z"/></svg>',
  stats: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 12.6V8.4M6.5 12.6V5.2M10 12.6V7M13.2 12.6V3.8"/></svg>',
};

const seedRows = [
  { id: "23124", phone: "13523233479", amount: 19800, expect: 19800, courseId: "5", coursePerson: "何广云", periodId: "75", periodPerson: "何广云", created: "2026-12-21 11:50:25", deadline: "2026-12-22 11:50:25", operator: "孙俪", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "23121", phone: "18228348858", amount: 300, expect: 300, courseId: "5", coursePerson: "", periodId: "75", periodPerson: "张利容", created: "2026-12-21 09:53:16", deadline: "2026-12-22 09:53:16", operator: "倪远远", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "23111", phone: "13849951217", amount: 300, expect: 300, courseId: "5", coursePerson: "", periodId: "75", periodPerson: "程丽丽", created: "2026-12-21 09:04:46", deadline: "2026-12-22 09:04:46", operator: "龚腊月", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "23088", phone: "15886239155", amount: 4800, expect: 4800, courseId: "4", coursePerson: "张艳梅", periodId: "", periodPerson: "", created: "2026-12-18 20:03:13", deadline: "2026-12-23 20:03:13", operator: "孙俪", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "23029", phone: "13623778582", amount: 300, expect: 300, courseId: "5", coursePerson: "", periodId: "75", periodPerson: "张哲德", created: "2026-12-17 15:50:08", deadline: "2026-12-18 15:50:08", operator: "刘妍娇", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "23004", phone: "18961355059", amount: 300, expect: 300, courseId: "5", coursePerson: "", periodId: "75", periodPerson: "韩重森", created: "2026-12-16 15:37:15", deadline: "2026-12-17 15:37:15", operator: "李桂红", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "22986", phone: "15953412975", amount: 300, expect: 300, courseId: "6", coursePerson: "", periodId: "76", periodPerson: "范吴", created: "2026-12-16 09:33:21", deadline: "2026-12-17 09:33:21", operator: "吴丽", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "22985", phone: "15953412975", amount: 300, expect: 300, courseId: "5", coursePerson: "", periodId: "75", periodPerson: "范吴", created: "2026-12-16 09:32:22", deadline: "2026-12-17 09:32:22", operator: "吴丽", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "22978", phone: "15964087001", amount: 0, expect: 0, courseId: "5", coursePerson: "卫宝荣", periodId: "75", periodPerson: "卫宝荣", created: "2026-12-15 17:07:24", deadline: "2026-12-16 17:07:24", operator: "吴丽", type: "线下收款", audit: "驳回", status: "pending", kind: "course" },
  { id: "22976", phone: "13582848495", amount: 300, expect: 300, courseId: "6", coursePerson: "", periodId: "76", periodPerson: "马春良", created: "2026-12-15 15:51:37", deadline: "2026-12-16 15:51:37", operator: "沈苗", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
  { id: "22975", phone: "13582848495", amount: 300, expect: 300, courseId: "5", coursePerson: "", periodId: "75", periodPerson: "马春良", created: "2026-12-15 15:50:49", deadline: "2026-12-16 15:50:49", operator: "沈苗", type: "普通下单", audit: "待支付", status: "pending", kind: "course" },
];

function pad(n) { return String(n).padStart(2, "0"); }
function formatTime(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}
function courseOf(id) { return courses.find((item) => item.id === id) || pickCourses.find((item) => item.id === id) || wenchuangProducts.find((item) => item.id === id); }
function merchantProducts(merchant) {
  return merchant === "仲圣文创旗舰店" ? wenchuangProducts : pickCourses;
}
function priceText(value) {
  return value === undefined || value === "" ? "" : `¥${value}`;
}
function stockText(value) {
  return value === undefined || value === "" ? "" : `${value} 袋`;
}
function groupUnit(group) {
  return group.merchant === "仲圣文创旗舰店" ? "个" : "袋";
}
function showsMemberDiscount(merchant) {
  return merchant !== "安徽孚明中药饮片有限公司";
}

function showsPlace(merchant) {
  return merchant !== "仲圣文创旗舰店" && merchant !== "仲圣高科旗舰店" && merchant !== "宛中旗舰店";
}
function periodOf(id) { return periods.find((item) => item.id === id); }
function dash(value) { return value ? value : "-"; }

function buildRows() {
  const rows = seedRows.map((row) => ({ ...row }));
  const names = ["张利容", "程丽丽", "张艳梅", "张哲德", "韩重森", "范吴", "卫宝荣", "马春良"];
  const operators = ["倪远远", "龚腊月", "孙俪", "刘妍娇", "李桂红", "吴丽", "沈苗"];
  for (let i = 0; i < 629; i += 1) {
    const id = 22974 - i;
    const course = courses[i % courses.length];
    const period = periods.find((item) => item.courseId === course.id) || periods[0];
    const created = new Date(prototypeNow.getTime() - (i + 12) * 3600 * 1000);
    const deadline = new Date(created.getTime() + 24 * 3600 * 1000);
    const person = names[i % names.length];
    rows.push({
      id: String(id),
      phone: `13${String(800000000 + i).slice(0, 9)}`,
      amount: course.id === "4" ? 4800 : 300,
      expect: course.id === "4" ? 4800 : 300,
      courseId: course.id,
      coursePerson: course.id === "4" ? person : "",
      periodId: course.id === "4" ? "" : period.id,
      periodPerson: course.id === "4" ? "" : person,
      created: formatTime(created),
      deadline: formatTime(deadline),
      operator: operators[i % operators.length],
      type: "普通下单",
      audit: "待支付",
      status: "pending",
      kind: "course",
    });
  }
  rows.push(
    { id: "14283", userId: "604", userName: "张三", phone: "18224525084", unitId: "394", unitName: "白尔雅口腔门诊部", amount: 900, discount: 100, expect: 927, payMethod: "对公转账", tradeNo: "2133128708868542464", advisorId: "309 : 韩颢庭", orderStatus: "待审核", afterSale: "未退款", refund: 0, source: "小程序", note: "", created: "2026-12-16 17:14:50", finished: "", status: "pending", kind: "product", viewPhone: "18639021291", viewUserName: "太阳", receiver: "张三", receiverPhone: "18224525084", address: "河南省郑州市中原区高新区玉兰雅庭1幢1层白尔雅口腔门诊部", purchaser: "", merchant: "安徽孚明中药饮片有限公司", merchantLogo: "/assets/account.png", kinds: 10, countdown: "00:00:00", userMessage: "", products: [{ image: "", type: "中药饮片", id: "1293", genericName: "桂枝", name: "热门团购！【桂枝】", spec: "选", quantity: "10袋", unitPrice: "90", amount: "900", batch: "230605", soldAt: "-", cert: "-", form: "-", holder: "-" }] },
    { id: "14280", userId: "951", userName: "卿卿", phone: "16464646466", unitId: "", unitName: "", amount: 3782, discount: 0, expect: 3893, payMethod: "微信支付", tradeNo: "2133124543689850880", advisorId: "", orderStatus: "待支付", afterSale: "未退款", refund: 0, source: "小程序", note: "", created: "2026-12-16 16:58:17", finished: "", status: "pending", kind: "product", viewPhone: "16464646466", viewUserName: "卿卿", receiver: "", receiverPhone: "", address: "", purchaser: "", merchant: "", merchantLogo: "", kinds: "", countdown: "", userMessage: "", products: [] },
    { id: "14277", userId: "94915", userName: "郭笑语", phone: "15003830209", unitId: "1193", unitName: "动感超人诊所", amount: 129, discount: 0, expect: 172, payMethod: "对公转账", tradeNo: "2133119375904669696", advisorId: "", orderStatus: "已完成", afterSale: "未退款", refund: 0, source: "小程序", note: "", created: "2026-12-16 16:37:45", finished: "2026-12-16 16:55:15", status: "done", kind: "product", viewPhone: "15003830209", viewUserName: "新用户0209", receiver: "郭笑语", receiverPhone: "15003830209", address: "北京市市辖区东城区动感街道888", purchaser: "", merchant: "安徽孚明中药饮片有限公司", merchantLogo: "/assets/account.png", kinds: 3, countdown: "", invoiceChecked: true, userMessage: "", voucherSerial: "-", voucherImage: "/assets/voucher-receipt.png", voucherMessage: "-", products: [{ image: "", type: "中药饮片", id: "1292", genericName: "干姜", name: "【干姜】", spec: "选", quantity: "2袋", unitPrice: "55", amount: "110", batch: "260265", soldAt: "2026-12-16", cert: "-", form: "-", holder: "-" }, { image: "", type: "中药饮片", id: "1301", genericName: "合欢皮", name: "【合欢皮】1kg/袋 5-10宽丝3号筛（精选）", spec: "切制", quantity: "1袋", unitPrice: "19", amount: "19", batch: "250601", soldAt: "2026-12-16", cert: "-", form: "-", holder: "-" }] },
    { id: "14237", userId: "604", userName: "张三", phone: "18224525084", unitId: "394", unitName: "白尔雅口腔门诊部", amount: 7930, discount: 30, expect: 0, payMethod: "微信支付", tradeNo: "2132384211477991424", advisorId: "309 : 韩颢庭", orderStatus: "已完成", afterSale: "未退款", refund: 0, source: "App", note: "", created: "2026-12-14 15:56:28", finished: "2026-12-14 15:57:11", status: "done", kind: "product", viewPhone: "18224525084", viewUserName: "张三", receiver: "", receiverPhone: "", address: "", purchaser: "", merchant: "", merchantLogo: "", kinds: "", countdown: "", invoiceChecked: false, userMessage: "", products: [] },
    { id: "14236", userId: "604", userName: "张三", phone: "18224525084", unitId: "394", unitName: "白尔雅口腔门诊部", amount: 7480, discount: 30, expect: 0, payMethod: "微信支付", tradeNo: "2132383350387380224", advisorId: "309 : 韩颢庭", orderStatus: "已完成", afterSale: "未退款", refund: 0, source: "App", note: "", created: "2026-12-14 15:53:03", finished: "2026-12-14 15:54:38", status: "done", kind: "product", viewPhone: "18224525084", viewUserName: "张三", receiver: "", receiverPhone: "", address: "", purchaser: "", merchant: "", merchantLogo: "", kinds: "", countdown: "", invoiceChecked: false, userMessage: "", products: [] },
  );
  return rows;
}

const nav = document.getElementById("side-nav");
const menuSearch = document.getElementById("menu-search");
const sidebar = document.querySelector(".sidebar");
const workspace = document.querySelector(".workspace");
const bodyEl = document.getElementById("proxy-body");
const pagerEl = document.getElementById("proxy-pager");
const mask = document.getElementById("proxy-mask");
const dialog = document.getElementById("proxy-dialog");
const dialogTitle = document.getElementById("dialog-title");
const dialogBody = document.getElementById("dialog-body");
const dialogFoot = document.getElementById("dialog-foot");
const toastEl = document.getElementById("proxy-toast");
const proxyPage = document.getElementById("proxy-page");
const placeholder = document.getElementById("proxy-placeholder");
const orderTab = document.getElementById("order-tab");
const orderView = document.getElementById("order-view");
const viewTab = document.getElementById("view-tab");
const createTab = document.getElementById("create-tab");
const createPage = document.getElementById("proxy-create");
let viewingId = "";
let creating = false;

let openGroups = Object.fromEntries(groups.filter((group) => group.items).map((group) => [group.label, !!group.open]));
let currentMenu = "代客下单";
let rows = buildRows();
let kind = "course";
let status = "pending";
let page = 1;
let applied = { id: "", phone: "", course: "", period: "", type: "", audit: "" };
let draft = { ...applied };
let nextId = 23125;
let nextProductId = 14284;

function toast(text) {
  toastEl.hidden = false;
  toastEl.textContent = text;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { toastEl.hidden = true; }, 1800);
}

function renderNav() {
  const keyword = menuSearch.value.trim();
  nav.innerHTML = groups.map((group) => {
    const items = (group.items || []).filter((item) => !keyword || item.includes(keyword) || group.label.includes(keyword));
    if (keyword && !group.label.includes(keyword) && items.length === 0) return "";
    const open = keyword ? true : !!openGroups[group.label];
    const parentCurrent = !group.items && currentMenu === group.label;
    const children = group.items ? `<div class="nav-children"${open ? "" : " hidden"}>${items.map((item) => `<button type="button" class="nav-child${currentMenu === item ? " current" : ""}" data-menu="${item}">${item}</button>`).join("")}</div>` : "";
    return `<div class="nav-group"><button type="button" class="nav-parent${parentCurrent ? " current" : ""}" data-group="${group.label}"><span class="nav-icon">${icons[group.icon]}</span><span>${group.label}</span>${group.items ? `<i class="chevron${open ? " up" : ""}"></i>` : ""}</button>${children}</div>`;
  }).join("");
}

function optionList(select) {
  if (select === "course") return courses.map((item) => ({ value: item.id, label: item.name }));
  if (select === "period") return periods.map((item) => ({ value: item.id, label: item.name }));
  if (select === "type") return [{ value: "普通下单", label: "普通下单" }, { value: "线下收款", label: "线下收款" }];
  return [{ value: "待支付", label: "待支付" }, { value: "驳回", label: "驳回" }, { value: "已支付", label: "已支付" }];
}

function placeholderOf(select) {
  if (select === "type") return "请选择订单类型";
  if (select === "audit") return "请选择审核状态";
  return "请选择";
}

function renderSelects() {
  document.querySelectorAll(".proxy-select").forEach((box) => {
    const key = box.dataset.select;
    const button = box.querySelector(".select-button");
    const list = box.querySelector(".select-options");
    const options = optionList(key);
    const current = options.find((item) => item.value === draft[key]);
    button.querySelector("span").textContent = current ? current.label : placeholderOf(key);
    button.classList.toggle("placeholder", !current);
    list.innerHTML = options.map((item) => `<li data-value="${item.value}" aria-selected="${item.value === draft[key]}">${item.label}</li>`).join("");
  });
}

function filteredRows() {
  return rows.filter((row) => {
    if (row.kind !== kind || row.status !== status) return false;
    if (applied.id && !row.id.includes(applied.id)) return false;
    if (applied.phone && !row.phone.includes(applied.phone)) return false;
    if (applied.course && row.courseId !== applied.course) return false;
    if (applied.period && row.periodId !== applied.period) return false;
    if (applied.type && row.type !== applied.type) return false;
    if (applied.audit && row.audit !== applied.audit) return false;
    return true;
  });
}

function canPay(row) {
  return row.status === "pending" && row.audit === "待支付" && new Date(row.deadline.replace(" ", "T")) > prototypeNow;
}

function wrapCourseName(name) {
  return ({
    "《仲圣经方薪火传承讲座》": "《仲圣经方薪<br />火传承讲座》",
    "元气针灸《问道三十六讲座》": "元气针灸《问<br />道三十六讲<br />座》",
    "元气针灸《针道无极》": "元气针灸《针<br />道无极》",
  })[name] || name;
}

function wrapPeriodName(name) {
  return ({
    "2027年第一期传承课程郑州站": "2<br />027年第一期<br />传承课程郑州<br />站",
    "2027年第一期无极课程郑州站": "2<br />027年第一期<br />无极课程郑州<br />站",
  })[name] || name;
}

function wrapPersonName(name) {
  if (name.length < 3) return name;
  return `${name.slice(0, 2)}<br />${name.slice(2)}`;
}

function courseCell(row) {
  const course = courseOf(row.courseId);
  if (!course) return "-";
  return `<span class="stack">线下课ID: ${course.id}<br />线下课名称:<br />${wrapCourseName(course.name)}</span>`;
}

function periodCell(row) {
  const period = periodOf(row.periodId);
  if (!period) return "-";
  return `<span class="stack">课期ID: ${period.id}<br />课期名称: ${wrapPeriodName(period.name)}</span>`;
}

function personCell(name) {
  if (!name) return "-";
  return `<span class="stack">姓名: <button type="button" class="name-link" data-person="${name}">${wrapPersonName(name)}</button></span>`;
}

function timeCell(value) {
  const [day, time] = value.split(" ");
  return `<span class="time-cell">${day}<br />${time}</span>`;
}

const productColumns = ["序号", "订单ID", "用户ID", "用户名称", "联系电话", "购货单位ID", "购货单位名称", "订单金额", "优惠金额", "应付金额", "支付方式", "流水号", "采购顾问ID", "订单状态", "售后状态", "退款金额", "订单来源", "订单备注", "下单时间", "完成时间", "操作"];
const tableEl = document.getElementById("proxy-table");
const headEl = document.getElementById("proxy-head");
const courseHead = headEl.innerHTML;
const courseCols = tableEl.querySelector("colgroup").outerHTML;

function renderHead() {
  const product = kind === "product";
  tableEl.classList.toggle("product-table", product);
  tableEl.classList.toggle("product-done", product && status === "done");
  if (product) {
    tableEl.querySelector("colgroup")?.remove();
    headEl.innerHTML = `<tr>${productColumns.map((label) => `<th>${label}</th>`).join("")}</tr>`;
    return;
  }
  tableEl.classList.remove("product-done");
  if (!tableEl.querySelector("colgroup")) tableEl.insertAdjacentHTML("afterbegin", courseCols);
  headEl.innerHTML = courseHead;
}

function blank(value) {
  return value === 0 || value ? value : "";
}

function tradeNoCell(value) {
  if (!value) return "";
  return `<span class="trade-no">${value.slice(0, 12)}<br />${value.slice(12)}</span>`;
}

const trashIcon = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.4 4.6h9.2M6.2 4.6V3.4h3.6v1.2M5 4.6l.5 8h5l.5-8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function productDeadline(row) {
  if (row.deadline) return row.deadline;
  const created = new Date(String(row.created || "").replace(" ", "T"));
  if (Number.isNaN(created.getTime())) return "";
  return formatTime(new Date(created.getTime() + 24 * 3600 * 1000));
}

function productOps(row) {
  const pay = row.status === "pending" ? `<button type="button" class="op-pay" data-pay="${row.id}">支付页</button>` : "";
  const voucher = row.status === "done" && row.payMethod === "对公转账" ? `<button type="button" class="op-view" data-voucher="${row.id}">查看凭证</button>` : "";
  return `<span class="ops">${pay}<button type="button" class="op-view" data-view="${row.id}">详情</button>${voucher}<button type="button" class="op-del" data-del="${row.id}">${trashIcon}删除</button></span>`;
}

function productCell(row, index) {
  const statusClass = row.status === "done" ? "status-done" : "status-pending";
  return `<tr>
    <td>${(page - 1) * pageSize + index + 1}</td>
    <td>${row.id}</td>
    <td>${blank(row.userId)}</td>
    <td>${blank(row.userName)}</td>
    <td>${blank(row.phone)}</td>
    <td>${blank(row.unitId)}</td>
    <td>${blank(row.unitName)}</td>
    <td>${row.amount}</td>
    <td>${row.discount ?? 0}</td>
    <td>${row.expect}</td>
    <td>${blank(row.payMethod)}</td>
    <td>${tradeNoCell(row.tradeNo)}</td>
    <td>${blank(row.advisorId)}</td>
    <td><span class="${statusClass}">${row.orderStatus || (row.status === "done" ? "已完成" : "待支付")}</span></td>
    <td>${blank(row.afterSale)}</td>
    <td>${row.refund ?? 0}</td>
    <td>${blank(row.source)}</td>
    <td>${blank(row.note)}</td>
    <td>${blank(row.created)}</td>
    <td>${blank(row.finished)}</td>
    <td>${productOps(row)}</td>
  </tr>`;
}

function renderTable() {
  renderHead();
  const list = filteredRows();
  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  if (page > pages) page = pages;
  const slice = list.slice((page - 1) * pageSize, page * pageSize);
  const colspan = kind === "product" ? productColumns.length : 14;
  if (!slice.length) {
    bodyEl.innerHTML = `<tr><td class="empty-cell" colspan="${colspan}">暂无数据</td></tr>`;
  } else if (kind === "product") {
    bodyEl.innerHTML = slice.map((row, index) => productCell(row, index)).join("");
  } else {
    bodyEl.innerHTML = slice.map((row) => `<tr>
      <td>${row.id}</td>
      <td>${row.phone}</td>
      <td>${row.amount}</td>
      <td>${row.expect}</td>
      <td class="left">${courseCell(row)}</td>
      <td class="left">${personCell(row.coursePerson)}</td>
      <td class="left">${periodCell(row)}</td>
      <td class="left">${personCell(row.periodPerson)}</td>
      <td>${timeCell(row.created)}</td>
      <td>${timeCell(row.deadline)}</td>
      <td>${row.operator}</td>
      <td>${row.type}</td>
      <td>${row.audit}</td>
      <td><span class="ops">${canPay(row) ? `<button type="button" class="op-pay" data-pay="${row.id}">支付页</button>` : ""}<button type="button" class="op-view" data-view="${row.id}">详情</button><button type="button" class="op-del" data-del="${row.id}">删除</button></span></td>
    </tr>`).join("");
  }
  renderPager(pages, list.length);
}

function pageItems(pages, current = page) {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const items = [1];
  const start = Math.max(2, current - 2);
  const end = Math.min(pages - 1, current + 2);
  if (start > 2) items.push("…");
  for (let i = start; i <= end; i += 1) items.push(i);
  if (end < pages - 1) items.push("…");
  items.push(pages);
  if (current <= 4) return [1, 2, 3, 4, 5, 6, "…", pages];
  return items;
}

function renderPager(pages) {
  const buttons = pageItems(pages).map((item) => item === "…"
    ? `<span class="ellipsis">…</span>`
    : `<button type="button" class="page${item === page ? " current" : ""}" data-page="${item}">${item}</button>`).join("");
  pagerEl.innerHTML = `<button type="button" data-page="${page - 1}" ${page <= 1 ? "disabled" : ""} aria-label="上一页">‹</button>${buttons}<button type="button" data-page="${page + 1}" ${page >= pages ? "disabled" : ""} aria-label="下一页">›</button><span>前往</span><input id="page-jump" value="${page}" /><span>页</span>`;
}

function closeDialog() {
  mask.hidden = true;
  dialog.classList.remove("voucher", "pay", "course-pick", "coupon");
  mask.classList.remove("voucher-open", "pay-open", "pick-open");
  dialog.dataset.returnVoucher = "";
}

function openDialog(title, body, foot, small) {
  dialogTitle.textContent = title;
  dialogBody.innerHTML = body;
  dialogFoot.innerHTML = foot;
  dialog.classList.toggle("small", !!small);
  dialog.classList.remove("voucher", "pay", "course-pick", "coupon");
  mask.classList.remove("voucher-open", "pay-open", "pick-open");
  mask.hidden = false;
}

function filteredPickCourses() {
  const list = merchantProducts(activeGroup().merchant);
  const keyword = document.getElementById("pick-search").value.trim();
  if (!keyword) return list;
  return list.filter((item) => item.name.includes(keyword));
}

function pickPagerHtml(pages) {
  const buttons = pageItems(pages).map((item) => item === "…"
    ? `<span class="ellipsis">…</span>`
    : `<button type="button" class="page${item === pickPage ? " current" : ""}" data-pick-page="${item}">${item}</button>`).join("");
  return `<div class="proxy-pager pick-pager" id="pick-pager">
    <button type="button" data-pick-page="${pickPage - 1}" ${pickPage <= 1 ? "disabled" : ""} aria-label="上一页">‹</button>
    ${buttons}
    <button type="button" data-pick-page="${pickPage + 1}" ${pickPage >= pages ? "disabled" : ""} aria-label="下一页">›</button>
    <span>前往</span>
    <input id="pick-page-jump" value="${pickPage}" />
    <span>页</span>
  </div>`;
}

function pickCourseHtml() {
  const list = filteredPickCourses();
  const pages = Math.max(1, Math.ceil(list.length / pickPageSize));
  if (pickPage > pages) pickPage = pages;
  const withPlace = showsPlace(activeGroup().merchant);
  const rows = list.slice((pickPage - 1) * pickPageSize, pickPage * pickPageSize).map((item, index) => `<tr>
    <td>${(pickPage - 1) * pickPageSize + index + 1}</td>
    <td>${item.name}</td>
    <td>${item.thumb ? `<img class="pick-thumb" src="${item.thumb}" alt="${item.name}" />` : ""}</td>
    <td>${item.spec || ""}</td>
    ${withPlace ? `<td>${item.place || ""}</td>` : ""}
    <td>${priceText(item.origin)}</td>
    <td>${stockText(item.price)}</td>
    <td><span class="pick-stepper"><button type="button" class="pick-step" data-qty-step="-1" aria-label="减少数量">-</button><input class="pick-qty" type="number" min="1" value="1" aria-label="采购数量" /><button type="button" class="pick-step" data-qty-step="1" aria-label="增加数量">+</button></span></td>
    <td><button type="button" class="pick-add${activeGroup().products.some((picked) => picked.id === item.id) ? " added" : ""}" data-pick-course="${item.id}">${activeGroup().products.some((picked) => picked.id === item.id) ? "已添加" : "添加"}</button></td>
  </tr>`).join("");
  const columns = withPlace ? 9 : 8;
  return `<table class="pick-table${withPlace ? "" : " no-place"}">
    <colgroup>${"<col />".repeat(columns)}</colgroup>
    <thead><tr><th>序号</th><th>商品名称</th><th>商品缩略图</th><th>规格</th>${withPlace ? "<th>产地</th>" : ""}<th>价格</th><th>剩余库存</th><th>采购数量</th><th>操作</th></tr></thead>
    <tbody>${rows || `<tr><td class="pick-empty" colspan="${columns}">暂无商品</td></tr>`}</tbody>
  </table>${pickPagerHtml(pages)}`;
}

function renderPickDialog() {
  dialogBody.innerHTML = pickCourseHtml();
}

function activeGroup() {
  return createGroups.find((group) => group.id === activeGroupId) || createGroups[0];
}

function groupById(id) {
  return createGroups.find((group) => group.id === Number(id));
}

function createProductPages(group) {
  return Math.max(1, Math.ceil(group.products.length / createProductPageSize));
}

function createProductPagerHtml(group, pages) {
  const buttons = pageItems(pages, group.page).map((item) => item === "…"
    ? `<span class="ellipsis">…</span>`
    : `<button type="button" class="page${item === group.page ? " current" : ""}" data-create-page="${item}">${item}</button>`).join("");
  return `<div class="proxy-pager create-product-pager">
    <button type="button" data-create-page="${group.page - 1}" ${group.page <= 1 ? "disabled" : ""} aria-label="上一页">‹</button>
    ${buttons}
    <button type="button" data-create-page="${group.page + 1}" ${group.page >= pages ? "disabled" : ""} aria-label="下一页">›</button>
    <span>前往</span>
    <input class="create-product-page-jump" value="${group.page}" />
    <span>页</span>
  </div>`;
}

function groupProductsHtml(group) {
  if (!group.products.length) return "";
  const pages = createProductPages(group);
  if (group.page > pages) group.page = pages;
  const start = (group.page - 1) * createProductPageSize;
  const unit = groupUnit(group);
  const withPlace = showsPlace(group.merchant);
  const rows = group.products.slice(start, start + createProductPageSize).map((picked, index) => {
    const item = courseOf(picked.id);
    return `<tr>
      <td>${start + index + 1}</td>
      <td>${item.name}</td>
      <td>${item.thumb ? `<img class="pick-thumb" src="${item.thumb}" alt="${item.name}" />` : ""}</td>
      <td>${item.spec || ""}</td>
      ${withPlace ? `<td>${item.place || ""}</td>` : ""}
      <td>${priceText(item.origin)}</td>
      <td><span class="create-qty-cell"><span class="pick-stepper"><button type="button" class="pick-step" data-qty-step="-1" aria-label="减少数量">-</button><input class="pick-qty create-qty" type="number" min="1" value="${picked.qty}" data-qty-id="${picked.id}" aria-label="采购数量" /><button type="button" class="pick-step" data-qty-step="1" aria-label="增加数量">+</button></span> ${unit}</span></td>
      <td><button type="button" class="pick-remove" data-remove-product="${picked.id}">删除</button></td>
    </tr>`;
  }).join("");
  const goods = groupGoodsTotal(group);
  const pay = groupPayAmount(group);
  const bags = group.products.reduce((sum, picked) => sum + picked.qty, 0);
  return `<table class="create-product-table">
    <thead><tr><th>序号</th><th>商品名称</th><th>商品缩略图</th><th>规格</th>${withPlace ? "<th>产地</th>" : ""}<th>价格</th><th>采购数量</th><th>操作</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
  ${group.products.length > createProductPageSize ? createProductPagerHtml(group, pages) : ""}
  <div class="create-amount-summary">
    <span class="create-goods-count">共${group.products.length}种${unit === "个" ? `  数量${bags}` : `，数量${bags}`}</span>
    <span>总金额 <b class="create-goods-total">¥${goods}</b></span>
    <span>运费 <b class="create-freight">¥${groupFreight(group)}</b></span>
    <span>优惠券 <button type="button" class="create-coupon">${couponButtonText(group)}</button>${group.couponIds.length ? ` <b class="create-coupon-discount">-¥${groupCouponDiscount(group)}</b>` : ""}</span>
    <span>满减优惠 <b class="create-full-reduce">¥0</b></span>
    ${showsMemberDiscount(group.merchant) ? `<span>会员优惠 <b class="create-member-discount">¥0</b></span>` : ""}
    <span>实付金额 <b class="create-order-total">¥${pay}</b></span>
  </div>`;
}

function qualificationSelected() {
  return Boolean(document.getElementById("create-qualification").value);
}

function syncQualificationPlaceholder() {
  const select = document.getElementById("create-qualification");
  select.classList.toggle("is-empty", !select.value);
}

function applyQualificationDefault() {
  const select = document.getElementById("create-qualification");
  const options = [...select.options].map((option) => option.value).filter(Boolean);
  select.value = options.length === 1 ? options[0] : "";
  syncQualificationPlaceholder();
}

function previousMerchant(group) {
  const index = createGroups.findIndex((item) => item.id === group.id);
  return index > 0 ? createGroups[index - 1].merchant : "";
}

function merchantBlocked(name, group) {
  if (name === qualificationMerchant && !qualificationSelected()) return true;
  return Boolean(group && previousMerchant(group) && previousMerchant(group) === name);
}

function clearRepeatedMerchants() {
  createGroups.forEach((group, index) => {
    if (!index || !group.merchant || group.merchant !== createGroups[index - 1].merchant) return;
    group.merchant = "";
    group.products = [];
    group.page = 1;
    group.couponIds = [];
  });
}

function orderGroupHtml(group, index) {
  const options = createMerchants.map((name) => `<button type="button" role="option" data-merchant="${name}" aria-selected="${group.merchant === name}" ${merchantBlocked(name, group) ? "disabled" : ""}>${name}</button>`).join("");
  const addGroup = corporateTransferSelected() ? "" : `<button type="button" class="pc-add-group" data-add-group>加一组</button>`;
  const action = `<span class="pc-order-actions"><button type="button" class="pc-remove-group" data-remove-group="${group.id}">删除</button>${addGroup}</span>`;
  return `<div class="pc-order" data-group-id="${group.id}">
    <div class="pc-order-head">
      <strong>订单${index + 1}</strong>
      ${action}
    </div>
    <div class="pc-order-row">
      <label class="pc-select pc-merchant">
        <span><i>*</i>选择商家</span>
        <span class="merchant-select">
          <button type="button" class="control select-button${group.merchant ? "" : " placeholder"}" data-merchant-btn aria-haspopup="listbox" aria-expanded="false">
            <span>${group.merchant || "请选择"}</span><i class="chevron"></i>
          </button>
          <div class="merchant-options" hidden role="listbox" aria-label="商家名称">
            <div class="merchant-options-title">商家名称</div>
            ${options}
          </div>
        </span>
      </label>
      <button type="button" class="pc-pick" data-pick-group ${group.merchant ? "" : "disabled"}>选择商品</button>
    </div>
    <div class="create-product-list"${group.products.length ? "" : " hidden"}>${groupProductsHtml(group)}</div>
  </div>`;
}

function renderCreateGrandSummary() {
  const summary = document.getElementById("create-grand-summary");
  if (createGroups.length < 2 || !createGroups[1].products.length) {
    summary.hidden = true;
    summary.innerHTML = "";
    return;
  }
  const goods = createGoodsTotal();
  const freight = createFreightTotal();
  const discount = createCouponDiscount();
  summary.hidden = false;
  summary.innerHTML = `
    <span>总金额 <b>¥${goods}</b></span>
    <span>优惠明细 <b>¥${discount}</b></span>
    <span>实付金额 <b class="create-order-total">¥${Math.max(0, goods + freight - discount)}</b></span>`;
}

function renderCreateOrders() {
  document.getElementById("create-orders").innerHTML = createGroups.map(orderGroupHtml).join("");
  renderCreateGrandSummary();
}

function renderGroupProducts(group) {
  const list = document.querySelector(`.pc-order[data-group-id="${group.id}"] .create-product-list`);
  if (!list) return;
  if (!group.products.length) {
    list.hidden = true;
    list.innerHTML = "";
    group.page = 1;
    renderCreateGrandSummary();
    return;
  }
  list.hidden = false;
  list.innerHTML = groupProductsHtml(group);
  renderCreateGrandSummary();
}

function groupGoodsTotal(group) {
  return group.products.reduce((sum, picked) => {
    const product = courseOf(picked.id);
    return sum + Number(product.origin || 0) * picked.qty;
  }, 0);
}

function groupFreight(group) {
  return Number(merchantFreight[group.merchant] || 0);
}

function createGoodsTotal() {
  return createGroups.reduce((sum, group) => sum + groupGoodsTotal(group), 0);
}

function createFreightTotal() {
  return createGroups.reduce((sum, group) => sum + (group.products.length ? groupFreight(group) : 0), 0);
}

function couponDay() {
  return `${prototypeNow.getFullYear()}-${pad(prototypeNow.getMonth() + 1)}-${pad(prototypeNow.getDate())}`;
}

function couponOf(id) {
  return createCoupons.find((item) => item.id === id);
}

function couponUsable(coupon, group) {
  const today = couponDay();
  if (today < coupon.start || today > coupon.end) return false;
  if (groupGoodsTotal(group) < coupon.threshold) return false;
  return !createGroups.some((item) => item.id !== group.id && (item.couponIds || []).includes(coupon.id));
}

function pruneGroupCoupons(group) {
  group.couponIds = (group.couponIds || []).filter((id) => {
    const coupon = couponOf(id);
    return coupon && couponUsable(coupon, group);
  });
}

function groupCouponDiscount(group) {
  pruneGroupCoupons(group);
  return group.couponIds.reduce((sum, id) => sum + (couponOf(id)?.amount || 0), 0);
}

function groupPayAmount(group) {
  return Math.max(0, groupGoodsTotal(group) + groupFreight(group) - groupCouponDiscount(group));
}

function createCouponDiscount() {
  return createGroups.reduce((sum, group) => sum + groupCouponDiscount(group), 0);
}

function couponButtonText(group) {
  pruneGroupCoupons(group);
  if (!group.couponIds.length) return "请选择优惠券";
  return group.couponIds.map((id) => couponOf(id).title).join("、");
}

function couponCardHtml(coupon, group) {
  const usable = couponUsable(coupon, group);
  const selected = couponDraft.includes(coupon.id);
  return `<button type="button" class="coupon-card${usable ? "" : " disabled"}${selected ? " selected" : ""}" data-coupon-id="${coupon.id}" ${usable ? "" : "disabled"}>
    <span class="coupon-amount">${coupon.amount}<small>元</small></span>
    <span class="coupon-info">
      <strong>${coupon.title}</strong>
      <em>有效期：${coupon.start}-${coupon.end}</em>
    </span>
    <span class="coupon-stack">${coupon.stackable ? "可叠加" : "不可叠加"}</span>
    <span class="coupon-check" aria-hidden="true"></span>
  </button>`;
}

function renderCouponDialog() {
  const group = groupById(couponGroupId);
  if (!group) return;
  dialogBody.innerHTML = `<div class="coupon-list">${createCoupons.map((coupon) => couponCardHtml(coupon, group)).join("")}</div>`;
}

function openCouponDialog(group) {
  couponGroupId = group.id;
  pruneGroupCoupons(group);
  couponDraft = [...group.couponIds];
  dialogTitle.textContent = "选择优惠券";
  renderCouponDialog();
  dialogFoot.innerHTML = `<button type="button" class="coupon-confirm" data-coupon-confirm>确定</button>`;
  dialog.classList.remove("small", "voucher", "pay", "course-pick");
  dialog.classList.add("coupon");
  mask.classList.remove("voucher-open", "pay-open", "pick-open");
  mask.hidden = false;
}

function toggleCouponDraft(id) {
  const group = groupById(couponGroupId);
  const coupon = couponOf(id);
  if (!group || !coupon || !couponUsable(coupon, group)) return;
  if (couponDraft.includes(id)) {
    couponDraft = couponDraft.filter((item) => item !== id);
  } else if (!coupon.stackable) {
    couponDraft = [id];
  } else {
    couponDraft = couponDraft.filter((item) => couponOf(item)?.stackable).concat(id);
  }
  renderCouponDialog();
}

function syncPickAddedButtons() {
  const products = activeGroup().products;
  document.querySelectorAll(".pick-add[data-pick-course]").forEach((button) => {
    const added = products.some((item) => item.id === button.dataset.pickCourse);
    button.textContent = added ? "已添加" : "添加";
    button.classList.toggle("added", added);
  });
}

function resetCreateGroups() {
  nextGroupId = 1;
  createGroups = [emptyCreateGroup()];
  activeGroupId = createGroups[0].id;
  createPage.dataset.courseId = "";
  createPage.dataset.coursePrice = "";
  renderCreateOrders();
}

function seedGroupProducts(group) {
  const catalog = merchantProducts(group.merchant);
  const seeded = group.merchant === "仲圣文创旗舰店" ? catalog : catalog.slice(0, 3);
  group.products = seeded.map((item) => ({ id: item.id, qty: 1 }));
  group.page = 1;
  createPage.dataset.courseId = group.products[0].id;
  createPage.dataset.coursePrice = String(group.products[0] && courseOf(group.products[0].id).origin || 0);
}

function openPickDialog() {
  dialogTitle.textContent = "添加商品";
  document.getElementById("pick-search").value = "";
  pickPage = 1;
  renderPickDialog();
  dialogFoot.innerHTML = "";
  dialog.classList.remove("small", "voucher", "pay", "coupon");
  dialog.classList.add("course-pick");
  mask.classList.remove("voucher-open", "pay-open");
  mask.classList.add("pick-open");
  mask.hidden = false;
}

function payLinkOf(row) {
  return `https://share.zsyst.cn/pay/${row.id}`;
}

function payPageOf(row) {
  const pay = row.payMethod === "对公转账" ? "&pay=corp" : "";
  return `./proxy-pay.html?order=${encodeURIComponent(row.id)}${pay}`;
}

function openPayDialog(row) {
  dialogTitle.textContent = "支付链接";
  dialogBody.innerHTML = `<div class="pay-link">
    <div class="pay-line"><span>订单金额</span><b>${row.amount}元</b></div>
    <div class="pay-line"><span>预计支付</span><b class="pay-expect">${row.expect}元</b></div>
    <div class="pay-line"><span>有效期限</span><b>${row.kind === "product" ? productDeadline(row) : row.deadline}</b></div>
    <div class="pay-line pay-url-line">
      <span>支付链接</span>
      <a id="pay-link" class="pay-url" href="${row.kind === "product" ? payPageOf(row) : payLinkOf(row)}" data-url="${payLinkOf(row)}">${payLinkOf(row)}</a>
      <button type="button" class="pay-copy" data-copy-pay>复制</button>
    </div>
    <img class="pay-qr" src="/assets/pay-qr.png" alt="支付二维码"${row.kind === "product" ? ` data-open-pay="${payPageOf(row)}"` : ""} />
    <p class="pay-caption">${row.kind === "product" ? "仲圣平台商品专用" : "仲圣平台课程专用"}</p>
    <button type="button" class="pay-confirm" data-close>确认</button>
  </div>`;
  dialogFoot.innerHTML = "";
  dialog.classList.remove("small", "voucher", "course-pick", "coupon");
  dialog.classList.add("pay");
  mask.classList.remove("voucher-open", "pick-open");
  mask.classList.add("pay-open");
  mask.hidden = false;
}

async function copyPayLink() {
  const link = document.getElementById("pay-link");
  if (!link) return;
  const text = link.dataset.url || link.textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
  }
  toast("复制成功");
}

function voucherHtml(row) {
  const serial = row.voucherSerial || "-";
  const image = row.voucherImage
    ? `<button type="button" class="voucher-thumb" data-voucher-preview="${row.voucherImage}" aria-label="查看转账截图"><img src="${row.voucherImage}" alt="转账截图/银行回单" /></button>`
    : "-";
  const message = row.voucherMessage || "-";
  return `<div class="voucher-view">
    <table class="voucher-meta">
      <colgroup><col /><col /><col /><col /></colgroup>
      <tbody>
        <tr><th>订单编号</th><td>${blank(row.tradeNo)}</td><th>订单ID</th><td>${row.id}</td></tr>
        <tr><th>应付金额</th><td colspan="3">¥${Number(row.expect || 0).toFixed(2)}</td></tr>
      </tbody>
    </table>
    <h3>转账凭证</h3>
    <table class="voucher-transfer">
      <thead><tr><th>序号</th><th>银行交易流水号</th><th>转账截图/银行回单</th></tr></thead>
      <tbody><tr><td>1</td><td>${serial}</td><td>${image}</td></tr></tbody>
    </table>
    <h3>用户留言</h3>
    <div class="voucher-message">${message}</div>
    <div class="voucher-audit">
      <span><i>*</i>审核状态</span>
      <label><input type="radio" name="voucher-audit" value="通过" disabled />通过</label>
      <label><input type="radio" name="voucher-audit" value="驳回" disabled />驳回</label>
    </div>
  </div>`;
}

function openVoucherDialog(row) {
  dialogTitle.textContent = "查看凭证";
  dialogBody.innerHTML = voucherHtml(row);
  dialogFoot.innerHTML = `<button type="button" class="dlg-cancel" data-close>关闭</button>`;
  dialog.classList.remove("small", "pay", "course-pick", "coupon");
  dialog.classList.add("voucher");
  mask.classList.remove("pick-open");
  mask.classList.remove("pay-open");
  mask.classList.add("voucher-open");
  mask.hidden = false;
}

function findRow(id) {
  return rows.find((row) => row.id === id);
}

function detailHtml(row) {
  if (row.kind === "product") {
    return `<dl class="detail-grid">
      <dt>订单ID</dt><dd>${row.id}</dd>
      <dt>用户ID</dt><dd>${blank(row.userId)}</dd>
      <dt>用户名称</dt><dd>${blank(row.userName)}</dd>
      <dt>联系电话</dt><dd>${blank(row.phone)}</dd>
      <dt>购货单位ID</dt><dd>${blank(row.unitId)}</dd>
      <dt>购货单位名称</dt><dd>${blank(row.unitName)}</dd>
      <dt>订单金额</dt><dd>${row.amount}</dd>
      <dt>优惠金额</dt><dd>${row.discount ?? 0}</dd>
      <dt>应付金额</dt><dd>${row.expect}</dd>
      <dt>支付方式</dt><dd>${blank(row.payMethod)}</dd>
      <dt>流水号</dt><dd>${blank(row.tradeNo)}</dd>
      <dt>采购顾问ID</dt><dd>${blank(row.advisorId)}</dd>
      <dt>订单状态</dt><dd>${blank(row.orderStatus)}</dd>
      <dt>售后状态</dt><dd>${blank(row.afterSale)}</dd>
      <dt>退款金额</dt><dd>${row.refund ?? 0}</dd>
      <dt>订单来源</dt><dd>${blank(row.source)}</dd>
      <dt>订单备注</dt><dd>${blank(row.note)}</dd>
      <dt>下单时间</dt><dd>${blank(row.created)}</dd>
      <dt>完成时间</dt><dd>${blank(row.finished)}</dd>
    </dl>`;
  }
  const course = courseOf(row.courseId);
  const period = periodOf(row.periodId);
  return `<dl class="detail-grid">
    <dt>订单编号</dt><dd>${row.id}</dd>
    <dt>联系方式</dt><dd>${row.phone}</dd>
    <dt>订单金额</dt><dd>${row.amount}</dd>
    <dt>预计支付金额</dt><dd>${row.expect}</dd>
    <dt>线下课</dt><dd>${course ? `线下课ID: ${course.id} ${course.name}` : "-"}</dd>
    <dt>线下课人员</dt><dd>${dash(row.coursePerson)}</dd>
    <dt>课期</dt><dd>${period ? `课期ID: ${period.id} ${period.name}` : "-"}</dd>
    <dt>课期人员</dt><dd>${dash(row.periodPerson)}</dd>
    <dt>创建时间</dt><dd>${row.created}</dd>
    <dt>截止时间</dt><dd>${row.deadline}</dd>
    <dt>下单人</dt><dd>${row.operator}</dd>
    <dt>订单类型</dt><dd>${row.type}</dd>
    <dt>审核信息</dt><dd>${row.audit}</dd>
  </dl>`;
}

function moneyText(value) {
  return value === 0 || value ? `¥${value}` : "";
}

function fieldHtml(label, value, multiline) {
  const text = blank(value);
  const control = multiline
    ? `<textarea class="control" readonly>${text}</textarea>`
    : `<input class="control" readonly value="${text}" />`;
  return `<label class="ov-field"><span>${label}</span>${control}</label>`;
}

function dashCell(value) {
  return value === 0 || value ? value : "-";
}

function productRowsHtml(row) {
  const products = row.products || [];
  if (!products.length) return `<tr><td class="ov-no-products" colspan="15">暂无商品信息</td></tr>`;
  return products.map((item) => `<tr>
    <td>${item.image ? `<img src="${item.image}" alt="" />` : ""}</td>
    <td>${blank(item.type)}</td>
    <td>${blank(item.id)}</td>
    <td>${blank(item.genericName)}</td>
    <td class="ov-name">${blank(item.name)}</td>
    <td>${blank(item.spec)}</td>
    <td>${blank(item.quantity)}</td>
    <td>${blank(item.unitPrice)}</td>
    <td>${blank(item.amount)}</td>
    <td>${dashCell(item.batch)}</td>
    <td>${dashCell(item.soldAt)}</td>
    <td>${dashCell(item.cert)}</td>
    <td>${dashCell(item.form)}</td>
    <td>${dashCell(item.holder)}</td>
    <td class="ov-attach"><button type="button" data-view-doc="药检报告">药检报告</button><button type="button" data-view-doc="首营资料">首营资料</button></td>
  </tr>`).join("");
}

function productHeadHtml() {
  const cols = ["商品信息", "商品类型", "商品ID", "通用名称", "商品名称", "规格", "数量", "单价（元）", "金额（元）", "批号", "销售日期", "批准文号", "剂型", "上市许可持有人", "随货资质"];
  const widths = [100, 100, 90, 100, 220, 80, 80, 90, 90, 100, 120, 110, 90, 150, 160];
  return {
    cols: `<colgroup>${widths.map((width) => `<col style="width:${width}px" />`).join("")}</colgroup>`,
    head: `<tr>${cols.map((label) => `<th>${label}</th>`).join("")}</tr>`,
    minWidth: widths.reduce((sum, width) => sum + width, 0),
  };
}

function renderOrderView(row) {
  const statusText = row.orderStatus || (row.status === "done" ? "已完成" : "待支付");
  const done = row.status === "done";
  const table = productHeadHtml();
  const message = blank(row.userMessage);
  orderView.innerHTML = `
    <div class="ov-breadcrumb">
      <button type="button" class="back" data-view-back aria-label="返回代客下单"><i class="chevron" aria-hidden="true"></i></button>
      <span>查看订单</span>
    </div>
    <section class="ov-card ov-basic" aria-label="订单基本信息">
      <div class="ov-heading">
        <h1>查看订单</h1>
        <span class="ov-status">${statusText}</span>
        ${row.countdown ? `<span class="ov-countdown">${row.countdown}</span>` : ""}
      </div>
      <div class="ov-fields">
        ${fieldHtml("订单ID", row.id)}
        ${fieldHtml("下单时间", row.created)}
        ${fieldHtml("用户ID", row.userId)}
        ${fieldHtml("用户名称", row.viewUserName || row.userName)}
        ${fieldHtml("联系电话", row.viewPhone || row.phone)}
        ${fieldHtml("购货单位", row.unitName)}
        ${fieldHtml("购货单位ID", row.unitId)}
        ${fieldHtml("收货人", row.receiver)}
        ${fieldHtml("联系电话", row.receiverPhone)}
        ${fieldHtml("采购人", row.purchaser)}
        ${fieldHtml("收货地址", row.address, true)}
        ${fieldHtml("订单备注", row.note, true)}
      </div>
    </section>
    <section class="ov-goods" aria-label="订单商品信息">
      <div class="ov-card ov-summary">
        <h2>商品信息</h2>
        <div class="ov-merchant-row">
          <div class="ov-merchant">
            ${row.merchantLogo ? `<img src="${row.merchantLogo}" alt="" />` : ""}
            <strong>${blank(row.merchant)}</strong>
          </div>
          <div class="ov-totals">
            <span>商品种类 <b>${blank(row.kinds)}</b></span>
            <span>商品总价 <b class="ov-price">${moneyText(row.amount)}</b></span>
            <span>优惠金额 <b>${moneyText(row.discount)}</b></span>
            <span>应付金额 <b>${moneyText(row.expect)}</b></span>
            <span>状态 <b>${statusText}</b></span>
          </div>
          <div class="ov-merchant-actions">
            <label class="ov-invoice"><input type="checkbox" disabled ${row.invoiceChecked ? "checked" : ""} />电子发票</label>
            <button type="button" class="ov-orange" data-view-doc="购货单位资质">购货单位资质</button>
            <button type="button" class="ov-blue" data-view-doc="购货单位发票">购货单位发票</button>
            ${done ? `<button type="button" class="ov-blue" data-view-doc="物流信息">物流信息</button>` : ""}
          </div>
        </div>
      </div>
      <div class="ov-product-row">
        <div>
          <h3>商品信息</h3>
          <div class="ov-products-scroll">
            <table class="ov-products ov-products-done" style="min-width:${table.minWidth}px">
              ${table.cols}
              <thead>${table.head}</thead>
              <tbody>${productRowsHtml(row)}</tbody>
            </table>
          </div>
        </div>
        <div class="ov-message${(row.products || []).length > 1 ? " ov-message-tall" : ""}">
          <h3>用户留言</h3>
          <textarea class="control" readonly aria-label="用户留言">${message}</textarea>
        </div>
      </div>
    </section>
    <section class="ov-payment" aria-label="订单资质和金额">
      <div class="ov-qualifications">
        <span>需求资质</span>
        <button type="button" data-view-doc="企业年报">企业年报</button>
        <button type="button" data-view-doc="首营资料">首营资料</button>
      </div>
      <div class="ov-paid">实付总金额：<strong>${moneyText(row.expect)}</strong></div>
    </section>
    <div class="ov-bottom">
      <button type="button" data-view-back>返回</button>
    </div>`;
}

function syncOrderTabs() {
  const viewing = !!viewingId;
  const nested = viewing || creating;
  orderTab.classList.toggle("active", !nested);
  orderTab.querySelector(".tab-title").toggleAttribute("aria-current", !nested);
  viewTab.hidden = !viewing;
  viewTab.classList.toggle("active", viewing);
  createTab.hidden = !creating;
  createTab.classList.toggle("active", creating);
  document.title = viewing ? "查看订单" : creating ? "商品代课下单" : "代客下单";
}

function createdProductItems(group) {
  const unit = groupUnit(group);
  const type = group.merchant === "仲圣文创旗舰店" ? "文创商品" : "中药饮片";
  return group.products.map((picked) => {
    const product = courseOf(picked.id) || {};
    const price = Number(product.origin || 0);
    return {
      image: product.thumb || "",
      type,
      id: product.goodsId || "",
      genericName: "",
      name: product.name || "",
      spec: product.spec || "",
      quantity: `${picked.qty}${unit}`,
      unitPrice: price || "",
      amount: price ? String(price * picked.qty) : "",
      batch: "",
      soldAt: "",
      cert: "",
      form: "",
      holder: "",
    };
  });
}

function buildCreatedProductOrder(group, form) {
  const goods = groupGoodsTotal(group);
  const freight = groupFreight(group);
  const discount = groupCouponDiscount(group);
  const created = new Date(prototypeNow);
  const deadline = new Date(created.getTime() + form.hours * 3600 * 1000);
  const id = String(nextProductId++);
  return {
    id,
    userId: "",
    userName: "",
    phone: form.phone,
    unitId: "",
    unitName: form.qualification,
    amount: goods,
    discount,
    expect: Math.max(0, goods + freight - discount),
    payMethod: form.type === "对公转账" ? "对公转账" : "微信支付",
    tradeNo: `2134${id.padStart(15, "0")}`,
    advisorId: "",
    orderStatus: "待支付",
    afterSale: "未退款",
    refund: 0,
    source: "代客下单",
    note: "",
    created: formatTime(created),
    finished: "",
    status: "pending",
    kind: "product",
    viewPhone: form.phone,
    viewUserName: "",
    receiver: "",
    receiverPhone: "",
    address: "",
    purchaser: "",
    merchant: group.merchant,
    merchantLogo: "/assets/account.png",
    kinds: group.products.length,
    countdown: `${pad(form.hours)}:00:00`,
    userMessage: "",
    deadline: formatTime(deadline),
    products: createdProductItems(group),
  };
}

function resetCreateForm() {
  document.getElementById("create-phone").value = "";
  document.getElementById("create-phone-verified").value = "";
  document.getElementById("create-qualification").value = "";
  syncQualificationPlaceholder();
  setCreateSelect("create-expire", "24小时");
  setCreateSelect("create-order-type", "普通下单");
  document.getElementById("create-search-card").hidden = false;
  document.getElementById("create-verified").hidden = true;
  resetCreateGroups();
}

function openProductCreate() {
  creating = true;
  viewingId = "";
  kind = "product";
  proxyPage.hidden = true;
  placeholder.hidden = true;
  orderView.hidden = true;
  orderView.innerHTML = "";
  createPage.hidden = false;
  resetCreateForm();
  syncOrderTabs();
  window.scrollTo(0, 0);
}

function closeProductCreate() {
  if (!creating) return;
  creating = false;
  createPage.hidden = true;
  proxyPage.hidden = false;
  placeholder.hidden = true;
  kind = "product";
  document.querySelectorAll(".proxy-subtab").forEach((item) => {
    const on = item.dataset.kind === "product";
    item.classList.toggle("active", on);
    item.setAttribute("aria-selected", String(on));
  });
  syncOrderTabs();
  renderTable();
}

function openOrderView(id) {
  const row = findRow(id);
  if (!row || row.kind !== "product") return;
  viewingId = id;
  kind = "product";
  status = row.status;
  proxyPage.hidden = true;
  placeholder.hidden = true;
  orderView.hidden = false;
  orderTab.hidden = false;
  renderOrderView(row);
  syncOrderTabs();
  orderView.scrollTop = 0;
  window.scrollTo(0, 0);
}

function closeOrderView() {
  if (!viewingId) return;
  viewingId = "";
  orderView.hidden = true;
  orderView.innerHTML = "";
  proxyPage.hidden = false;
  placeholder.hidden = true;
  orderTab.hidden = false;
  syncOrderTabs();
  renderTable();
}

function showPage(menu) {
  currentMenu = menu;
  viewingId = "";
  creating = false;
  orderView.hidden = true;
  orderView.innerHTML = "";
  viewTab.hidden = true;
  createPage.hidden = true;
  createTab.hidden = true;
  const onOrder = menu === "代客下单";
  proxyPage.hidden = !onOrder;
  placeholder.hidden = onOrder;
  orderTab.hidden = !onOrder;
  orderTab.classList.add("active");
  document.title = onOrder ? "代客下单" : menu;
  document.getElementById("placeholder-title").textContent = menu;
  renderNav();
}

nav.addEventListener("click", (event) => {
  const parent = event.target.closest(".nav-parent");
  const child = event.target.closest(".nav-child");
  if (child) {
    showPage(child.dataset.menu);
    return;
  }
  if (!parent) return;
  const group = groups.find((item) => item.label === parent.dataset.group);
  if (!group.items) {
    showPage(group.label);
    return;
  }
  openGroups[group.label] = !openGroups[group.label];
  renderNav();
});

menuSearch.addEventListener("input", renderNav);
document.getElementById("sidebar-toggle").addEventListener("click", () => {
  const collapsed = sidebar.classList.toggle("collapsed");
  workspace.classList.toggle("with-collapsed-sidebar", collapsed);
  document.getElementById("sidebar-toggle").setAttribute("aria-expanded", String(!collapsed));
});

document.querySelector(".proxy-subtabs").addEventListener("click", (event) => {
  const button = event.target.closest(".proxy-subtab");
  if (!button) return;
  kind = button.dataset.kind;
  page = 1;
  document.querySelectorAll(".proxy-subtab").forEach((item) => {
    const on = item === button;
    item.classList.toggle("active", on);
    item.setAttribute("aria-selected", String(on));
  });
  const labels = {
    course: ["线下课", "课期", "线下课", "线下课人员", "课期", "课期人员"],
    hotel: ["酒店", "房型", "酒店", "入住人员", "房型", "入住人员"],
    live: ["直播", "场次", "直播", "观看人员", "场次", "观看人员"],
    product: ["商品", "规格", "商品", "购买人员", "规格", "购买人员"],
  }[kind];
  document.getElementById("filter-course-label").textContent = labels[0];
  document.getElementById("filter-period-label").textContent = labels[1];
  renderTable();
  if (kind !== "product") {
    document.getElementById("col-course").textContent = labels[2];
    document.getElementById("col-course-person").textContent = labels[3];
    document.getElementById("col-period").textContent = labels[4];
    document.getElementById("col-period-person").textContent = labels[5];
  }
});

document.querySelector(".proxy-status-tabs").addEventListener("click", (event) => {
  const button = event.target.closest(".proxy-status");
  if (!button) return;
  status = button.dataset.status;
  page = 1;
  document.querySelectorAll(".proxy-status").forEach((item) => {
    const on = item === button;
    item.classList.toggle("active", on);
    item.setAttribute("aria-selected", String(on));
  });
  renderTable();
});

document.querySelector(".proxy-filters").addEventListener("click", (event) => {
  const button = event.target.closest(".select-button");
  const option = event.target.closest(".select-options li");
  document.querySelectorAll(".select-options").forEach((list) => {
    if (!button || list !== button.parentElement.querySelector(".select-options")) list.hidden = true;
  });
  if (button) {
    const list = button.parentElement.querySelector(".select-options");
    list.hidden = !list.hidden;
    button.classList.toggle("is-open", !list.hidden);
    return;
  }
  if (option) {
    const box = option.closest(".proxy-select");
    draft[box.dataset.select] = option.dataset.value;
    renderSelects();
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".proxy-select") && !event.target.closest(".create-select")) {
    document.querySelectorAll(".select-options").forEach((list) => { list.hidden = true; });
    document.querySelectorAll(".select-button").forEach((button) => button.classList.remove("is-open"));
  }
  if (!event.target.closest(".merchant-select")) closeMerchantOptions();
  if (!event.target.closest(".create-select")) closeCreateSelects();
});

document.getElementById("proxy-query").addEventListener("click", () => {
  draft.id = document.getElementById("filter-id").value.trim();
  draft.phone = document.getElementById("filter-phone").value.trim();
  applied = { ...draft };
  page = 1;
  renderTable();
});

document.getElementById("proxy-reset").addEventListener("click", () => {
  draft = { id: "", phone: "", course: "", period: "", type: "", audit: "" };
  applied = { ...draft };
  document.getElementById("filter-id").value = "";
  document.getElementById("filter-phone").value = "";
  page = 1;
  renderSelects();
  renderTable();
});

pagerEl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-page]");
  if (!button || button.disabled) return;
  page = Number(button.dataset.page);
  renderTable();
});
pagerEl.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.target.id !== "page-jump") return;
  const pages = Math.max(1, Math.ceil(filteredRows().length / pageSize));
  const next = Math.min(pages, Math.max(1, Number(event.target.value) || 1));
  page = next;
  renderTable();
});

bodyEl.addEventListener("click", (event) => {
  const person = event.target.closest("[data-person]");
  const pay = event.target.closest("[data-pay]");
  const view = event.target.closest("[data-view]");
  const voucher = event.target.closest("[data-voucher]");
  const del = event.target.closest("[data-del]");
  if (person) {
    openDialog("人员信息", `<p>姓名：${person.dataset.person}</p>`, `<button type="button" class="dlg-ok" data-close>关闭</button>`, true);
    return;
  }
  if (pay) {
    const row = findRow(pay.dataset.pay);
    openPayDialog(row);
    return;
  }
  if (view) {
    const row = findRow(view.dataset.view);
    if (row && row.kind === "product") {
      openOrderView(row.id);
      return;
    }
    openDialog("订单详情", detailHtml(row), `<button type="button" class="dlg-ok" data-close>关闭</button>`);
    return;
  }
  if (voucher) {
    const row = findRow(voucher.dataset.voucher);
    openVoucherDialog(row);
    return;
  }
  if (del) {
    openDialog("删除订单", `<p>确认删除订单 ${del.dataset.del}？</p>`, `<button type="button" class="dlg-cancel" data-close>取消</button><button type="button" class="dlg-danger" data-confirm-del="${del.dataset.del}">删除</button>`, true);
  }
});

document.getElementById("proxy-new").addEventListener("click", () => {
  if (kind === "product") {
    openProductCreate();
    return;
  }
  openDialog("新建代客下单", `<div class="form-grid">
    <label class="form-field"><span>联系方式</span><input class="control" id="new-phone" placeholder="请输入" /></label>
    <label class="form-field"><span>线下课</span><select class="control" id="new-course">${courses.map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}</select></label>
    <label class="form-field"><span>课期人员</span><input class="control" id="new-person" placeholder="请输入姓名" /></label>
    <label class="form-field"><span>订单类型</span><select class="control" id="new-type"><option>普通下单</option><option>线下收款</option></select></label>
  </div>`, `<button type="button" class="dlg-cancel" data-close>取消</button><button type="button" class="dlg-ok" id="new-save">保存</button>`);
});

document.getElementById("pick-search").addEventListener("input", () => {
  if (!dialog.classList.contains("course-pick")) return;
  pickPage = 1;
  renderPickDialog();
});

dialogBody.addEventListener("click", (event) => {
  const couponCard = event.target.closest("[data-coupon-id]");
  if (couponCard && !couponCard.disabled) {
    toggleCouponDraft(couponCard.dataset.couponId);
    return;
  }
  const pickPager = event.target.closest("#pick-pager button[data-pick-page]");
  if (pickPager && !pickPager.disabled) {
    pickPage = Number(pickPager.dataset.pickPage);
    renderPickDialog();
    return;
  }
  const step = event.target.closest("[data-qty-step]");
  if (step) {
    const input = step.parentElement.querySelector(".pick-qty");
    input.value = String(Math.max(1, (Number(input.value) || 1) + Number(step.dataset.qtyStep)));
    return;
  }
  const picked = event.target.closest("[data-pick-course]");
  if (picked) {
    const course = courseOf(picked.dataset.pickCourse);
    const qtyInput = picked.closest("tr").querySelector(".pick-qty");
    const qty = Math.max(1, Number(qtyInput && qtyInput.value) || 1);
    const group = activeGroup();
    const existing = group.products.find((item) => item.id === course.id);
    if (existing) existing.qty = qty;
    else group.products.push({ id: course.id, qty });
    const addedIndex = group.products.findIndex((item) => item.id === course.id);
    group.page = Math.floor(addedIndex / createProductPageSize) + 1;
    createPage.dataset.courseId = course.id;
    createPage.dataset.coursePrice = String(course.origin || course.price || 0);
    renderGroupProducts(group);
    syncPickAddedButtons();
    return;
  }
  if (event.target.closest("[data-copy-pay]")) {
    copyPayLink();
    return;
  }
  const openPay = event.target.closest("[data-open-pay]");
  if (openPay) {
    location.href = openPay.dataset.openPay;
    return;
  }
  if (event.target.closest("[data-close]")) {
    closeDialog();
    return;
  }
  const preview = event.target.closest("[data-voucher-preview]");
  if (!preview) return;
  const image = preview.dataset.voucherPreview;
  const current = findRow("14277");
  openDialog("转账截图/银行回单", `<div class="voucher-preview"><img src="${image}" alt="转账截图/银行回单" /></div>`, `<button type="button" class="dlg-cancel" data-close>关闭</button>`, true);
  dialog.dataset.returnVoucher = current ? current.id : "";
});

dialogBody.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.target.id !== "pick-page-jump") return;
  const pages = Math.max(1, Math.ceil(filteredPickCourses().length / pickPageSize));
  pickPage = Math.min(pages, Math.max(1, Number(event.target.value) || 1));
  renderPickDialog();
});

dialogFoot.addEventListener("click", (event) => {
  if (event.target.closest("[data-coupon-confirm]")) {
    const group = groupById(couponGroupId);
    if (group) {
      group.couponIds = [...couponDraft];
      renderGroupProducts(group);
    }
    closeDialog();
    return;
  }
  if (event.target.closest("[data-close]")) {
    const backId = dialog.dataset.returnVoucher;
    dialog.dataset.returnVoucher = "";
    if (backId) {
      openVoucherDialog(findRow(backId));
      return;
    }
    closeDialog();
    return;
  }
  const paid = event.target.closest("[data-paid]");
  const confirmDel = event.target.closest("[data-confirm-del]");
  if (paid) {
    const row = findRow(paid.dataset.paid);
    row.status = "done";
    row.audit = "已支付";
    closeDialog();
    renderTable();
    toast("订单已支付");
  }
  if (confirmDel) {
    rows = rows.filter((row) => row.id !== confirmDel.dataset.confirmDel);
    closeDialog();
    renderTable();
    toast("订单已删除");
  }
  if (event.target.id === "new-save") {
    const phone = document.getElementById("new-phone").value.trim();
    const person = document.getElementById("new-person").value.trim();
    const courseId = document.getElementById("new-course").value;
    const type = document.getElementById("new-type").value;
    if (!phone || !person) {
      toast("请填写联系方式和课期人员");
      return;
    }
    const course = courseOf(courseId);
    const period = periods.find((item) => item.courseId === courseId);
    const created = new Date(prototypeNow);
    const deadline = new Date(created.getTime() + 24 * 3600 * 1000);
    rows.unshift({
      id: String(nextId++),
      phone,
      amount: course.id === "4" ? 4800 : 300,
      expect: course.id === "4" ? 4800 : 300,
      courseId,
      coursePerson: course.id === "4" ? person : "",
      periodId: period ? period.id : "",
      periodPerson: period ? person : "",
      created: formatTime(created),
      deadline: formatTime(deadline),
      operator: "ceshi",
      type,
      audit: type === "线下收款" ? "待支付" : "待支付",
      status: "pending",
      kind: "course",
    });
    closeDialog();
    kind = "course";
    status = "pending";
    page = 1;
    renderTable();
    toast("订单已创建");
  }
});

document.getElementById("dialog-close").addEventListener("click", () => {
  const backId = dialog.dataset.returnVoucher;
  dialog.dataset.returnVoucher = "";
  if (backId) {
    openVoucherDialog(findRow(backId));
    return;
  }
  closeDialog();
});
mask.addEventListener("click", (event) => {
  if (event.target !== mask) return;
  dialog.dataset.returnVoucher = "";
  closeDialog();
});
document.getElementById("tab-close").addEventListener("click", () => showPage("首页"));
document.getElementById("view-tab-close").addEventListener("click", closeOrderView);
document.getElementById("create-tab-close").addEventListener("click", closeProductCreate);
document.getElementById("create-back").addEventListener("click", closeProductCreate);
function setGroupMerchant(group, name) {
  if (merchantBlocked(name, group)) {
    toast(name === qualificationMerchant && !qualificationSelected() ? "请选择资质" : "不能选择和上一家相同的商家");
    return;
  }
  const previous = group.merchant;
  group.merchant = name;
  if (previous !== name) {
    group.couponIds = [];
    if (name) seedGroupProducts(group);
    else {
      group.products = [];
      group.page = 1;
    }
  }
  clearRepeatedMerchants();
  renderCreateOrders();
}

function closeCreateSelects() {
  document.querySelectorAll(".create-select .select-options").forEach((list) => { list.hidden = true; });
  document.querySelectorAll(".create-select .select-button").forEach((button) => {
    button.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  });
}

function corporateTransferSelected() {
  return document.getElementById("create-order-type").value === "对公转账";
}

function applyCorporateTransferLimit() {
  if (!corporateTransferSelected()) {
    renderCreateOrders();
    return;
  }
  if (createGroups.length > 1) {
    createGroups = [createGroups[0]];
    activeGroupId = createGroups[0].id;
  }
  renderCreateOrders();
}

function setCreateSelect(id, value) {
  const input = document.getElementById(id);
  const box = input.closest(".create-select");
  input.value = value;
  box.querySelector(".select-button span").textContent = value;
  box.querySelectorAll("[data-create-option]").forEach((option) => {
    option.setAttribute("aria-selected", String(option.dataset.createOption === value));
  });
  closeCreateSelects();
}

function closeMerchantOptions() {
  document.querySelectorAll("#create-orders .merchant-options").forEach((options) => { options.hidden = true; });
  document.querySelectorAll("#create-orders [data-merchant-btn]").forEach((button) => {
    button.classList.remove("is-open");
    button.setAttribute("aria-expanded", "false");
  });
}

function showVerifiedCreate(phone) {
  document.getElementById("create-search-card").hidden = true;
  document.getElementById("create-verified").hidden = false;
  document.getElementById("create-phone-verified").value = phone;
  applyQualificationDefault();
  resetCreateGroups();
  setCreateSelect("create-expire", "24小时");
  setCreateSelect("create-order-type", "普通下单");
}
document.getElementById("create-verified").addEventListener("click", (event) => {
  const button = event.target.closest("[data-create-select-btn]");
  if (button) {
    const box = button.closest(".create-select");
    const list = box.querySelector(".select-options");
    const open = list.hidden;
    closeCreateSelects();
    closeMerchantOptions();
    list.hidden = !open;
    button.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    return;
  }
  const option = event.target.closest(".create-select [data-create-option]");
  if (!option) return;
  const selectId = option.closest(".create-select").querySelector("input").id;
  setCreateSelect(selectId, option.dataset.createOption);
  if (selectId === "create-order-type") applyCorporateTransferLimit();
});
document.getElementById("create-qualification").addEventListener("change", () => {
  syncQualificationPlaceholder();
  if (!qualificationSelected()) {
    createGroups.forEach((group) => {
      if (group.merchant !== qualificationMerchant) return;
      group.merchant = "";
      group.products = [];
      group.page = 1;
    });
  }
  clearRepeatedMerchants();
  renderCreateOrders();
});
document.getElementById("create-search").addEventListener("click", () => {
  const phone = document.getElementById("create-phone").value.trim();
  if (!phone) {
    toast("请输入购买人手机号");
    return;
  }
  showVerifiedCreate(phone);
});
document.getElementById("create-research").addEventListener("click", () => {
  const phone = document.getElementById("create-phone-verified").value.trim();
  if (!phone) {
    toast("请输入购买人手机号");
    return;
  }
  document.getElementById("create-phone").value = phone;
  showVerifiedCreate(phone);
});
function groupFromEvent(event) {
  const order = event.target.closest(".pc-order");
  return order ? groupById(order.dataset.groupId) : null;
}
document.getElementById("create-orders").addEventListener("change", (event) => {
  const input = event.target.closest("[data-qty-id]");
  const group = groupFromEvent(event);
  if (!input || !group) return;
  const picked = group.products.find((item) => item.id === input.dataset.qtyId);
  if (!picked) return;
  picked.qty = Math.max(1, Number(input.value) || 1);
  renderGroupProducts(group);
});
document.getElementById("create-orders").addEventListener("click", (event) => {
  if (event.target.closest("[data-add-group]")) {
    if (corporateTransferSelected()) {
      toast("对公转账只能选择一个订单");
      return;
    }
    createGroups.push(emptyCreateGroup());
    renderCreateOrders();
    const last = document.querySelector("#create-orders .pc-order:last-child");
    if (last) last.scrollIntoView({ block: "start" });
    return;
  }
  const removeGroup = event.target.closest("[data-remove-group]");
  if (removeGroup) {
    const id = Number(removeGroup.dataset.removeGroup);
    createGroups = createGroups.filter((group) => group.id !== id);
    if (!createGroups.length) createGroups = [emptyCreateGroup()];
    if (!createGroups.some((group) => group.id === activeGroupId)) activeGroupId = createGroups[0].id;
    clearRepeatedMerchants();
    renderCreateOrders();
    return;
  }
  const merchantBtn = event.target.closest("[data-merchant-btn]");
  if (merchantBtn) {
    event.stopPropagation();
    const options = merchantBtn.parentElement.querySelector(".merchant-options");
    const open = options.hidden;
    closeMerchantOptions();
    options.hidden = !open;
    merchantBtn.classList.toggle("is-open", open);
    merchantBtn.setAttribute("aria-expanded", String(open));
    return;
  }
  const option = event.target.closest("[data-merchant]");
  if (option) {
    const group = groupFromEvent(event);
    if (group) setGroupMerchant(group, option.dataset.merchant);
    return;
  }
  const couponBtn = event.target.closest(".create-coupon");
  if (couponBtn) {
    const group = groupFromEvent(event);
    if (group) openCouponDialog(group);
    return;
  }
  const pick = event.target.closest("[data-pick-group]");
  if (pick) {
    const group = groupFromEvent(event);
    if (!group || !group.merchant) {
      toast("请选择商家");
      return;
    }
    activeGroupId = group.id;
    openPickDialog();
    return;
  }
  const group = groupFromEvent(event);
  if (!group) return;
  const step = event.target.closest("[data-qty-step]");
  if (step) {
    const input = step.parentElement.querySelector(".create-qty");
    const picked = group.products.find((item) => item.id === input.dataset.qtyId);
    if (!picked) return;
    picked.qty = Math.max(1, (Number(input.value) || 1) + Number(step.dataset.qtyStep));
    renderGroupProducts(group);
    return;
  }
  const pager = event.target.closest(".create-product-pager button[data-create-page]");
  if (pager && !pager.disabled) {
    group.page = Number(pager.dataset.createPage);
    renderGroupProducts(group);
    return;
  }
  const remove = event.target.closest("[data-remove-product]");
  if (!remove) return;
  group.products = group.products.filter((item) => item.id !== remove.dataset.removeProduct);
  createPage.dataset.courseId = group.products[0] ? group.products[0].id : "";
  renderGroupProducts(group);
  syncPickAddedButtons();
});
document.getElementById("create-orders").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || !event.target.classList.contains("create-product-page-jump")) return;
  const group = groupFromEvent(event);
  if (!group) return;
  group.page = Math.min(createProductPages(group), Math.max(1, Number(event.target.value) || 1));
  renderGroupProducts(group);
});
document.getElementById("create-submit").addEventListener("click", () => {
  const phone = document.getElementById("create-phone-verified").value.trim();
  const qualification = document.getElementById("create-qualification").value;
  if (!phone) {
    toast("请输入购买人手机号");
    return;
  }
  if (createGroups.some((group) => !group.merchant)) {
    toast("请选择商家");
    return;
  }
  if (createGroups.some((group) => !group.products.length)) {
    toast("请选择商品");
    return;
  }
  const form = {
    phone,
    qualification,
    hours: Number.parseInt(document.getElementById("create-expire").value, 10) || 24,
    type: document.getElementById("create-order-type").value,
  };
  [...createGroups].reverse().forEach((group) => rows.unshift(buildCreatedProductOrder(group, form)));
  kind = "product";
  status = "pending";
  page = 1;
  renderTable();
  resetCreateForm();
  toast("订单已提交");
});
createTab.querySelector(".tab-title").addEventListener("click", () => {
  if (!creating) openProductCreate();
});
orderTab.querySelector(".tab-title").addEventListener("click", () => {
  if (viewingId) closeOrderView();
  if (creating) closeProductCreate();
});
orderView.addEventListener("click", (event) => {
  if (event.target.closest("[data-view-back]")) {
    closeOrderView();
    return;
  }
  const doc = event.target.closest("[data-view-doc]");
  if (!doc) return;
  openDialog(doc.dataset.viewDoc, `<p class="ov-doc-empty">暂无${doc.dataset.viewDoc}附件</p>`, `<button type="button" class="dlg-ok" data-close>关闭</button>`, true);
});

const pageNotes = document.getElementById("page-notes");
const pageNotesContent = document.getElementById("page-notes-content");
const pageNotesToggle = document.getElementById("page-notes-toggle");
let pageNotesCollapsed = false;
function applyPageNotes() {
  document.body.classList.toggle("notes-collapsed", pageNotesCollapsed);
  pageNotesToggle.setAttribute("aria-expanded", String(!pageNotesCollapsed));
  pageNotesToggle.textContent = pageNotesCollapsed ? "展开交互说明" : "收起";
  pageNotes.setAttribute("aria-label", pageNotesCollapsed ? "交互说明（已收起）" : "交互说明");
  pageNotesContent.hidden = pageNotesCollapsed;
}
pageNotesToggle.addEventListener("click", () => {
  pageNotesCollapsed = !pageNotesCollapsed;
  applyPageNotes();
});

renderNav();
renderSelects();
renderTable();
renderCreateOrders();
