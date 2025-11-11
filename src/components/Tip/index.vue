<!--
 @Description: 提示组件
 @Author: thy
 @Date: 2025-09-30
-->
<script setup lang="ts">
const props = defineProps({
  // 是否为标题展示，标题展示的样式与信息提示的不一样
  isTitle: {
    type: Boolean,
    default: false
  },
  // 组件展示类型，可选值：primary、success、warning、danger、info
  type: {
    type: String,
    default: 'primary'
  },
  // 提示内容
  content: {
    type: String,
    default: ''
  },
  // 提示子内容
  subContent: {
    type: String,
    default: ''
  }
});

const customBlock = computed(() => {
  return props.isTitle ? `title-${props.type}` : props.type;
});
</script>

<template>
  <div :class="[props.isTitle ? 'title-tip' : 'tip', customBlock]">
    <p class="content">
      <span>{{ content }}</span>
      <span v-show="subContent.length > 0" class="sub-content">{{ subContent }}</span>
    </p>
  </div>
</template>

<style scoped lang="scss">
.title-tip {
  width: 100%;
  border-radius: 4px;
  margin: 8px 0;
}

.tip {
  width: 100%;
  padding: 8px 16px;
  border-radius: 4px;
  margin: 20px 0;
}

.primary {
  color: rgb(110, 112, 116);
  background-color: rgba(64, 158, 255, 0.1);
  border-left: 5px solid #409eff;
}

.title-primary {
  color: rgb(110, 112, 116);
  background-color: rgba(239, 239, 239, 1);
  border-left: 5px solid #4781e0;
}

.content {
  padding: 6px 6px 6px 10px;
  font-size: 16px;
  font-weight: 600;
}

.sub-content {
  margin-left: 16px;
  color: #409eff;
}
</style>
