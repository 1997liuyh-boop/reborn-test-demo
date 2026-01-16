<template>
  <view class="content">
    <image class="logo" src="/static/logo.png" />
    <view class="text-area">
      <text class="title">{{ title }}</text>
    </view>
    <view class="bg-red-500">
      <text class="text-white text-[40px]">{{ title }}</text>
      <view class="text-white title w-[20px]">123</view>
    </view>
    <RebornButton>
      <text>123</text>
    </RebornButton>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import RebornButton from '@/components/reborn-button/RebornButton.vue'
const title = ref('Hello')
</script>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36px;
  color: #8f8f94;
}
</style>
