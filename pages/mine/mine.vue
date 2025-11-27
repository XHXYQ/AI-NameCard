<template>
  <view class="page-container">
    <!-- 顶部自定义导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: safeAreaTop + 'px' }">
      <view class="nav-content">
        <!-- 个人中心页通常不需要标题，保持顶部通透 -->
      </view>
    </view>

    <scroll-view scroll-y class="scroll-content" :style="{ paddingTop: (safeAreaTop + 10) + 'px' }">
      
      <!-- 1. 用户头部卡片 (User Header Card) -->
      <view class="user-card">
        <view class="user-info-row">
          <view class="avatar-box">
            <text class="avatar-text">张</text>
          </view>
          <view class="info-col">
            <view class="name-row">
              <text class="user-name">张明</text>
              <uni-icons type="vip-filled" size="20" color="#FCD34D" class="vip-icon"></uni-icons>
            </view>
            <text class="user-role">创始人 & CEO</text>
            <text class="user-company">智能科技有限公司</text>
          </view>
        </view>
        
        <view class="divider"></view>
        
        <view class="stats-row">
          <view class="stat-item">
            <text class="s-num">156</text>
            <text class="s-label">名片收藏</text>
          </view>
          <view class="stat-item">
            <text class="s-num">89</text>
            <text class="s-label">社区动态</text>
          </view>
          <view class="stat-item">
            <text class="s-num">23</text>
            <text class="s-label">活动参与</text>
          </view>
        </view>
      </view>

      <!-- 2. 会员卡片 (Membership Card) -->
      <view class="membership-card">
        <view class="mem-left">
          <view class="icon-box">
            <uni-icons type="star-filled" size="24" color="#fff"></uni-icons>
          </view>
          <view class="mem-info">
            <text class="mem-title">高级会员</text>
            <text class="mem-date">有效期至 2026-11-25</text>
          </view>
        </view>
        <button class="renew-btn">续费</button>
      </view>

      <!-- 3. 菜单列表 (Menu List) -->
      <view class="menu-group">
        <view class="menu-item" @click="onTap('settings')">
          <view class="left-side">
            <uni-icons type="gear" size="22" color="#4B5563"></uni-icons>
            <text class="m-label">账号设置</text>
          </view>
          <uni-icons type="right" size="16" color="#9CA3AF"></uni-icons>
        </view>
        
        <view class="menu-item" @click="onTap('notifications')">
          <view class="left-side">
            <uni-icons type="notification" size="22" color="#4B5563"></uni-icons>
            <text class="m-label">消息通知</text>
          </view>
          <view class="right-side">
            <view class="badge-dot">3</view>
            <uni-icons type="right" size="16" color="#9CA3AF"></uni-icons>
          </view>
        </view>
        
        <view class="menu-item" @click="onTap('privacy')">
          <view class="left-side">
            <uni-icons type="locked" size="22" color="#4B5563"></uni-icons>
            <text class="m-label">隐私安全</text>
          </view>
          <uni-icons type="right" size="16" color="#9CA3AF"></uni-icons>
        </view>
        
        <view class="menu-item" @click="onTap('badges')">
          <view class="left-side">
            <uni-icons type="medal" size="22" color="#4B5563"></uni-icons>
            <text class="m-label">我的勋章</text>
          </view>
          <uni-icons type="right" size="16" color="#9CA3AF"></uni-icons>
        </view>
        
        <view class="menu-item no-border" @click="onTap('help')">
          <view class="left-side">
            <uni-icons type="help" size="22" color="#4B5563"></uni-icons>
            <text class="m-label">帮助中心</text>
          </view>
          <uni-icons type="right" size="16" color="#9CA3AF"></uni-icons>
        </view>
      </view>

      <!-- 4. 版本信息 (Version) -->
      <view class="version-card">
        <text class="v-label">当前版本</text>
        <text class="v-val">v1.0.0</text>
      </view>

      <!-- 5. 退出登录 (Logout) -->
      <view class="logout-btn" @click="onTap('logout')">
        <uni-icons type="staff-filled" size="20" color="#EF4444" style="transform: rotate(180deg); margin-right: 10rpx;"></uni-icons>
        <text class="l-text">退出登录</text>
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
      <view class="tab-item" @click="switchTab('/pages/community/community')">
        <uni-icons type="home" size="28" color="#9CA3AF" class="tab-icon"></uni-icons>
        <text class="tab-text">社区</text>
      </view>
      <view class="tab-item active">
        <uni-icons type="person-filled" size="28" color="#2563eb" class="tab-icon"></uni-icons>
        <text class="tab-text">我的</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const safeAreaTop = ref(0);

