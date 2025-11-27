<template>
  <view class="page-container">
    <!-- 顶部自定义导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: safeAreaTop + 'px' }">
      <view class="nav-content">
        <!-- 标题 (如果需要) -->
      </view>
    </view>

    <scroll-view scroll-y class="scroll-content" :style="{ paddingTop: (safeAreaTop + 10) + 'px' }">
      
      <!-- 1. 扫描卡片 (Scan Card) -->
      <view class="scan-card-container">
        <view class="scan-card">
          <view class="qr-icon-box">
            <uni-icons type="scan" size="80" color="#fff"></uni-icons>
          </view>
          <text class="scan-title">扫描二维码交换名片</text>
          <text class="scan-subtitle">将二维码置于扫描框内</text>
        </view>
      </view>

      <!-- 2. 附近的人 (People Nearby) -->
      <view class="section-header">
        <text class="section-title">附近的人</text>
        <text class="section-info">4 人在线</text>
      </view>

      <view class="user-list">
        <view class="user-card" v-for="(user, index) in nearbyUsers" :key="index">
          <view class="avatar-circle">
            <uni-icons type="person" size="24" color="#fff"></uni-icons>
          </view>
          <view class="user-info">
            <view class="info-top">
              <text class="u-name">{{ user.name }}</text>
              <text class="u-time">{{ user.time }}</text>
            </view>
            <text class="u-job">{{ user.job }}</text>
            <text class="u-company">{{ user.company }}</text>
          </view>
          <view class="add-btn">
            <uni-icons type="plusempty" size="20" color="#fff"></uni-icons>
          </view>
        </view>
      </view>

      <!-- 3. 底部提示 (Hint) -->
      <view class="hint-box">
        <text class="hint-icon">💡</text>
        <text class="hint-text">提示：开启蓝牙和位置权限，可以发现更多附近的商务人士</text>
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
      <view class="tab-item scan-wrapper active">
        <view class="scan-circle">
          <uni-icons type="scan" size="36" color="#2563eb" class="scan-icon"></uni-icons>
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

const nearbyUsers = ref([
  { name: '周杰', time: '5m', job: 'VP of Sales', company: '华为技术' },
  { name: '孙丽', time: '12m', job: '产品经理', company: '小米科技' },
  { name: '林峰', time: '18m', job: '架构师', company: '蚂蚁集团' },
  { name: '吴静', time: '25m', job: '运营总监', company: '美团' },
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

.scroll-content {
  flex: 1;
  height: 100%;
  box-sizing: border-box;
  padding-bottom: calc(#{$nav-height} + env(safe-area-inset-bottom));
}

/* 扫描卡片 */
.scan-card-container {
  padding: 24rpx;
}

.scan-card {
  background: #fff;
  border-radius: 40rpx;
  padding: 60rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 10rpx 30rpx rgba(0,0,0,0.05);
  
  .qr-icon-box {
    width: 240rpx;
    height: 240rpx;
    background: linear-gradient(135deg, #3b82f6, #a855f7);
    border-radius: 32rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 32rpx;
    box-shadow: 0 10rpx 20rpx rgba(59, 130, 246, 0.3);
  }
  
  .scan-title {
    font-size: 32rpx;
    font-weight: bold;
    color: $text-primary;
    margin-bottom: 8rpx;
  }
  
  .scan-subtitle {
    font-size: 24rpx;
    color: $text-secondary;
  }
}

/* 附近的人 */
.section-header {
  padding: 24rpx;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  
  .section-title {
    font-size: 30rpx;
    font-weight: bold;
    color: $text-primary;
  }
  
  .section-info {
    font-size: 24rpx;
    color: $text-secondary;
  }
}

.user-list {
  padding: 0 24rpx;
}

.user-card {
  background: #fff;
  border-radius: 24rpx;
  padding: 24rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  
  .avatar-circle {
    width: 80rpx;
    height: 80rpx;
    background: #10b981; /* Green */
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 24rpx;
  }
  
  .user-info {
    flex: 1;
    
    .info-top {
      display: flex;
      align-items: baseline;
      margin-bottom: 4rpx;
      
      .u-name {
        font-size: 30rpx;
        font-weight: bold;
        color: $text-primary;
        margin-right: 12rpx;
      }
      
      .u-time {
        font-size: 22rpx;
        color: #9CA3AF;
      }
    }
    
    .u-job {
      font-size: 24rpx;
      color: $text-secondary;
      display: block;
      margin-bottom: 2rpx;
    }
    
    .u-company {
      font-size: 24rpx;
      color: $text-secondary;
    }
  }
  
  .add-btn {
    width: 64rpx;
    height: 64rpx;
    background: #2563eb;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

/* 提示 */
.hint-box {
  margin: 24rpx;
  padding: 0 12rpx;
  display: flex;
  align-items: flex-start;
  
  .hint-icon {
    font-size: 28rpx;
    margin-right: 12rpx;
    margin-top: 2rpx;
  }
  
  .hint-text {
    font-size: 24rpx;
    color: #2563eb;
    line-height: 1.5;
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
      
      /* 扫一扫页面激活时的高亮状态 */
      &.active {
        .scan-circle {
            .scan-icon { color: #2563eb; }
            .scan-text { color: #2563eb; }
        }
      }
    }
  }
}
</style>

