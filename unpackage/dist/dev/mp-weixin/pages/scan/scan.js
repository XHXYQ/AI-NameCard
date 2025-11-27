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
  __name: "scan",
  setup(__props) {
    const safeAreaTop = common_vendor.ref(0);
    const nearbyUsers = common_vendor.ref([
      { name: "周杰", time: "5m", job: "VP of Sales", company: "华为技术" },
      { name: "孙丽", time: "12m", job: "产品经理", company: "小米科技" },
      { name: "林峰", time: "18m", job: "架构师", company: "蚂蚁集团" },
      { name: "吴静", time: "25m", job: "运营总监", company: "美团" }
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
        a: safeAreaTop.value + "px",
        b: common_vendor.p({
          type: "scan",
          size: "80",
          color: "#fff"
        }),
        c: common_vendor.f(nearbyUsers.value, (user, index, i0) => {
          return {
            a: "344f468c-1-" + i0,
            b: common_vendor.t(user.name),
            c: common_vendor.t(user.time),
            d: common_vendor.t(user.job),
            e: common_vendor.t(user.company),
            f: "344f468c-2-" + i0,
            g: index
          };
        }),
        d: common_vendor.p({
          type: "person",
          size: "24",
          color: "#fff"
        }),
        e: common_vendor.p({
          type: "plusempty",
          size: "20",
          color: "#fff"
        }),
        f: safeAreaTop.value + 10 + "px",
        g: common_vendor.p({
          type: "vip",
          size: "28",
          color: "#9CA3AF"
        }),
        h: common_vendor.o(($event) => switchTab("/pages/index/index")),
        i: common_vendor.p({
          type: "staff",
          size: "28",
          color: "#9CA3AF"
        }),
        j: common_vendor.o(($event) => switchTab("/pages/folder/folder")),
        k: common_vendor.p({
          type: "scan",
          size: "36",
          color: "#2563eb"
        }),
        l: common_vendor.p({
          type: "home",
          size: "28",
          color: "#9CA3AF"
        }),
        m: common_vendor.o(($event) => switchTab("/pages/community/community")),
        n: common_vendor.p({
          type: "person",
          size: "28",
          color: "#9CA3AF"
        }),
        o: common_vendor.o(($event) => switchTab("/pages/mine/mine"))
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-344f468c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/scan/scan.js.map
