<template>
  <view class="page-container">
    <!-- 顶部自定义导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: safeAreaTop + 'px' }">
      <view class="nav-content">
        <!-- 社区页一般不需要复杂的顶部标题，或者可以放一个简单的标题 -->
        <!-- <text class="page-title">社区</text> -->
      </view>
    </view>

    <scroll-view scroll-y class="scroll-content" :style="{ paddingTop: (safeAreaTop + 10) + 'px' }">
      
      <!-- 1. 核心模块 (Core Modules) -->
      <view class="panel-box">
        <view class="panel-header flex-between">
          <view class="flex-start">
            <uni-icons type="tune" size="20" color="#2563eb"></uni-icons>
            <text class="p-title ml-1">核心模块</text>
          </view>
          <text class="link-btn">快速入口</text>
        </view>
        <view class="module-grid">
          <view class="module-item">
            <view class="icon-box bg-purple-light">
              <uni-icons type="staff-filled" size="28" color="#9333ea"></uni-icons>
            </view>
            <text class="m-text">商务圈子</text>
          </view>
          <view class="module-item">
            <view class="icon-box bg-blue-light">
              <uni-icons type="calendar-filled" size="28" color="#2563eb"></uni-icons>
            </view>
            <text class="m-text">活动中心</text>
          </view>
          <view class="module-item">
            <view class="icon-box bg-green-light">
              <uni-icons type="briefcase-filled" size="28" color="#10b981"></uni-icons>
            </view>
            <text class="m-text">资源对接</text>
          </view>
          <view class="module-item">
            <view class="icon-box bg-orange-light">
              <uni-icons type="book-filled" size="28" color="#f97316"></uni-icons>
            </view>
            <text class="m-text">学习中心</text>
          </view>
          <view class="module-item">
            <view class="icon-box bg-indigo-light">
              <uni-icons type="shop-filled" size="28" color="#6366f1"></uni-icons>
            </view>
            <text class="m-text">企业服务</text>
          </view>
        </view>
      </view>

      <!-- 2. 分类 Tab (Tabs) -->
      <view class="tab-row">
        <view 
          v-for="(tab, index) in tabs" 
          :key="index"
          :class="['tab-btn', currentTab === index ? 'active' : '']"
          @click="currentTab = index"
        >
          {{ tab }}
        </view>
      </view>

      <!-- 3. 内容区域 (Content Area) -->
      
      <!-- TAB 0: 动态 (Feed) -->
      <view v-if="currentTab === 0">
        <!-- 热门话题 -->
        <view class="hot-topic-card">
            <view class="topic-header">
            <uni-icons type="fire-filled" size="20" color="#fff"></uni-icons>
            <text class="topic-title">热门话题</text>
            </view>
            <view class="topic-tags">
            <text class="t-tag">#AI创业</text>
            <text class="t-tag">#投融资</text>
            <text class="t-tag">#企业数字化</text>
            </view>
        </view>

        <!-- 动态列表 (Feed List) -->
        <view class="feed-list">
            <!-- Feed Item 1 -->
            <view class="feed-card">
            <view class="user-row">
                <view class="avatar bg-indigo">李</view>
                <view class="user-meta">
                <view class="name-row">
                    <text class="u-name">李明</text>
                    <text class="u-time">2小时前</text>
                </view>
                <text class="u-title">创业者 · 某科技公司</text>
                </view>
                <view class="follow-btn">
                    <text>关注</text>
                </view>
            </view>
            <text class="feed-content">刚参加完AI峰会，收获满满！很高兴认识了这么多志同道合的朋友。未来AI将深刻改变商业模式，期待与大家深入交流。</text>
            <view class="feed-tags">
                <text class="f-tag">#人工智能</text>
                <text class="f-tag">#创业</text>
                <text class="f-tag">#峰会</text>
            </view>
            <view class="action-row">
                <view class="act-item">
                <uni-icons type="hand-up" size="18" color="#6B7280"></uni-icons>
                <text class="act-num">156</text>
                </view>
                <view class="act-item">
                <uni-icons type="chatbubble" size="18" color="#6B7280"></uni-icons>
                <text class="act-num">23</text>
                </view>
                <view class="act-item">
                <uni-icons type="redo" size="18" color="#6B7280"></uni-icons>
                </view>
            </view>
            </view>

            <!-- Feed Item 2 -->
            <view class="feed-card">
            <view class="user-row">
                <view class="avatar bg-blue">王</view>
                <view class="user-meta">
                <view class="name-row">
                    <text class="u-name">王芳</text>
                    <text class="u-time">5小时前</text>
                </view>
                <text class="u-title">投资人 · 红杉资本</text>
                </view>
                <view class="follow-btn">
                    <text>关注</text>
                </view>
            </view>
            <text class="feed-content">寻找优质的早期项目，特别关注AI、企业服务、新消费领域。欢迎创业者与我交流。</text>
            <view class="feed-tags">
                <text class="f-tag">#投资</text>
                <text class="f-tag">#创业</text>
            </view>
            <view class="action-row">
                <view class="act-item">
                <uni-icons type="hand-up" size="18" color="#6B7280"></uni-icons>
                <text class="act-num">89</text>
                </view>
                <view class="act-item">
                <uni-icons type="chatbubble" size="18" color="#6B7280"></uni-icons>
                <text class="act-num">15</text>
                </view>
                <view class="act-item">
                <uni-icons type="redo" size="18" color="#6B7280"></uni-icons>
                </view>
            </view>
            </view>

            <!-- Feed Item 3 -->
            <view class="feed-card">
            <view class="user-row">
                <view class="avatar bg-purple">陈</view>
                <view class="user-meta">
                <view class="name-row">
                    <text class="u-name">陈强</text>
                    <text class="u-time">1天前</text>
                </view>
                <text class="u-title">CTO · 腾讯</text>
                </view>
                <view class="follow-btn outlined">
                    <text>已关注</text>
                </view>
            </view>
            <text class="feed-content">【活动预告】下周三晚上举办技术交流沙龙，主题...</text>
            <view class="action-row">
                <view class="act-item">
                <uni-icons type="hand-up" size="18" color="#6B7280"></uni-icons>
                <text class="act-num">204</text>
                </view>
                <view class="act-item">
                <uni-icons type="chatbubble" size="18" color="#6B7280"></uni-icons>
                <text class="act-num">45</text>
                </view>
                <view class="act-item">
                <uni-icons type="redo" size="18" color="#6B7280"></uni-icons>
                </view>
            </view>
            </view>
        </view>
      </view>

      <!-- TAB 1: 活动 (Activity) -->
      <view v-if="currentTab === 1">
        <view class="activity-header-card">
            <view class="ah-content">
                <text class="ah-label">即将举办</text>
                <text class="ah-count">3</text>
            </view>
            <uni-icons type="calendar" size="48" color="rgba(255,255,255,0.3)"></uni-icons>
        </view>

        <view class="activity-list">
            <view class="activity-card" v-for="(item, index) in activityList" :key="index">
                <view class="date-box">
                    <uni-icons type="calendar-filled" size="24" color="#fff"></uni-icons>
                </view>
                <view class="act-info">
                    <text class="act-title">{{ item.title }}</text>
                    <view class="act-row">
                        <uni-icons type="calendar" size="14" color="#6B7280"></uni-icons>
                        <text class="act-text">{{ item.date }}</text>
                    </view>
                    <view class="act-row">
                        <uni-icons type="location" size="14" color="#6B7280"></uni-icons>
                        <text class="act-text">{{ item.location }}</text>
                    </view>
                    <view class="act-row">
                        <uni-icons type="staff" size="14" color="#6B7280"></uni-icons>
                        <text class="act-text">{{ item.count }} 人参加</text>
                    </view>
                    <view class="act-tag">{{ item.type }}</view>
                </view>
                <view class="act-btn">{{ item.btnText }}</view>
            </view>
        </view>
      </view>

      <!-- TAB 2: 话题 (Topic) -->
      <view v-if="currentTab === 2">
        <view class="topic-rank-header">
            <uni-icons type="medal-filled" size="24" color="#fff"></uni-icons>
            <view class="tr-text-box">
                <text class="tr-title">热门话题榜</text>
                <text class="tr-sub">发现最受关注的商业话题</text>
            </view>
        </view>

        <view class="rank-list">
            <view class="rank-item" v-for="(topic, index) in topicRankings" :key="index">
                <text :class="['rank-num', index < 3 ? 'top-rank' : '']">{{ topic.rank }}</text>
                <view class="rank-content">
                    <view class="rc-row">
                        <text class="rc-name">{{ topic.name }}</text>
                        <uni-icons v-if="topic.isTrend" type="arrowthinup" size="14" color="#10b981"></uni-icons>
                        <uni-icons v-if="topic.isNew" type="smallcircle" size="14" color="#f59e0b"></uni-icons>
                    </view>
                    <text class="rc-count">{{ topic.count }} 条讨论</text>
                </view>
                <view class="rank-btn">关注</view>
            </view>
        </view>
      </view>

      <!-- 底部留白 -->
      <view style="height: 180rpx;"></view>
    </scroll-view>

    <!-- 底部 TabBar -->
    <view class="tab-bar">
      <view class="tab-item" @click="switchTab('/pages/index/index')">
        <uni-icons type="vip" size="28" color="#9CA3AF" class="tab-icon"></uni-icons>
        <text class="tab-text">我的名片</text>
      </view>
      <view class="tab-item" @click="switchTab('/pages/folder/folder')">
        <uni-icons type="staff" size="28" color="#9CA3AF" class="tab-icon"></uni-icons>
        <text class="tab-text">名片夹</text>
      </view>
      <view class="tab-item scan-wrapper" @click="switchTab('/pages/scan/scan')">
        <view class="scan-circle">
          <uni-icons type="scan" size="36" color="#374151" class="scan-icon"></uni-icons>
          <text class="scan-text">扫一扫</text>
        </view>
      </view>
      <view class="tab-item active">
        <uni-icons type="home-filled" size="28" color="#2563eb" class="tab-icon"></uni-icons>
        <text class="tab-text">社区</text>
      </view>
      <view class="tab-item" @click="switchTab('/pages/mine/mine')">
        <uni-icons type="person" size="28" color="#9CA3AF" class="tab-icon"></uni-icons>
        <text class="tab-text">我的</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const safeAreaTop = ref(0);
