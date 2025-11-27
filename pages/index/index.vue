<template>
  <view class="page-container">
    <!-- 顶部自定义导航栏 (占位，适配刘海屏) -->
    <view class="nav-bar" :style="{ paddingTop: safeAreaTop + 'px' }">
      <!-- 只有在滚动时才显示标题，保持首页设计图的洁净感 -->
      <view class="nav-content">
        <!-- <text class="title">AI名片</text> -->
      </view>
    </view>

    <scroll-view scroll-y class="scroll-content" :style="{ paddingTop: (safeAreaTop + 10) + 'px' }">
      
      <!-- 1. 顶部功能区 (Action Header) -->
      <view class="header-section">
        <view class="action-grid">
          <view class="action-item gradient-purple" @click="onTap('design')">
            <view class="icon-circle">
                <uni-icons type="color-filled" size="28" color="#fff"></uni-icons>
            </view>
            <text class="label">设计名片</text>
          </view>
          <view class="action-item gradient-green" @click="onTap('upload')">
            <view class="icon-circle">
                <uni-icons type="upload-filled" size="28" color="#fff"></uni-icons>
            </view>
            <text class="label">上传名片</text>
          </view>
          <view class="action-item gradient-orange" @click="onTap('album')">
            <view class="icon-circle">
                <uni-icons type="images-filled" size="28" color="#fff"></uni-icons>
            </view>
            <text class="label">名片相册</text>
          </view>
          <!-- 悬浮的 AI 助手按钮 (Floating Button) - 移入 grid 作为第四个 -->
          <view class="action-item gradient-blue" @click="onTap('ai')">
            <view class="icon-circle">
                <uni-icons type="star-filled" size="28" color="#fff"></uni-icons>
            </view>
            <text class="label">AI助手</text>
          </view>
        </view>
      </view>

      <!-- 2. AI名片卡片 (Business Card) -->
      <view class="card-container">
        <view class="business-card">
          <!-- 卡片右上角操作栏 -->
          <view class="card-actions">
            <view class="action-icon-btn">
                <uni-icons type="compose" size="20" color="#fff"></uni-icons>
            </view>
            <view class="action-icon-btn">
                <uni-icons type="scan" size="20" color="#fff"></uni-icons>
            </view>
            <view class="action-icon-btn">
                <uni-icons type="paperclip" size="20" color="#fff"></uni-icons>
            </view>
          </view>

          <!-- 个人信息 -->
          <view class="profile-info">
            <text class="user-name">张明</text>
            <text class="user-title">创始人 & CEO</text>
            <text class="user-company">智能科技有限公司</text>
          </view>

          <!-- 分割线 -->
          <view class="card-divider"></view>

          <!-- 联系方式 -->
          <view class="contact-list">
            <view class="contact-item">
              <uni-icons type="email" size="18" color="rgba(255,255,255,0.9)" class="c-icon"></uni-icons>
              <text class="c-text">zhangming@example.com</text>
            </view>
            <!-- 电话号码带高亮边框 -->
            <view class="contact-item">
              <uni-icons type="phone" size="18" color="rgba(255,255,255,0.9)" class="c-icon"></uni-icons>
              <text class="c-text">+86 138 0000 0000</text>
            </view>
            <view class="contact-item">
              <uni-icons type="location" size="18" color="rgba(255,255,255,0.9)" class="c-icon"></uni-icons>
              <text class="c-text">北京市朝阳区</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 3. 个人简介 (Bio) -->
      <view class="panel-box">
        <view class="panel-header">
          <text class="p-icon">💼</text>
          <text class="p-title">个人简介</text>
        </view>
        <view class="panel-body">
          <text class="bio-text">专注于AI技术应用与创新，致力于推动企业数字化转型。</text>
        </view>
      </view>

      <!-- 4. 多媒体展示 (Multimedia) -->
      <view class="panel-box">
        <view class="panel-header flex-between">
          <view class="flex-start">
            <uni-icons type="videocam-filled" size="24" color="#3b82f6" class="p-icon-uni"></uni-icons>
            <text class="p-title">多媒体展示</text>
          </view>
          <text class="link-btn">
            <uni-icons type="gear" size="14" color="#4f46e5"></uni-icons> 管理
          </text>
        </view>
        <view class="panel-body">
          <text class="sub-header">
            <uni-icons type="videocam" size="16" color="#374151" style="margin-right: 8rpx;"></uni-icons>视频内容
          </text>
          <!-- 视频占位 -->
          <view class="video-cover">
            <view class="play-btn">
                <uni-icons type="paperplane-filled" size="32" color="#fff" style="margin-left: 6rpx;"></uni-icons>
            </view>
          </view>
          <view class="media-info">
            <text class="media-title">公司宣传片</text>
            <text class="media-desc">智能科技有限公司2024年度品牌宣传片</text>
          </view>

          <text class="sub-header mt-30">
            <uni-icons type="link" size="16" color="#374151" style="margin-right: 8rpx;"></uni-icons>快捷链接
          </text>
          <view class="link-grid">
            <view class="link-card">
              <view class="l-icon-box blue">
                <uni-icons type="globe" size="24" color="#2563eb"></uni-icons>
              </view>
              <view class="l-content">
                <text class="l-name">公司官网</text>
                <text class="l-sub">了解更多公司信息</text>
              </view>
              <uni-icons type="forward" size="16" color="#9CA3AF" style="margin-left: auto;"></uni-icons>
            </view>
            <view class="link-card">
              <view class="l-icon-box orange">
                <uni-icons type="cloud-download" size="24" color="#ea580c"></uni-icons>
              </view>
              <view class="l-content">
                <text class="l-name">产品手册</text>
                <text class="l-sub">AI解决方案产品介绍</text>
              </view>
              <uni-icons type="forward" size="16" color="#9CA3AF" style="margin-left: auto;"></uni-icons>
            </view>
          </view>
        </view>
      </view>

      <!-- 5. 荣誉资质 (Honors) -->
      <view class="panel-box">
        <view class="panel-header">
          <uni-icons type="medal-filled" size="24" color="#ea580c" class="p-icon-uni"></uni-icons>
          <text class="p-title">荣誉资质</text>
        </view>
        <view class="honor-card">
          <view class="h-icon-box">
            <uni-icons type="vip-filled" size="40" color="#b45309"></uni-icons>
          </view>
          <view class="h-content">
            <text class="h-title">2023年度最佳创新企业</text>
            <text class="h-date">📅 2023年12月</text>
            <text class="h-org">🏛️ 中国科技协会</text>
          </view>
        </view>
      </view>

      <!-- 6. 数据统计 (Stats) -->
      <view class="stats-grid">
        <view class="stat-item">
          <text class="s-num">156</text>
          <text class="s-label">名片收藏</text>
        </view>
        <view class="stat-item">
          <text class="s-num">89</text>
          <text class="s-label">社区动态</text>
        </view>
        <view class="stat-item">
          <text class="s-num blue">23</text>
          <view class="s-tag">活动参与</view>
        </view>
      </view>

      <!-- 7. 商业功能 (Business Features) -->
      <view class="panel-transparent">
        <view class="panel-header">
          <uni-icons type="shop-filled" size="24" color="#9333ea" class="p-icon-uni"></uni-icons>
          <text class="p-title">商业功能</text>
        </view>
        <view class="feature-row">
          <view class="f-card bg-blue-light">
            <view class="f-icon-circle blue">
                <uni-icons type="bars" size="28" color="#2563eb"></uni-icons>
            </view>
            <text class="f-text">数据分析</text>
          </view>
          <view class="f-card bg-pink-light">
            <view class="f-icon-circle pink">
                <uni-icons type="staff-filled" size="28" color="#db2777"></uni-icons>
            </view>
            <text class="f-text">人脉推荐</text>
          </view>
          <view class="f-card bg-yellow-light">
            <view class="badge-pro">PRO</view>
            <view class="f-icon-circle yellow">
                <uni-icons type="vip-filled" size="28" color="#d97706"></uni-icons>
            </view>
            <text class="f-text">会员中心</text>
          </view>
        </view>
      </view>

      <!-- 8. AI智能工具 (AI Tools) -->
      <view class="panel-transparent">
        <view class="panel-header">
          <uni-icons type="smallcircle-filled" size="24" color="#2563eb" class="p-icon-uni"></uni-icons>
          <text class="p-title">AI智能工具</text>
        </view>
        <view class="feature-row">
          <view class="tool-card bg-cyan-light">
            <view class="t-icon-circle cyan">
                <uni-icons type="chatbubble-filled" size="32" color="#0891b2"></uni-icons>
            </view>
            <text class="t-name">AI智能助理</text>
            <text class="t-desc">优化·文案·建议</text>
          </view>
          <view class="tool-card bg-rose-light">
            <view class="t-icon-circle rose">
                <uni-icons type="person-filled" size="32" color="#be123c"></uni-icons>
            </view>
            <text class="t-name">虚拟形象</text>
            <text class="t-desc">AI生成头像</text>
          </view>
        </view>
      </view>

      <!-- 9. 公益普惠 (Public Welfare) -->
      <view class="panel-box green-theme">
          <view class="panel-header flex-between">
            <view class="flex-start">
              <uni-icons type="heart-filled" size="24" color="#16a34a" class="p-icon-uni"></uni-icons>
              <text class="p-title green">公益普惠</text>
            </view>
            <text class="link-btn green">查看更多 →</text>
          </view>
        <text class="welfare-desc">参与公益活动，用专业技能回馈社会 💚</text>
        <button class="welfare-btn">进入公益中心</button>
      </view>

      <!-- 10. 创新功能 (Innovation) -->
      <view class="panel-transparent">
        <view class="panel-header">
          <uni-icons type="fire-filled" size="24" color="#ea580c" class="p-icon-uni"></uni-icons>
          <text class="p-title">创新功能</text>
        </view>
        <view class="grid-layout">
          <view class="grid-item bg-orange-pale">
            <uni-icons type="mic-filled" size="32" color="#f97316" class="g-icon-uni"></uni-icons>
            <text class="g-tit">语音名片</text>
            <text class="g-sub">声音更有温度</text>
          </view>
          <view class="grid-item bg-purple-pale">
            <uni-icons type="images-filled" size="32" color="#8b5cf6" class="g-icon-uni"></uni-icons>
            <text class="g-tit">场景版本</text>
            <text class="g-sub">多场景切换</text>
          </view>
          <view class="grid-item bg-blue-pale relative">
            <view class="badge-count">2</view>
            <uni-icons type="notification-filled" size="32" color="#3b82f6" class="g-icon-uni"></uni-icons>
            <text class="g-tit">智能跟进</text>
            <text class="g-sub">AI提醒助手</text>
          </view>
          <view class="grid-item bg-cyan-pale">
            <uni-icons type="calendar-filled" size="32" color="#06b6d4" class="g-icon-uni"></uni-icons>
            <text class="g-tit">在线预约</text>
            <text class="g-sub">日程同步</text>
          </view>
          <view class="grid-item bg-pink-pale">
            <uni-icons type="location-filled" size="32" color="#ec4899" class="g-icon-uni"></uni-icons>
            <text class="g-tit">名片雷达</text>
            <text class="g-sub">发现潜在客户</text>
          </view>
          <view class="grid-item bg-yellow-pale">
            <uni-icons type="hand-up-filled" size="32" color="#d97706" class="g-icon-uni"></uni-icons>
            <text class="g-tit">推荐系统</text>
            <text class="g-sub">获得推荐</text>
          </view>
          <view class="grid-item bg-blue-pale-2">
            <uni-icons type="flag-filled" size="32" color="#0ea5e9" class="g-icon-uni"></uni-icons>
            <text class="g-tit">重要时刻</text>
            <text class="g-sub">记录重要事件</text>
          </view>
          <view class="grid-item bg-purple-pale-2">
            <uni-icons type="folder-add-filled" size="32" color="#a855f7" class="g-icon-uni"></uni-icons>
            <text class="g-tit">智能文件夹</text>
            <text class="g-sub">管理文件</text>
          </view>
        </view>
      </view>

      <!-- 底部留白 -->
      <view style="height: 180rpx;"></view>
    </scroll-view>

    <!-- 底部 TabBar -->
    <view class="tab-bar">
      <view class="tab-item active">
        <uni-icons type="vip-filled" size="28" color="#2563eb" class="tab-icon"></uni-icons>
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
/* ================= 核心变量 ================= */
$bg-main: #F4F6F9;
$text-primary: #1F2937;
$text-secondary: #6B7280;
$text-light: #9CA3AF;
$radius-base: 24rpx;
$radius-lg: 32rpx;
$nav-height: 110rpx;

