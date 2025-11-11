<!--
  @Description: 封装了操作栏和流程意见的weaver组件
  @Author: thy
  @Date: 2025-08-28
-->
<script setup lang="ts">
import WeaverProcess from '@/components/Weaver/index.vue';
import { Props } from '@/components/Weaver/types';

const props = withDefaults(defineProps<Props>(), {
  requestId: '',
  dataId: '',
  workflowId: '',
  isCreate: '0',
  containerId: 'demo-weaver-container',
  bizData: null // 业务系统表单数据
});
// 给容器ID添加后缀，避免和普通容器ID冲突
const combineContainerId = props.containerId + '-weaver-container';
</script>

<template>
  <!-- 流程操作栏区 -->
  <div id="operation-area"></div>
  <!-- 流程 -->
  <WeaverProcess
    :request-id="props.requestId"
    :is-create="props.isCreate"
    :workflow-id="props.workflowId"
    :bizData="props.bizData"
    :container-id="combineContainerId"
  />
  <!-- 流转意见区 -->
  <div id="opinion-area"></div>
</template>

<style scoped lang="scss"></style>
