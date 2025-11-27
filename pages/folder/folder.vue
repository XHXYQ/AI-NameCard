<template>
  <view class="page-container">
    <!-- 顶部自定义导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: safeAreaTop + 'px' }">
      <view class="nav-content">
        <!-- 搜索栏 -->
        <view class="search-box">
          <uni-icons type="search" size="18" color="#9CA3AF"></uni-icons>
          <input type="text" placeholder="搜索姓名或公司..." class="search-input" placeholder-class="placeholder-style" />
        </view>
      </view>
    </view>

    <scroll-view scroll-y class="scroll-content" :style="{ paddingTop: (safeAreaTop + 50) + 'px' }">
      
      <!-- 1. 分类标签 (Categories) -->
      <scroll-view scroll-x class="category-scroll" :show-scrollbar="false">
        <view class="category-list">
          <view 
            v-for="(item, index) in categories" 
            :key="index"
            :class="['category-item', currentCategory === index ? 'active' : '']"
            @click="currentCategory = index"
          >
            {{ item }}
          </view>
        </view>
      </scroll-view>

      <!-- 2. 统计卡片 (Stats Card) -->
      <view class="stats-card">
        <view class="stats-bg"></view>
        <view class="stats-content">
            <view class="stats-info">
                <view class="stat-col">
                    <text class="s-label">名片总数</text>
                    <text class="s-num">5</text>
                </view>
                <view class="stat-col">
                    <text class="s-label">收藏名片</text>
                    <text class="s-num">3</text>
                </view>
            </view>
            <view class="filter-btn">
                <uni-icons type="settings" size="20" color="#fff"></uni-icons>
            </view>
        </view>
      </view>

      <!-- 3. 名片列表 (Card List) -->
      <view class="card-list">
        <view class="name-card" v-for="(card, index) in cardList" :key="index">
          <view :class="['avatar-box', card.avatarColor]">
            <text class="avatar-text">{{ card.avatarText }}</text>
          </view>
          <view class="card-info">
            <view class="info-header">
              <text class="name">{{ card.name }}</text>
              <uni-icons v-if="card.isStar" type="star-filled" size="16" color="#f59e0b" class="star-icon"></uni-icons>
            </view>
            <text class="title">{{ card.title }}</text>
            <view class="company-row">
              <uni-icons type="shop" size="14" color="#6B7280"></uni-icons>
              <text class="company">{{ card.company }}</text>
            </view>
            <view class="tags-row">
              <text class="tag">{{ card.industry }}</text>
              <text class="dot">•</text>
              <text class="tag">{{ card.city }}</text>
            </view>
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
      <view class="tab-item active">
        <uni-icons type="staff-filled" size="28" color="#2563eb" class="tab-icon"></uni-icons>
        <text class="tab-text">名片夹</text>
      </view>
      <view class="tab-item scan-wrapper" @click="switchTab('/pages/scan/scan')">
        <view class="scan-circle">
          <uni-icons type="scan" size="36" color="#374151" class="scan-icon"></uni-icons>
          <text class="scan-text">扫一扫</text>
        </view>
      </view>
      <view class="tab-item" @click="switchTab('/pages/community/community')">
        <uni-icons type="home" size="28" color="#9CA3AF" class="tab-icon"></uni-icons>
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
const currentCategory = ref(0);
const categories = ['全部', '金融投资', '互联网', '云计算', '专业服务'];