const currentTab = ref(0);
const tabs = ['动态', '活动', '话题'];

// Mock Data for Activity
const activityList = ref([
  { title: '2025中国企业数字化峰会', date: '12月5日', location: '北京国际会议中心', count: 2340, type: '行业峰会', btnText: '报名' },
  { title: '创投对接会·第38期', date: '11月28日', location: '中关村创业大街', count: 156, type: '投融资', btnText: '报名' },
  { title: 'AI产品经理沙龙', date: '11月30日', location: '线上直播', count: 890, type: '行业交流', btnText: '报名' },
]);

// Mock Data for Topics
const topicRankings = ref([
  { rank: 1, name: '#AI创业', count: 1234, isTrend: true, isNew: false },
  { rank: 2, name: '#投融资', count: 890, isTrend: true, isNew: false },
  { rank: 3, name: '#企业数字化', count: 756, isTrend: false, isNew: true },
  { rank: 4, name: '#出海', count: 645, isTrend: true, isNew: false },
]);

onMounted(() => {
  const sys = uni.getSystemInfoSync();
  safeAreaTop.value = sys.safeAreaInsets?.top || 20;
});

const switchTab = (url) => {
  uni.reLaunch({ url });
};
</script>

<style lang="scss" scoped>
$bg-main: #F4F6F9;
$text-primary: #1F2937;
$text-secondary: #6B7280;
$radius-base: 24rpx;
$nav-height: 110rpx;