/* ================= 通用样式 ================= */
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
  /* 确保内容不被底部导航遮挡 */
  padding-bottom: calc(#{$nav-height} + env(safe-area-inset-bottom));
}

.flex-between {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.flex-start {
  display: flex;
  align-items: center;
}
.mt-30 { margin-top: 30rpx; }

/* ================= 1. 顶部 Header ================= */
.header-section {
  padding: 0 24rpx 24rpx;
  position: relative;
}

.action-grid {
  display: flex;
  flex-wrap: wrap; /* 允许换行 */
  gap: 20rpx;
  justify-content: space-between;
}

.action-item {
  width: calc(50% - 10rpx); /* 两列布局 */
  height: 180rpx; /* 加高 */
  border-radius: 32rpx; /* 更圆润 */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  position: relative;
  box-shadow: 0 8rpx 20rpx rgba(0,0,0,0.1);
  transition: transform 0.1s;

  &:active {
      transform: scale(0.98);
  }

  .icon-circle {
    width: 80rpx;
    height: 80rpx;
    background: rgba(255,255,255,0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16rpx;
    backdrop-filter: blur(4px);
    border: 1rpx solid rgba(255,255,255,0.3);
  }

  .label {
    font-size: 28rpx;
    font-weight: 600;
    letter-spacing: 1rpx;
  }

  &.gradient-purple { background: linear-gradient(135deg, #c084fc, #a855f7); }
  &.gradient-green { background: linear-gradient(135deg, #2dd4bf, #0f766e); }
  &.gradient-orange { background: linear-gradient(135deg, #fb923c, #ea580c); }
  &.gradient-blue { background: linear-gradient(135deg, #60a5fa, #3b82f6); }
}

/* 移除旧的 ai-float-btn 样式，因为已经集成到 action-item */


/* ================= 2. 名片 Business Card ================= */
.card-container {
  padding: 24rpx;
}

.business-card {
  width: 100%;
  height: 480rpx;
  background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%); /* 更有质感的渐变 */
  border-radius: 40rpx;
  padding: 48rpx;
  box-sizing: border-box;
  color: #fff;
  position: relative;
  box-shadow: 0 24rpx 48rpx rgba(37, 99, 235, 0.3), inset 0 0 0 1px rgba(255,255,255,0.1);
  overflow: hidden;
  
  /* 增加玻璃质感光泽 */
  &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 50%;
      background: linear-gradient(180deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 100%);
      pointer-events: none;
  }

  .card-actions {
    position: absolute;
    top: 32rpx;
    right: 32rpx;
    display: flex;
    gap: 20rpx;
    z-index: 10;

    .action-icon-btn {
      width: 72rpx;
      height: 72rpx;
      background: rgba(255,255,255,0.15);
      border-radius: 20rpx; /* 方圆形 */
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(8px);
      border: 1rpx solid rgba(255,255,255,0.2);
      transition: background 0.2s;
      
      &:active {
          background: rgba(255,255,255,0.25);
      }
    }
  }

  .profile-info {
    margin-top: 20rpx;
    position: relative;
    z-index: 1;
    .user-name { font-size: 64rpx; font-weight: 700; display: block; margin-bottom: 12rpx; letter-spacing: 2rpx; }
    .user-title { font-size: 30rpx; opacity: 0.95; display: block; margin-bottom: 6rpx; font-weight: 500; }
    .user-company { font-size: 30rpx; opacity: 0.95; display: block; font-weight: 500; }
  }

  .card-divider {
    height: 1rpx;
    background: linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.5), rgba(255,255,255,0.1));
    margin: 40rpx 0;
    position: relative;
    z-index: 1;
  }

  .contact-list {
    position: relative;
    z-index: 1;
    .contact-item {
      display: flex;
      align-items: center;
      margin-bottom: 20rpx;
      
      .c-icon { margin-right: 20rpx; opacity: 0.9; }
      .c-text { font-size: 28rpx; opacity: 0.95; letter-spacing: 1rpx; }
    }
  }
}

/* ================= 通用面板 Panel ================= */
.panel-box {
  background: #fff;
  margin: 0 24rpx 24rpx;
  border-radius: $radius-base;
  padding: 32rpx;
  box-shadow: 0 4rpx 6rpx rgba(0,0,0,0.02);

  &.green-theme {
    background: #f0fdf4;
    border: 2rpx solid #bbf7d0;
  }
}

.panel-transparent {
  margin: 0 24rpx 24rpx;
  padding: 10rpx 0;
}

.panel-header {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;

  .p-icon { font-size: 38rpx; margin-right: 12rpx; }
  .p-icon-uni { margin-right: 16rpx; }
  .p-title { font-size: 32rpx; font-weight: 700; color: $text-primary; }
  
  .link-btn { 
    font-size: 26rpx; 
    color: #4f46e5; 
    display: flex; 
    align-items: center; 
    gap: 4rpx; 
  }
  
  /* 颜色变体 */
  .p-icon.purple { color: #9333ea; }
  .p-icon.blue { color: #2563eb; }
  .p-icon.orange { color: #ea580c; }
  .p-icon.green { color: #16a34a; }
  .p-title.green { color: #166534; }
  .link-btn.green { color: #15803d; }
}

.panel-body {
  .bio-text { font-size: 28rpx; color: #4B5563; line-height: 1.6; }
  
  .sub-header {
    font-size: 28rpx;
    font-weight: 600;
    color: #374151;
    display: block;
    margin-bottom: 16rpx;
  }
}

/* 多媒体 Multimedia */
.video-cover {
  width: 100%;
  height: 340rpx;
  background-color: #111827;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16rpx;

  .play-btn {
    width: 100rpx;
    height: 100rpx;
    border: 4rpx solid #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: 40rpx;
    padding-left: 8rpx;
  }
}
.media-info {
  .media-title { font-size: 30rpx; font-weight: 600; color: #111827; display: block; }
  .media-desc { font-size: 24rpx; color: #9CA3AF; display: block; margin-top: 4rpx; }
}

.link-grid {
  display: flex;
  flex-direction: column; /* 改为垂直排列，更像列表 */
  gap: 20rpx;
  
  .link-card {
    width: 100%;
    background: #F9FAFB;
    padding: 24rpx;
    border-radius: 20rpx;
    display: flex;
    align-items: center;
    border: 1rpx solid #f3f4f6;
    transition: background 0.2s;
    
    &:active { background: #f3f4f6; }
    
    .l-icon-box {
        width: 80rpx;
        height: 80rpx;
        border-radius: 16rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 24rpx;
        
        &.blue { background: #eff6ff; }
        &.orange { background: #fff7ed; }
    }

    .l-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      .l-name { font-size: 28rpx; font-weight: 600; color: #374151; margin-bottom: 4rpx; }
      .l-sub { font-size: 24rpx; color: #9CA3AF; }
    }
  }
}

  /* 荣誉 Honor */
  .honor-card {
    background: #FFFBEB;
    border-radius: 16rpx;
    padding: 24rpx;
    display: flex;
    align-items: center;
    
    .h-icon-box {
        width: 88rpx;
        height: 88rpx;
        background: rgba(251, 191, 36, 0.2);
        border-radius: 16rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 24rpx;
    }
    
    .h-content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      .h-title { font-size: 30rpx; font-weight: 700; color: #92400e; margin-bottom: 6rpx; }
      .h-date, .h-org { font-size: 24rpx; color: #b45309; margin-bottom: 2rpx; }
    }
  }

/* ================= 3. 数据与功能区 ================= */
.stats-grid {
  display: flex;
  margin: 0 24rpx 24rpx;
  background: #fff;
  border-radius: $radius-base;
  padding: 32rpx 0;
  
  .stat-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    border-right: 1rpx solid #f3f4f6;
    
    &:last-child { border-right: none; }

    .s-num { font-size: 40rpx; font-weight: 700; color: #111827; margin-bottom: 8rpx; }
    .s-num.blue { color: #2563eb; }
    .s-label { font-size: 24rpx; color: #6B7280; }
    
    .s-tag {
      font-size: 22rpx;
      color: #2563eb;
      border: 2rpx solid #2563eb;
      padding: 2rpx 12rpx;
      border-radius: 100rpx;
    }
  }
}

/* 功能 Row */
.feature-row {
  display: flex;
  gap: 20rpx;

  /* 商业功能卡片 */
  .f-card {
    flex: 1;
    height: 180rpx; /* 稍微加高 */
    border-radius: 20rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
    
    .f-icon-circle {
        width: 64rpx;
        height: 64rpx;
        border-radius: 16rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 16rpx;
        
        &.blue { background: #dbeafe; }
        &.pink { background: #fce7f3; }
        &.yellow { background: #fef3c7; }
    }
    
    .f-text { font-size: 26rpx; color: #374151; font-weight: 600; }
    
    .badge-pro {
      position: absolute;
      top: 0;
      right: 0;
      background: #f59e0b;
      color: #fff;
      font-size: 18rpx;
      padding: 4rpx 12rpx;
      border-radius: 0 20rpx 0 20rpx;
    }
  }

  /* AI 工具卡片 */
  .tool-card {
    flex: 1;
    height: 200rpx; /* 加高 */
    border-radius: 24rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    
    .t-icon-circle {
        width: 80rpx;
        height: 80rpx;
        border-radius: 20rpx;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 16rpx;
        
        &.cyan { background: #cffafe; }
        &.rose { background: #ffe4e6; }
    }
    
    .t-name { font-size: 28rpx; font-weight: 700; color: #1f2937; }
    .t-desc { font-size: 22rpx; color: #6b7280; margin-top: 4rpx; }
  }
}

/* 背景色 Utility Classes (仿 UnoCSS 风格命名) */
.bg-blue-light { background: #eff6ff; color: #2563eb; }
.bg-pink-light { background: #fdf2f8; color: #db2777; }
.bg-yellow-light { background: #fffbeb; color: #d97706; }
.bg-cyan-light { background: #ecfeff; }
.bg-rose-light { background: #fff1f2; }

/* ================= 4. 公益与创新 ================= */
.welfare-desc {
  font-size: 26rpx;
  color: #15803d;
  display: block;
  margin: 16rpx 0 24rpx;
  line-height: 1.5;
}
.welfare-btn {
  background: #10b981;
  color: #fff;
  font-size: 30rpx;
  border-radius: 100rpx;
  border: none;
  line-height: 88rpx;
  &::after { border: none; }
}

/* 创新 Grid */
.grid-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20rpx;

  .grid-item {
    border-radius: 24rpx;
    padding: 32rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    position: relative;
    
    .g-icon-uni { margin-bottom: 16rpx; }
    .g-tit { font-size: 28rpx; font-weight: 700; color: #374151; margin-bottom: 6rpx; }
    .g-sub { font-size: 22rpx; color: #6b7280; }
    
    &.relative { position: relative; }
    .badge-count {
      position: absolute;
      top: 20rpx;
      right: 20rpx;
      background: #ef4444;
      color: #fff;
      font-size: 20rpx;
      width: 32rpx;
      height: 32rpx;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* 颜色适配 */
    /* .g-icon.orange { color: #f97316; } 之前是文本颜色，现在是图标颜色，uni-icons 已内置颜色处理 */
  }
}

/* 浅色背景组 */
.bg-orange-pale { background: #fff7ed; }
.bg-purple-pale { background: #f5f3ff; }
.bg-blue-pale { background: #eff6ff; }
.bg-cyan-pale { background: #ecfeff; }
.bg-pink-pale { background: #fdf2f8; }
.bg-yellow-pale { background: #fffbeb; }
.bg-blue-pale-2 { background: #f0f9ff; }
.bg-purple-pale-2 { background: #faf5ff; }


/* ================= 5. 底部 TabBar ================= */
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
    
    .tab-icon { 
        margin-bottom: 6rpx; 
    }
    .tab-text { font-size: 20rpx; color: #9CA3AF; font-weight: 500; }
    
    &.active {
      .tab-text { color: #2563eb; }
    }

    /* 中间扫一扫凸起 */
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
        
        .scan-icon { 
            font-size: 56rpx; 
            color: #374151; 
            margin-bottom: 4rpx;
        }
        .scan-text { font-size: 22rpx; color: #374151; font-weight: bold; }
      }
    }
  }
}
</style>