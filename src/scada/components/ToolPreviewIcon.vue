<script setup lang="ts">
defineProps<{ tool: string }>()
</script>

<template>
  <svg class="tool-preview-svg" viewBox="0 0 44 30" aria-hidden="true">
    <!-- 矩形 -->
    <rect v-if="tool === 'rect'" x="6" y="5" width="32" height="20" rx="1.5" fill="#dce8ff" stroke="#254465" stroke-width="1.8" />

    <!-- 圆形 -->
    <circle v-else-if="tool === 'circle'" cx="22" cy="15" r="11" fill="#dce8ff" stroke="#254465" stroke-width="1.8" />

    <!-- 椭圆 -->
    <ellipse v-else-if="tool === 'ellipse'" cx="22" cy="15" rx="16" ry="10" fill="#dce8ff" stroke="#254465" stroke-width="1.8" />

    <!-- 直线 -->
    <g v-else-if="tool === 'line'">
      <line x1="8" y1="23" x2="36" y2="7" stroke="#254465" stroke-width="2.2" stroke-linecap="round" />
      <circle cx="8" cy="23" r="2.2" fill="#254465" />
      <circle cx="36" cy="7" r="2.2" fill="#254465" />
    </g>

    <!-- 文本 -->
    <text
      v-else-if="tool === 'text'"
      x="22"
      y="20"
      text-anchor="middle"
      font-size="13"
      font-weight="600"
      fill="#172a46"
      font-family="sans-serif"
    >文本</text>

    <!-- 实时数值 -->
    <g v-else-if="tool === 'value'">
      <rect x="3" y="5" width="38" height="20" rx="3" fill="#f4f7fc" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2.5 2" />
      <text
        x="22"
        y="19"
        text-anchor="middle"
        font-size="11"
        font-weight="600"
        fill="#172a46"
        font-family="monospace, sans-serif"
      >##.#</text>
    </g>

    <!-- 指示灯 -->
    <g v-else-if="tool === 'lamp'">
      <circle cx="22" cy="15" r="11.5" fill="#eef3f8" stroke="#254465" stroke-width="1.6" />
      <circle cx="22" cy="15" r="7.8" fill="#16a37c" />
    </g>

    <!-- 信号灯 -->
    <circle
      v-else-if="tool === 'semaphore'"
      cx="22"
      cy="15"
      r="10.5"
      fill="#16a37c"
      stroke="#254465"
      stroke-width="1.8"
    />

    <!-- 进度条 -->
    <g v-else-if="tool === 'bar'">
      <rect x="4" y="10" width="36" height="10" rx="3" fill="#dde5ee" />
      <rect x="4" y="10" width="22" height="10" rx="3" fill="#2459ca" />
    </g>

    <!-- 进度表 -->
    <g v-else-if="tool === 'progress'">
      <rect x="9" y="3" width="8" height="24" rx="1" fill="#dde5ee" />
      <rect x="9" y="15" width="8" height="12" rx="1" fill="#2459ca" />
      <text x="20" y="18.5" font-size="8.5" font-weight="600" fill="#172a46" font-family="sans-serif">50%</text>
    </g>

    <!-- 按钮 -->
    <g v-else-if="tool === 'button'">
      <rect x="4" y="6" width="36" height="18" rx="4" fill="#2459ca" />
      <text x="22" y="18.5" text-anchor="middle" font-size="8.5" font-weight="500" fill="#ffffff" font-family="sans-serif">按钮</text>
    </g>

    <!-- 水泵 -->
    <g v-else-if="tool === 'pump'" transform="translate(8 2) scale(0.39)">
      <path d="M10 64 L22 44 H42 L54 64 Z" fill="#c7d5e5" stroke="#254465" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M31 5 H70 V19 H56 A27 27 0 1 1 31 5 Z" fill="#16a37c" stroke="#254465" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M22 18 L46 32 L22 46 Z" fill="#ffffff" />
    </g>

    <!-- 阀门 -->
    <g v-else-if="tool === 'valve'" transform="translate(8.5 3) scale(0.42)">
      <path d="M0 14 L64 46 V14 L0 46 Z" fill="#16a37c" stroke="#254465" stroke-width="2.6" stroke-linejoin="round" />
      <path d="M32 30 V2 M17 2 H47" fill="none" stroke="#254465" stroke-width="2.8" stroke-linecap="round" />
      <circle cx="32" cy="30" r="5" fill="#ffffff" stroke="#254465" stroke-width="2.4" />
    </g>

    <!-- 管道 -->
    <g v-else-if="tool === 'pipe'">
      <path d="M4 15 H40" fill="none" stroke="#3f4964" stroke-width="10" stroke-linecap="butt" />
      <path d="M4 15 H40" fill="none" stroke="#e79180" stroke-width="5.6" stroke-linecap="butt" />
      <path d="M4 15 H40" fill="none" stroke="#dadada" stroke-width="4.4" stroke-dasharray="6 6" />
    </g>

    <!-- 折线管道 -->
    <g v-else-if="tool === 'route'">
      <path d="M6 23 H21 V7 H38" fill="none" stroke="#3f4964" stroke-width="8.5" stroke-linejoin="round" stroke-linecap="butt" />
      <path d="M6 23 H21 V7 H38" fill="none" stroke="#e79180" stroke-width="4.8" stroke-linejoin="round" stroke-linecap="butt" />
      <path d="M6 23 H21 V7 H38" fill="none" stroke="#dadada" stroke-width="3.6" stroke-linejoin="round" stroke-dasharray="5 5" />
    </g>
  </svg>
</template>

<style scoped>
.tool-preview-svg {
  width: 38px;
  height: 28px;
  display: block;
  flex-shrink: 0;
}
</style>
