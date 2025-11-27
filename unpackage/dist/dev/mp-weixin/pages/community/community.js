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
  __name: "community",
  setup(__props) {
    const safeAreaTop = common_vendor.ref(0);
    const currentTab = common_vendor.ref(0);
    const tabs = ["动态", "活动", "话题"];
    const activityList = common_vendor.ref([
      { title: "2025中国企业数字化峰会", date: "12月5日", location: "北京国际会议中心", count: 2340, type: "行业峰会", btnText: "报名" },
      { title: "创投对接会·第38期", date: "11月28日", location: "中关村创业大街", count: 156, type: "投融资", btnText: "报名" },
      { title: "AI产品经理沙龙", date: "11月30日", location: "线上直播", count: 890, type: "行业交流", btnText: "报名" }
    ]);
    const topicRankings = common_vendor.ref([
      { rank: 1, name: "#AI创业", count: 1234, isTrend: true, isNew: false },
      { rank: 2, name: "#投融资", count: 890, isTrend: true, isNew: false },
      { rank: 3, name: "#企业数字化", count: 756, isTrend: false, isNew: true },
      { rank: 4, name: "#出海", count: 645, isTrend: true, isNew: false }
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
      return common_vendor.e({
        a: safeAreaTop.value + "px",
        b: common_vendor.p({
          type: "tune",
          size: "20",
          color: "#2563eb"
        }),
        c: common_vendor.p({
          type: "staff-filled",
          size: "28",
          color: "#9333ea"
        }),
        d: common_vendor.p({
          type: "calendar-filled",
          size: "28",
          color: "#2563eb"
        }),
        e: common_vendor.p({
          type: "briefcase-filled",
          size: "28",
          color: "#10b981"
        }),
        f: common_vendor.p({
          type: "book-filled",
          size: "28",
          color: "#f97316"
        }),
        g: common_vendor.p({
          type: "shop-filled",
          size: "28",
          color: "#6366f1"
        }),
        h: common_vendor.f(tabs, (tab, index, i0) => {
          return {
            a: common_vendor.t(tab),
            b: index,
            c: common_vendor.n(currentTab.value === index ? "active" : ""),
            d: common_vendor.o(($event) => currentTab.value = index, index)
          };
        }),
        i: currentTab.value === 0
      }, currentTab.value === 0 ? {
        j: common_vendor.p({
          type: "fire-filled",
          size: "20",
          color: "#fff"
        }),
        k: common_vendor.p({
          type: "hand-up",
          size: "18",
          color: "#6B7280"
        }),
        l: common_vendor.p({
          type: "chatbubble",
          size: "18",
          color: "#6B7280"
        }),
        m: common_vendor.p({
          type: "redo",
          size: "18",
          color: "#6B7280"
        }),
        n: common_vendor.p({
          type: "hand-up",
          size: "18",
          color: "#6B7280"
        }),
        o: common_vendor.p({
          type: "chatbubble",
          size: "18",
          color: "#6B7280"
        }),
        p: common_vendor.p({
          type: "redo",
          size: "18",
          color: "#6B7280"
        }),
        q: common_vendor.p({
          type: "hand-up",
          size: "18",
          color: "#6B7280"
        }),
        r: common_vendor.p({
          type: "chatbubble",
          size: "18",
          color: "#6B7280"
        }),
        s: common_vendor.p({
          type: "redo",
          size: "18",
          color: "#6B7280"
        })
      } : {}, {
        t: currentTab.value === 1
      }, currentTab.value === 1 ? {
        v: common_vendor.p({
          type: "calendar",
          size: "48",
          color: "rgba(255,255,255,0.3)"
        }),
        w: common_vendor.f(activityList.value, (item, index, i0) => {
          return {
            a: "a6ef5318-17-" + i0,
            b: common_vendor.t(item.title),
            c: "a6ef5318-18-" + i0,
            d: common_vendor.t(item.date),
            e: "a6ef5318-19-" + i0,
            f: common_vendor.t(item.location),
            g: "a6ef5318-20-" + i0,
            h: common_vendor.t(item.count),
            i: common_vendor.t(item.type),
            j: common_vendor.t(item.btnText),
            k: index
          };
        }),
        x: common_vendor.p({
          type: "calendar-filled",
          size: "24",
          color: "#fff"
        }),
        y: common_vendor.p({
          type: "calendar",
          size: "14",
          color: "#6B7280"
        }),
        z: common_vendor.p({
          type: "location",
          size: "14",
          color: "#6B7280"
        }),
        A: common_vendor.p({
          type: "staff",
          size: "14",
          color: "#6B7280"
        })
      } : {}, {
        B: currentTab.value === 2
      }, currentTab.value === 2 ? {
        C: common_vendor.p({
          type: "medal-filled",
          size: "24",
          color: "#fff"
        }),
        D: common_vendor.f(topicRankings.value, (topic, index, i0) => {
          return common_vendor.e({
            a: common_vendor.t(topic.rank),
            b: common_vendor.n(index < 3 ? "top-rank" : ""),
            c: common_vendor.t(topic.name),
            d: topic.isTrend
          }, topic.isTrend ? {
            e: "a6ef5318-22-" + i0,
            f: common_vendor.p({
              type: "arrowthinup",
              size: "14",
              color: "#10b981"
            })
          } : {}, {
            g: topic.isNew
          }, topic.isNew ? {
            h: "a6ef5318-23-" + i0,
            i: common_vendor.p({
              type: "smallcircle",
              size: "14",
              color: "#f59e0b"
            })
          } : {}, {
            j: common_vendor.t(topic.count),
            k: index
          });
        })
      } : {}, {
        E: safeAreaTop.value + 10 + "px",
        F: common_vendor.p({
          type: "vip",
          size: "28",
          color: "#9CA3AF"
        }),
        G: common_vendor.o(($event) => switchTab("/pages/index/index")),
        H: common_vendor.p({
          type: "staff",
          size: "28",
          color: "#9CA3AF"
        }),
        I: common_vendor.o(($event) => switchTab("/pages/folder/folder")),
        J: common_vendor.p({
          type: "scan",
          size: "36",
          color: "#374151"
        }),
        K: common_vendor.o(($event) => switchTab("/pages/scan/scan")),
        L: common_vendor.p({
          type: "home-filled",
          size: "28",
          color: "#2563eb"
        }),
        M: common_vendor.p({
          type: "person",
          size: "28",
          color: "#9CA3AF"
        }),
        N: common_vendor.o(($event) => switchTab("/pages/mine/mine"))
      });
    };
  }
};
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["__scopeId", "data-v-a6ef5318"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/community/community.js.map
