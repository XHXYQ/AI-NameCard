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
  __name: "index",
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
          type: "color-filled",
          size: "28",
          color: "#fff"
        }),
        c: common_vendor.o(($event) => onTap("design")),
        d: common_vendor.p({
          type: "upload-filled",
          size: "28",
          color: "#fff"
        }),
        e: common_vendor.o(($event) => onTap("upload")),
        f: common_vendor.p({
          type: "images-filled",
          size: "28",
          color: "#fff"
        }),
        g: common_vendor.o(($event) => onTap("album")),
        h: common_vendor.p({
          type: "star-filled",
          size: "28",
          color: "#fff"
        }),
        i: common_vendor.o(($event) => onTap("ai")),
        j: common_vendor.p({
          type: "compose",
          size: "20",
          color: "#fff"
        }),
        k: common_vendor.p({
          type: "scan",
          size: "20",
          color: "#fff"
        }),
        l: common_vendor.p({
          type: "paperclip",
          size: "20",
          color: "#fff"
        }),
        m: common_vendor.p({
          type: "email",
          size: "18",
          color: "rgba(255,255,255,0.9)"
        }),
        n: common_vendor.p({
          type: "phone",
          size: "18",
          color: "rgba(255,255,255,0.9)"
        }),
        o: common_vendor.p({
          type: "location",
          size: "18",
          color: "rgba(255,255,255,0.9)"
        }),
        p: common_vendor.p({
          type: "videocam-filled",
          size: "24",
          color: "#3b82f6"
        }),
        q: common_vendor.p({
          type: "gear",
          size: "14",
          color: "#4f46e5"
        }),
        r: common_vendor.p({
          type: "videocam",
          size: "16",
          color: "#374151"
        }),
        s: common_vendor.p({
          type: "paperplane-filled",
          size: "32",
          color: "#fff"
        }),
        t: common_vendor.p({
          type: "link",
          size: "16",
          color: "#374151"
        }),
        v: common_vendor.p({
          type: "globe",
          size: "24",
          color: "#2563eb"
        }),
        w: common_vendor.p({
          type: "forward",
          size: "16",
          color: "#9CA3AF"
        }),
        x: common_vendor.p({
          type: "cloud-download",
          size: "24",
          color: "#ea580c"
        }),
        y: common_vendor.p({
          type: "forward",
          size: "16",
          color: "#9CA3AF"
        }),
        z: common_vendor.p({
          type: "medal-filled",
          size: "24",
          color: "#ea580c"
        }),
        A: common_vendor.p({
          type: "vip-filled",
          size: "40",
          color: "#b45309"
        }),
        B: common_vendor.p({
          type: "shop-filled",
          size: "24",
          color: "#9333ea"
        }),
        C: common_vendor.p({
          type: "bars",
          size: "28",
          color: "#2563eb"
        }),
        D: common_vendor.p({
          type: "staff-filled",
          size: "28",
          color: "#db2777"
        }),
        E: common_vendor.p({
          type: "vip-filled",
          size: "28",
          color: "#d97706"
        }),
        F: common_vendor.p({
          type: "smallcircle-filled",
          size: "24",
          color: "#2563eb"
        }),
        G: common_vendor.p({
          type: "chatbubble-filled",
          size: "32",
          color: "#0891b2"
        }),
        H: common_vendor.p({
          type: "person-filled",
          size: "32",
          color: "#be123c"
        }),
        I: common_vendor.p({
          type: "heart-filled",
          size: "24",
          color: "#16a34a"
        }),
        J: common_vendor.p({
          type: "fire-filled",
          size: "24",
          color: "#ea580c"
        }),
        K: common_vendor.p({
          type: "mic-filled",
          size: "32",
          color: "#f97316"
        }),
        L: common_vendor.p({
          type: "images-filled",
          size: "32",
          color: "#8b5cf6"
        }),
        M: common_vendor.p({
          type: "notification-filled",
          size: "32",
          color: "#3b82f6"
        }),
        N: common_vendor.p({
          type: "calendar-filled",
          size: "32",
          color: "#06b6d4"
        }),
        O: common_vendor.p({
          type: "location-filled",
          size: "32",
          color: "#ec4899"
        }),
        P: common_vendor.p({
          type: "hand-up-filled",
          size: "32",
          color: "#d97706"
        }),
        Q: common_vendor.p({
          type: "flag-filled",
          size: "32",
          color: "#0ea5e9"
        }),
        R: common_vendor.p({
          type: "folder-add-filled",
          size: "32",
          color: "#a855f7"
        }),
        S: safeAreaTop.value + 10 + "px",
        T: common_vendor.p({
          type: "vip-filled",
          size: "28",
          color: "#2563eb"
        }),
        U: common_vendor.p({
          type: "staff",
          size: "28",
          color: "#9CA3AF"
        }),
        V: common_vendor.o(($event) => switchTab("/pages/folder/folder")),
        W: common_vendor.p({
          type: "scan",
          size: "36",
          color: "#374151"
        }),
        X: common_vendor.o(($event) => switchTab("/pages/scan/scan")),
        Y: common_vendor.p({
          type: "home",
          size: "28",
          color: "#9CA3AF"
        }),
        Z: common_vendor.o(($event) => switchTab("/pages/community/community")),
        aa: common_vendor.p({
          type: "person",
          size: "28",
          color: "#9CA3AF"
        }),
        ab: common_vendor.o(($event) => switchTab("/pages/mine/mine"))
      };
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
