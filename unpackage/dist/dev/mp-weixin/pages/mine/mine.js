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
  __name: "mine",
  setup(__props) {
    const safeAreaTop = common_vendor.ref(0);
    common_vendor.onMounted(() => {
      var _a;
      const sys = common_vendor.index.getSystemInfoSync();
      safeAreaTop.value = ((_a = sys.safeAreaInsets) == null ? void 0 : _a.top) || 20;
    });
    const onTap = (key) => {
      common_vendor.index.showToast({ title: "点击: " + key, icon: "none" });
    };
    const switchTab = (url) => {
      common_vendor.index.reLaunch({ url });
    };
    return (_ctx, _cache) => {
      return {
        a: safeAreaTop.value + "px",
        b: common_vendor.p({
          type: "vip-filled",
          size: "20",
          color: "#FCD34D"
        }),
        c: common_vendor.p({
          type: "star-filled",
          size: "24",
          color: "#fff"
        }),
        d: common_vendor.p({
          type: "gear",
          size: "22",
          color: "#4B5563"
        }),
        e: common_vendor.p({
          type: "right",
          size: "16",
          color: "#9CA3AF"
        }),
        f: common_vendor.o(($event) => onTap("settings")),
        g: common_vendor.p({
          type: "notification",
          size: "22",
          color: "#4B5563"
        }),
        h: common_vendor.p({
          type: "right",
          size: "16",
          color: "#9CA3AF"
        }),
        i: common_vendor.o(($event) => onTap("notifications")),
        j: common_vendor.p({
          type: "locked",
          size: "22",
          color: "#4B5563"
        }),
        k: common_vendor.p({
          type: "right",
          size: "16",
          color: "#9CA3AF"
        }),
        l: common_vendor.o(($event) => onTap("privacy")),
        m: common_vendor.p({
          type: "medal",
          size: "22",
          color: "#4B5563"
        }),
        n: common_vendor.p({
          type: "right",
          size: "16",
          color: "#9CA3AF"
        }),
        o: common_vendor.o(($event) => onTap("badges")),
        p: common_vendor.p({
          type: "help",
          size: "22",
          color: "#4B5563"
        }),
        q: common_vendor.p({
          type: "right",
          size: "16",
          color: "#9CA3AF"
        }),
        r: common_vendor.o(($event) => onTap("help")),
        s: common_vendor.p({
          type: "staff-filled",
          size: "20",
          color: "#EF4444"
        }),
        t: common_vendor.o(($event) => onTap("logout")),
        v: safeAreaTop.value + 10 + "px",
        w: common_vendor.p({
          type: "vip",
          size: "28",
          color: "#9CA3AF"
        }),
        x: common_vendor.o(($event) => switchTab("/pages/index/index")),
        y: common_vendor.p({
          type: "staff",
          size: "28",
          color: "#9CA3AF"
        }),
        z: common_vendor.o(($event) => switchTab("/pages/folder/folder")),
        A: common_vendor.p({
          type: "scan",
          size: "36",
          color: "#374151"
        }),
        B: common_vendor.o(($event) => switchTab("/pages/scan/scan")),
        C: common_vendor.p({
          type: "home",
          size: "28",
          color: "#9CA3AF"
        }),
        D: common_vendor.o(($event) => switchTab("/pages/community/community")),
        E: common_vendor.p({
          type: "person-filled",
          size: "28",
          color: "#2563eb"
        })
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-7c2ebfa5"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mine/mine.js.map