onMounted(() => {
  const sys = uni.getSystemInfoSync();
  safeAreaTop.value = sys.safeAreaInsets?.top || 20;
});

const onTap = (key) => {
  uni.showToast({ title: '点击: ' + key, icon: 'none' });
};

const switchTab = (url) => {
  uni.reLaunch({ url });
};
</script>

<style lang="scss" scoped>
$bg-main: #F4F6F9;
$text-primary: #1F2937;
$text-secondary: #6B7280;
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
  width: 100%;
  z-index: 100;
}

.scroll-content {
  flex: 1;
  height: 100%;
  box-sizing: border-box;
  padding-bottom: calc(#{$nav-height} + env(safe-area-inset-bottom));
}

/* 1. 用户卡片 */
.user-card {
  margin: 0 24rpx 24rpx;
  background: linear-gradient(135deg, #3b82f6 0%, #a855f7 100%);
  border-radius: 32rpx;
  padding: 40rpx;
  color: #fff;
  box-shadow: 0 10rpx 30rpx rgba(59, 130, 246, 0.3);

  .user-info-row {
    display: flex;
    align-items: center;
    margin-bottom: 32rpx;

    .avatar-box {
      width: 120rpx;
      height: 120rpx;
      background: rgba(255,255,255,0.2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-right: 32rpx;
      border: 2rpx solid rgba(255,255,255,0.3);
      backdrop-filter: blur(4px);
      
      .avatar-text {
        font-size: 56rpx;
        font-weight: bold;
      }
    }

    .info-col {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .name-row {
        display: flex;
        align-items: center;
        margin-bottom: 8rpx;
        
        .user-name { font-size: 40rpx; font-weight: bold; margin-right: 12rpx; }
        .vip-icon { margin-top: 4rpx; }
      }
      
      .user-role { font-size: 26rpx; opacity: 0.9; margin-bottom: 4rpx; }
      .user-company { font-size: 26rpx; opacity: 0.9; }
    }
  }

  .divider {
    height: 1rpx;
    background: rgba(255,255,255,0.2);
    margin-bottom: 32rpx;
  }

  .stats-row {
    display: flex;
    justify-content: space-around;
    
    .stat-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      
      .s-num { font-size: 40rpx; font-weight: bold; margin-bottom: 8rpx; }
      .s-label { font-size: 24rpx; opacity: 0.8; }
    }
  }
}

/* 2. 会员卡片 */
.membership-card {
  margin: 0 24rpx 24rpx;
  background: linear-gradient(90deg, #f59e0b, #f97316);
  border-radius: 24rpx;
  padding: 24rpx 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #fff;
  box-shadow: 0 8rpx 20rpx rgba(249, 115, 22, 0.2);

  .mem-left {
    display: flex;
    align-items: center;
    
    .icon-box {
      margin-right: 20rpx;
    }
    
    .mem-info {
      display: flex;
      flex-direction: column;
      .mem-title { font-size: 30rpx; font-weight: bold; margin-bottom: 4rpx; }
      .mem-date { font-size: 22rpx; opacity: 0.9; }
    }
  }

  .renew-btn {
    background: rgba(255,255,255,0.2);
    color: #fff;
    font-size: 24rpx;
    border-radius: 100rpx;
    padding: 8rpx 24rpx;
    border: 1rpx solid rgba(255,255,255,0.4);
    line-height: 1.5;
    margin: 0;
    &::after { border: none; }
  }
}

/* 3. 菜单列表 */
.menu-group {
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 0 32rpx;
  
  .menu-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 32rpx 0;
    border-bottom: 1rpx solid #f3f4f6;
    
    &.no-border { border-bottom: none; }
    
    .left-side {
      display: flex;
      align-items: center;
      gap: 20rpx;
      
      .m-label { font-size: 30rpx; color: $text-primary; }
    }
    
    .right-side {
      display: flex;
      align-items: center;
      gap: 12rpx;
      
      .badge-dot {
        background: #ef4444;
        color: #fff;
        font-size: 20rpx;
        min-width: 32rpx;
        height: 32rpx;
        border-radius: 32rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 8rpx;
      }
    }
  }
}

/* 4. 版本信息 */
.version-card {
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .v-label { font-size: 30rpx; color: $text-primary; }
  .v-val { font-size: 28rpx; color: $text-secondary; }
}

/* 5. 退出登录 */
.logout-btn {
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: 24rpx;
  padding: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .l-text { font-size: 30rpx; color: #EF4444; font-weight: 500; }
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
