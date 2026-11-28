<template>
  <button
    v-if="!isInstalled"
    type="button"
    @click="handleClick"
    class="h-9 sm:h-9.5 px-3 sm:px-3.5 rounded-xl bg-gradient-to-r from-emerald-800 to-emerald-700 hover:from-emerald-700 hover:to-emerald-600 text-white font-serif font-bold text-xs flex items-center gap-1 shadow-sm transition-all active:scale-95 border border-emerald-500/50 cursor-pointer select-none whitespace-nowrap"
    :title="isInstallable ? '点击一键安装为桌面应用 (PWA)' : '点击查看添加到主屏幕指引 (PWA)'"
  >
    <span class="text-xs">📲</span>
    <span>{{ isInstallable ? '安装应用' : '桌面图标' }}</span>
  </button>

  <Teleport to="body">
    <div
      v-if="showGuideModal"
      class="fixed inset-0 z-[120] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 select-none"
      @click.self="showGuideModal = false"
    >
      <div class="w-full max-w-sm rounded-3xl bg-[#FAF4E8] border border-[#D8C7B0] p-5 shadow-2xl text-[#3C2C1E]">
        <div class="flex items-center justify-between pb-3 border-b border-[#D8C7B0] mb-3">
          <div class="flex items-center gap-2">
            <img src="/pwa-192x192.png" alt="国粹棋牌" class="w-9 h-9 rounded-xl border border-[#D8C7B0]" />
            <div>
              <h3 class="text-sm font-bold text-[#3C2C1E] font-serif-title">添加到手机/电脑桌面 (PWA)</h3>
              <p class="text-[11px] text-[#6B5744]">免下载安装包 · 自动同步当前服务器</p>
            </div>
          </div>
          <button
            type="button"
            @click="showGuideModal = false"
            class="w-7 h-7 rounded-full bg-[#EFE5D3] hover:bg-[#E5D7C2] border border-[#D8C7B0] flex items-center justify-center text-xs text-[#3C2C1E] cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div v-if="isWeChat" class="space-y-2.5 text-xs text-[#5C4533] leading-relaxed">
          <p class="font-bold text-amber-900">检测到正在微信/QQ 内置浏览器中打开：</p>
          <p>1. 点击右上角 <strong>「···」</strong> 菜单图标。</p>
          <p>2. 选择 <strong>「在默认浏览器中打开」</strong>（推荐 Chrome、Edge 或系统自带浏览器）。</p>
          <p>3. 打开后点击顶部 <strong>「📲 安装应用」</strong> 即可一键添加桌面图标并全屏畅玩。</p>
        </div>

        <div v-else-if="isIOS" class="space-y-2.5 text-xs text-[#5C4533] leading-relaxed">
          <p class="font-bold text-amber-900">iPhone / iPad Safari 安装步骤：</p>
          <p>1. 点击 Safari 底部（或顶部）工具栏的 <strong>「分享 ⬆️」</strong> 按钮。</p>
          <p>2. 向下滑动菜单，点击 <strong>「添加到主屏幕」</strong>。</p>
          <p>3. 点击右上角 <strong>「添加」</strong>，即可在桌面像原生 App 一样全屏启动。</p>
        </div>

        <div v-else class="space-y-2.5 text-xs text-[#5C4533] leading-relaxed">
          <p class="font-bold text-amber-900">Android / 电脑浏览器安装步骤：</p>
          <p>1. 点击浏览器右上角 <strong>「⋮」</strong> 或地址栏右侧安装图标。</p>
          <p>2. 选择 <strong>「安装应用」</strong> 或 <strong>「添加到主屏幕」</strong>。</p>
          <p>3. 安装后支持全屏无地址栏启动，且与当前服务端域名实时保持一致。</p>
        </div>

        <button
          type="button"
          @click="showGuideModal = false"
          class="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#5C4533] to-[#433022] hover:from-[#4E3929] hover:to-[#38271A] text-[#FAF4E8] text-xs font-bold shadow-sm border border-[#7D6049] cursor-pointer"
        >
          我知道了
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { usePWAInstall } from '../composables/usePWAInstall';
import { soundFX } from '../utils/sound';

const { isInstallable, isInstalled, isIOS, isWeChat, install } = usePWAInstall();
const showGuideModal = ref(false);

async function handleClick() {
  soundFX.playTap();
  if (isInstallable.value) {
    const accepted = await install();
    if (!accepted) {
      return;
    }
    return;
  }
  showGuideModal.value = true;
}
</script>