.page-container {
  height: 100vh;
  overflow: hidden;
  background-color: $bg-main;
  display: flex;
  flex-direction: column;
  position: relative;
}

.nav-bar {
  /* 占位，无具体内容但保留高度 */
  width: 100%;
  z-index: 100;
}

.scroll-content {
  flex: 1;
  height: 100%;
  box-sizing: border-box;
  padding-bottom: calc(#{$nav-height} + env(safe-area-inset-bottom));
}

/* 通用 Panel */
.panel-box {
  background: #fff;
  margin: 0 24rpx 24rpx;
  border-radius: 32rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.03);
}

.panel-header {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
  
  .flex-start { display: flex; align-items: center; }
  .flex-between { justify-content: space-between; }
  
  .p-title { font-size: 30rpx; font-weight: bold; color: $text-primary; }
  .ml-1 { margin-left: 12rpx; }
  .link-btn { font-size: 24rpx; color: $text-secondary; }
}

/* 核心模块 Grid */
.module-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24rpx;
  
  .module-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    
    /* 特殊处理：第4和第5个元素跨行或者居中？ 设计图看起来是 3上 2下 或者是两行 */
    /* 设计图看起来是第一行3个，第二行2个且宽度拉伸。 这里简单处理为 grid-cols-3，第二行会左对齐。
       为了完美复刻，可以使用 flex-wrap */
  }
}
/* 重写 module-grid 为 flex 布局以匹配 3+2 布局 */
.module-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 20rpx;
  
  .module-item {
    width: 30%; /* 大约一行3个 */
    display: flex;
    flex-direction: column;
    align-items: center;
    background: #FAFAFA;
    padding: 20rpx 0;
    border-radius: 20rpx;
    margin-bottom: 10rpx;
    
    &:nth-child(4), &:nth-child(5) {
        width: 48%; /* 第二行两个平分 */
    }

    .icon-box {
      width: 80rpx;
      height: 80rpx;
      border-radius: 20rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 12rpx;
      
      &.bg-purple-light { background: #f3e8ff; }
      &.bg-blue-light { background: #dbeafe; }
      &.bg-green-light { background: #dcfce7; }
      &.bg-orange-light { background: #ffedd5; }
      &.bg-indigo-light { background: #e0e7ff; }
    }
    
    .m-text { font-size: 24rpx; color: $text-primary; font-weight: 500; }
  }
}

/* 分类 Tab */
.tab-row {
  display: flex;
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 16rpx;
  padding: 8rpx;
  box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.02);
  
  .tab-btn {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: $text-secondary;
    padding: 16rpx 0;
    border-radius: 12rpx;
    transition: all 0.3s;
    
    &.active {
      background: #2563eb;
      color: #fff;
      font-weight: 600;
      box-shadow: 0 4rpx 12rpx rgba(37, 99, 235, 0.3);
      
      &::after {
        display: none;
      }
    }
  }
}

/* 热门话题 */
.hot-topic-card {
  margin: 0 24rpx 24rpx;
  background: linear-gradient(90deg, #f97316, #ec4899, #db2777);
  border-radius: 24rpx;
  padding: 24rpx 32rpx;
  color: #fff;
  
  .topic-header {
    display: flex;
    align-items: center;
    margin-bottom: 16rpx;
    
    .topic-title { font-size: 30rpx; font-weight: bold; margin-left: 8rpx; }
  }
  
  .topic-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 16rpx;
    
    .t-tag {
      background: rgba(255,255,255,0.2);
      padding: 6rpx 20rpx;
      border-radius: 100rpx;
      font-size: 24rpx;
      backdrop-filter: blur(4px);
    }
  }
}

/* 动态列表 */
.feed-list {
  padding: 0 24rpx;
}

.feed-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  
  .user-row {
    display: flex;
    margin-bottom: 20rpx;
    
    .avatar {
      width: 80rpx;
      height: 80rpx;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 32rpx;
      font-weight: bold;
      margin-right: 20rpx;
      
      &.bg-indigo { background: #6366f1; }
      &.bg-blue { background: #3b82f6; }
      &.bg-purple { background: #8b5cf6; }
    }
    
    .user-meta {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      
      .name-row {
        display: flex;
        align-items: baseline;
        margin-bottom: 4rpx;
        
        .u-name { font-size: 30rpx; font-weight: bold; color: $text-primary; margin-right: 16rpx; }
        .u-time { font-size: 22rpx; color: $text-secondary; }
      }
      
      .u-title { font-size: 24rpx; color: $text-secondary; }
    }
  }
  
  .feed-content {
    font-size: 28rpx;
    color: #374151;
    line-height: 1.6;
    margin-bottom: 20rpx;
    display: block;
  }
  
  .feed-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 12rpx;
    margin-bottom: 24rpx;
    
    .f-tag {
      font-size: 22rpx;
      color: #2563eb;
      background: #eff6ff;
      padding: 4rpx 12rpx;
      border-radius: 8rpx;
    }
  }
  
  .action-row {
    display: flex;
    border-top: 1rpx solid #f3f4f6;
    padding-top: 20rpx;
    
    .act-item {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8rpx;
      
      .act-num { font-size: 24rpx; color: $text-secondary; }
    }
  }
}

/* ================= Activity Tab Styles ================= */
.activity-header-card {
  margin: 0 24rpx 24rpx;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
  border-radius: 32rpx;
  padding: 32rpx 40rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  box-shadow: 0 8rpx 20rpx rgba(59, 130, 246, 0.25);
  
  .ah-content {
    display: flex;
    flex-direction: column;
    .ah-label { font-size: 28rpx; opacity: 0.9; margin-bottom: 8rpx; }
    .ah-count { font-size: 64rpx; font-weight: bold; line-height: 1; }
  }
}

.activity-list {
  padding: 0 24rpx;
  
  .activity-card {
    background: #fff;
    border-radius: 32rpx;
    padding: 32rpx;
    margin-bottom: 20rpx;
    display: flex;
    align-items: flex-start;
    box-shadow: 0 4rpx 16rpx rgba(0,0,0,0.02);
    
    .date-box {
      width: 88rpx;
      height: 88rpx;
      background: #10b981;
      border-radius: 24rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 24rpx;
      flex-shrink: 0;
    }
    
    .act-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .act-title { font-size: 30rpx; font-weight: 800; color: #1F2937; margin-bottom: 12rpx; }
      
      .act-row {
        display: flex;
        align-items: center;
        margin-bottom: 8rpx;
        .act-text { font-size: 24rpx; color: #6B7280; margin-left: 8rpx; }
      }
      
      .act-tag {
        display: inline-block;
        font-size: 22rpx;
        color: #3b82f6;
        background: #eff6ff;
        padding: 6rpx 16rpx;
        border-radius: 8rpx;
        align-self: flex-start;
        margin-top: 8rpx;
        font-weight: 600;
      }
    }
    
    .act-btn {
      background: #2563eb;
      color: #fff;
      font-size: 26rpx;
      padding: 12rpx 32rpx;
      border-radius: 100rpx;
      font-weight: 600;
      margin-top: 12rpx;
      box-shadow: 0 4rpx 10rpx rgba(37, 99, 235, 0.2);
    }
  }
}

/* ================= Topic Tab Styles ================= */
.topic-rank-header {
  margin: 0 24rpx 24rpx;
  background: linear-gradient(135deg, #d946ef 0%, #db2777 100%);
  border-radius: 32rpx;
  padding: 32rpx;
  display: flex;
  align-items: center;
  color: #fff;
  box-shadow: 0 8rpx 20rpx rgba(219, 39, 119, 0.25);
  
  .tr-text-box {
    margin-left: 24rpx;
    display: flex;
    flex-direction: column;
    .tr-title { font-size: 34rpx; font-weight: bold; margin-bottom: 4rpx; }
    .tr-sub { font-size: 24rpx; opacity: 0.9; }
  }
}

.rank-list {
  padding: 0 24rpx;
  
  .rank-item {
    background: #fff;
    border-radius: 24rpx;
    padding: 28rpx 32rpx;
    margin-bottom: 20rpx;
    display: flex;
    align-items: center;
    box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.02);
    
    .rank-num {
      font-size: 40rpx;
      font-weight: bold;
      color: #9CA3AF;
      width: 60rpx;
      text-align: center;
      margin-right: 24rpx;
      font-style: italic;
      
      &.top-rank { color: #2563eb; }
    }
    
    .rank-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .rc-row {
        display: flex;
        align-items: center;
        margin-bottom: 6rpx;
        
        .rc-name { font-size: 30rpx; font-weight: bold; color: #374151; margin-right: 12rpx; }
      }
      
      .rc-count { font-size: 24rpx; color: #6B7280; }
    }
    
    .rank-btn {
      font-size: 26rpx;
      color: #6B7280;
      background: #F3F4F6;
      padding: 10rpx 32rpx;
      border-radius: 100rpx;
      font-weight: 500;
    }
  }
}

/* 底部 TabBar */
.tab-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: $nav-height;
  background: #fff;
  border-top: 1rpx solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 999;
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.05);

  .tab-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    
    .tab-icon { margin-bottom: 6rpx; }
    .tab-text { font-size: 20rpx; color: #9CA3AF; font-weight: 500; }
    
    &.active {
      .tab-text { color: #2563eb; }
    }

    &.scan-wrapper {
      position: relative;
      .scan-circle {
        position: absolute;
        top: -50rpx;
        left: 50%;
        transform: translateX(-50%);
        width: 120rpx;
        height: 120rpx;
        background: #fff;
        border-radius: 50%;
        box-shadow: 0 -4rpx 10rpx rgba(0,0,0,0.05);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        
        .scan-icon { margin-bottom: 4rpx; }
        .scan-text { font-size: 22rpx; color: #374151; font-weight: bold; }
      }
    }
  }
}
</style>

