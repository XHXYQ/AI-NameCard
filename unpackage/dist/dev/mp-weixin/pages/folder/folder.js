"use strict";
const common_vendor = require("../../common/vendor.js");
if (!Array) {
  const _easycom_uni_icons2 = common_vendor.resolveComponent("uni-icons");
  _easycom_uni_icons2();
}
const _easycom_uni_icons = () => "../../node-modules/@dcloudio/uni-ui/lib/uni-icons/uni-icons.js";
if (!Math) {
  _easycom_uni_icons();
}
const _sfc_main = {
  __name: "folder",
  setup(__props) {
    const safeAreaTop = common_vendor.ref(0);
    const currentCategory = common_vendor.ref(0);
    const categories = ["全部", "金融投资", "互联网", "云计算", "专业服务"];
    const cardList = common_vendor.ref([
      { name: "李华", avatarText: "李", avatarColor: "bg-purple", title: "投资总监", company: "红杉资本", industry: "金融投资", city: "上海", isStar: true },
      { name: "王芳", avatarText: "王", avatarColor: "bg-blue", title: "CMO", company: "字节跳动", industry: "互联网", city: "北京", isStar: false },
      { name: "陈强", avatarText: "陈", avatarColor: "bg-indigo", title: "CTO", company: "腾讯云", industry: "云计算", city: "深圳", isStar: true },
      { name: "刘洋", avatarText: "刘", avatarColor: "bg-purple", title: "合伙人", company: "普华永道", industry: "专业服务", city: "北京", isStar: false },
      { name: "赵敏", avatarText: "赵", avatarColor: "bg-blue", title: "市场总监", company: "阿里巴巴", industry: "互联网", city: "杭州", isStar: true }
    ]);
    common_vendor.onMounted(() => {
      var _a;
      const sys = common_vendor.index.getSystemInfoSync();
      safeAreaTop.value = ((_a = sys.safeAreaInsets) == null ? void 0 : _a.top) || 20;
    });
    const switchTab = (url) => {
      common_vendor.index.reLaunch({ url });
    };
    return (_ctx, _cache) => {
      return {
        a: common_vendor.p({
          type: "search",
          size: "18",
          color: "#9CA3AF"
        }),
        b: safeAreaTop.value + "px",
        c: common_vendor.f(categories, (item, index, i0) => {
          return {
            a: common_vendor.t(item),
            b: index,
            c: common_vendor.n(currentCategory.value === index ? "active" : ""),
            d: common_vendor.o(($event) => currentCategory.value = index, index)
          };
        }),
        d: common_vendor.p({
          type: "settings",
          size: "20",
          color: "#fff"
        }),
        e: common_vendor.f(cardList.value, (card, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(card.avatarText),
            b: common_vendor.n(card.avatarColor),
            c: common_vendor.t(card.name),
            d: card.isStar
          }, card.isStar ? {
            e: "d1c75cef-2-" + i0,
            f: common_vendor.p({
              type: "star-filled",
              size: "16",
              color: "#f59e0b"
            })
          } : {}, {
            g: common_vendor.t(card.title),
            h: "d1c75cef-3-" + i0,
            i: common_vendor.t(card.company),
            j: common_vendor.t(card.industry),
            k: common_vendor.t(card.city),
            l: index
          });
        }),
        f: common_vendor.p({
          type: "shop",
          size: "14",
          color: "#6B7280"
        }),
        g: safeAreaTop.value + 50 + "px",
        h: common_vendor.p({
          type: "vip",
          size: "28",
          color: "#9CA3AF"
        }),
        i: common_vendor.o(($event) => switchTab("/pages/index/index")),
        j: common_vendor.p({
          type: "staff-filled",
          size: "28",
          color: "#2563eb"
        }),
        k: common_vendor.p({
          type: "scan",
          size: "36",
          color: "#374151"
        }),
        l: common_vendor.o(($event) => switchTab("/pages/scan/scan")),
        m: common_vendor.p({
          type: "home",
          size: "28",
          color: "#9CA3AF"
        }),
        n: common_vendor.o(($event) => switchTab("/pages/community/community")),
        o: common_vendor.p({
          type: "person",
          size: "28",
          color: "#9CA3AF"
        }),
        p: common_vendor.o(($event) => switchTab("/pages/mine/mine"))
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-d1c75cef"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/folder/folder.js.map