const cardList = ref([
  { name: '李华', avatarText: '李', avatarColor: 'bg-purple', title: '投资总监', company: '红杉资本', industry: '金融投资', city: '上海', isStar: true },
  { name: '王芳', avatarText: '王', avatarColor: 'bg-blue', title: 'CMO', company: '字节跳动', industry: '互联网', city: '北京', isStar: false },
  { name: '陈强', avatarText: '陈', avatarColor: 'bg-indigo', title: 'CTO', company: '腾讯云', industry: '云计算', city: '深圳', isStar: true },
  { name: '刘洋', avatarText: '刘', avatarColor: 'bg-purple', title: '合伙人', company: '普华永道', industry: '专业服务', city: '北京', isStar: false },
  { name: '赵敏', avatarText: '赵', avatarColor: 'bg-blue', title: '市场总监', company: '阿里巴巴', industry: '互联网', city: '杭州', isStar: true },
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
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  background-color: $bg-main;
  
  .nav-content {
    height: 50px;
    display: flex;
    align-items: center;
    padding: 0 24rpx;
  }
}

.search-box {
  flex: 1;
  height: 72rpx;
  background: #fff;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  padding: 0 24rpx;
  
  .search-input {
    flex: 1;
    margin-left: 12rpx;
    font-size: 28rpx;
    color: $text-primary;
  }
  .placeholder-style {
    color: #9CA3AF;
  }
}

.scroll-content {
  flex: 1;
  height: 100%;
  box-sizing: border-box;
  padding-bottom: calc(#{$nav-height} + env(safe-area-inset-bottom));
}

/* 分类 Tabs */
.category-scroll {
  white-space: nowrap;
  margin-bottom: 24rpx;
  
  .category-list {
    padding: 0 24rpx;
    display: flex;
    gap: 20rpx;
  }
  
  .category-item {
    display: inline-block;
    padding: 12rpx 32rpx;
    background: #fff;
    border-radius: 100rpx;
    font-size: 28rpx;
    color: $text-secondary;
    border: 2rpx solid transparent;
    
    &.active {
      background: #2563eb;
      color: #fff;
      font-weight: 500;
    }
  }
}

/* 统计卡片 */
.stats-card {
  margin: 0 24rpx 32rpx;
  height: 180rpx;
  border-radius: 32rpx;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10rpx 20rpx rgba(37, 99, 235, 0.2);
  
  .stats-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #2563eb, #9333ea);
  }
  
  .stats-content {
    position: relative;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40rpx;
    
    .stats-info {
      display: flex;
      gap: 60rpx;
      
      .stat-col {
        display: flex;
        flex-direction: column;
        
        .s-label { font-size: 24rpx; color: rgba(255,255,255,0.8); margin-bottom: 8rpx; }
        .s-num { font-size: 48rpx; font-weight: bold; color: #fff; }
      }
    }
    
    .filter-btn {
      width: 80rpx;
      height: 80rpx;
      background: rgba(255,255,255,0.2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(4px);
    }
  }
}

/* 名片列表 */
.card-list {
  padding: 0 24rpx;
}

.name-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  display: flex;
  align-items: flex-start;
  box-shadow: 0 4rpx 8rpx rgba(0,0,0,0.02);
  
  .avatar-box {
    width: 96rpx;
    height: 96rpx;
    border-radius: 24rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 24rpx;
    
    &.bg-purple { background: linear-gradient(135deg, #8b5cf6, #c084fc); }
    &.bg-blue { background: linear-gradient(135deg, #3b82f6, #60a5fa); }
    &.bg-indigo { background: linear-gradient(135deg, #6366f1, #818cf8); }
    
    .avatar-text { font-size: 40rpx; font-weight: bold; color: #fff; }
  }
  
  .card-info {
    flex: 1;
    
    .info-header {
      display: flex;
      align-items: center;
      margin-bottom: 4rpx;
      
      .name { font-size: 32rpx; font-weight: bold; color: $text-primary; margin-right: 12rpx; }
    }
    
    .title { font-size: 26rpx; color: $text-secondary; display: block; margin-bottom: 12rpx; }
    
    .company-row {
      display: flex;
      align-items: center;
      margin-bottom: 12rpx;
      
      .company { font-size: 26rpx; color: #4B5563; margin-left: 8rpx; font-weight: 500; }
    }
    
    .tags-row {
      display: flex;
      align-items: center;
      
      .tag { font-size: 22rpx; color: #9CA3AF; }
      .dot { margin: 0 8rpx; font-size: 22rpx; color: #D1D5DB; }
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
