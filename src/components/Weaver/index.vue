<!--
 @Description: 泛微组件
 @Date: 2025-08-21
 @Author: thy
-->
<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { weaverSDKService } from '@/utils/weaverSDK';
import { RouteParams } from '@/views/workflow/weaver/types';
import { Props } from '@/components/Weaver/types';

const props = withDefaults(defineProps<Props>(), {
  requestId: '',
  dataId: '',
  workflowId: '',
  isCreate: '0',
  containerId: 'demo-weaver-container',
  bizData: null // 业务系统表单数据
});
const emits = defineEmits(['back']);

// 组件状态
const containerRef = ref<HTMLElement | null>(null);
const isLoading = ref(false);
const error = ref<string | null>(null);
const _requestId = ref<string>('');
const _workflowId = ref<string>('');
const _dataId = ref<string>('');
const _isCreate = ref<string>('0');

// 初始化SDK并渲染组件
const initializeAndRender = async (requestId?: string, workflowId?: string, dataId?: string, isCreate?: string) => {
  _requestId.value = requestId || props.requestId;
  _workflowId.value = workflowId || props.workflowId;
  _dataId.value = dataId || props.dataId;
  _isCreate.value = isCreate || props.isCreate;

  try {
    isLoading.value = true;
    error.value = null;

    // 初始化SDK
    await weaverSDKService.initialize();

    // 获取SDK实例
    const weaverSDK = weaverSDKService.getSDK();

    // 确保容器元素存在
    const container = containerRef.value;
    if (!container) {
      throw new Error('容器元素未找到');
    }

    // 渲染流程
    weaverSDK.ready(function () {
      // 渲染操作菜单，页面加载完成后只需调用一次。
      renderOperBtn(_requestId.value, _workflowId.value, _dataId.value, Number(_isCreate.value));
      // 渲染流程意见
      renderWorkflowOpinion(props.requestId);
    });
  } catch (err) {
    error.value = err instanceof Error ? err.message : '未知错误';
    console.error('❌ 泛微流程查看组件初始化失败:', err);
    handleSDKInitError(err);
  } finally {
    isLoading.value = false;
  }
};

// SDK初始化错误处理
function handleSDKInitError(error: any) {
  // 可以根据不同的错误类型进行不同的处理
  if (error.code === 'NETWORK_ERROR') {
    console.warn('网络连接错误，可能影响部分功能');
  } else if (error.code === 'AUTH_ERROR') {
    console.warn('认证失败，请检查token配置');
  } else {
    console.error('SDK初始化失败，部分功能可能不可用');
  }
}

// 渲染操作按钮
function renderOperBtn(requestId: string, workflowId: string, dataId: string, isCreate: number) {
  console.log('🚀 渲染操作按钮...');
  let routeParam: RouteParams = { requestId, isCreate: 0, dataId };
  if (isCreate == 1) {
    routeParam = { isCreate, workflowId };
  }
  console.log('routeParam', routeParam, requestId, workflowId);
  const operationAreaDom = document.getElementById('operation-area');
  //操作菜单
  window.weaverSDK.compRender({
    container: operationAreaDom,
    compName: 'workflow.OpenComps',
    params: {
      // 调用组件的参数
      wfCompName: 'WffpOperBtns',
      showButton: true,
      topBtnNums: 6,
      routeParam: routeParam,
      //showWffpErrorInfo:1,
      showWffpSignList: 1,
      showWffpChart: 1,
      showWffpStatus: 1,
      requestId,
      workflowId,
      initCompleteEvent: function () {
        /**  内部可获取wffpsdk对象 **/
        // 这里开始可以使用js-sdk
        registerSaveDataEvent();
      },
      key: `${Math.round(Math.random() * 80 + 20)}_${new Date().getTime()}` //key值为非必须项，作用举例：页面加载完渲染一次key=1,触发提交按钮流程流转后，若页面不刷新那么就需要刷新操作菜单，此时key要改为一个新值才会正常渲染。
    }
  });
}

function renderWorkflowOpinion(requestId: string) {
  const opinionArea = document.getElementById('opinion-area');
  //流转意见
  window.weaverSDK.compRender({
    container: opinionArea,
    compName: 'workflow.OpenComps',
    params: {
      // 调用组件的参数
      wfCompName: 'WffpSignList',
      requestId: requestId,
      hideTabs: ['operationLog']
    }
  });
}

// 拦截提交请求
const registerRequestEvent = () => {
  window?.weaverSDK?.requestOverwrite?.(function (config: any) {
    // 拦截提交/批准请求
    if (config.url.indexOf('/api/workflow/core/flow/create') > -1 || config.url.indexOf('/api/workflow/core/flow/submit') > -1) {
      console.log('------------------------------------config-', config);
      config.data = { url: config.url, originalData: config.data };
      config.url = ''; // 业务系统的提交接口
      // TODO: 业务自己的提交接口
      return;
    } else if (config.url.indexOf('/api/workflow/core/flow/reject') > -1) {
      // 拦截退回请求
      config.data = { url: config.url, originalData: config.data };
      config.url = '';
      // TODO: 业务自己的提交接口
    } else if (config.url.indexOf('/api/workflow/core/flow/operate/forward') > -1) {
      // 拦截转发提交请求
      config.data = { url: config.url, originalData: config.data };
      config.url = '';
      // TODO: 缺少接口
    } else if (config.url.indexOf('/api/workflow/core/flow/operate/doForwardBack') > -1) {
      // 拦截转发收回提交请求
      config.data = { url: config.url, originalData: config.data };
      config.url = '';
      // TODO: 缺少接口
    }
  });
};

// 拦截提交请求，将表单数据和流程流转参数合并走业务自己的请求地址，业务自己接口内再将流程请求转发
function registerSaveDataEvent() {
  registerRequestEvent();
  // 拦截响应
  window?.weaverSDK?.responseOverwrite?.(function (res: any) {
    console.log(res.config.url);
    const urlList = ['/api/workflow/core/flow/requestForceBack', '/api/workflow/core/flow/delete'];
    if (urlList.includes(res.config.url)) {
      // 拦截收回流程请求、删除流程请求，跳转回待办页
      emits('back');
    }
    return res;
  });
}

// 组件挂载时初始化
onMounted(() => {
  initializeAndRender();
});

// 监听参数变化并重新初始化
watch(
  () => [props.requestId, props.workflowId, props.dataId, props.isCreate],
  ([newRequestId, newWorkflowId, newDataId, newIsCreate]) => {
    if (newRequestId || newWorkflowId) {
      initializeAndRender(newRequestId, newWorkflowId, newDataId, newIsCreate);
    }
  }
);

// 组件卸载时清理
onUnmounted(() => {
  // 可以在这里添加清理逻辑
});

defineExpose({
  initializeAndRender
});

// 全局错误监听
window.addEventListener('error', (e) => {
  if (e.filename && e.filename.includes('lib.js')) {
    console.error('🔴 泛微JS-SDK脚本加载错误:', e.error);
  }
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('🔴 未处理的Promise拒绝:', e.reason);
});

// 页面卸载时清理资源
window.addEventListener('beforeunload', () => {
  weaverSDKService.destroy();
});
</script>

<template>
  <div class="weaver-process-viewer">
    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading">正在加载泛微流程组件...</div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error">加载失败: {{ error }}</div>

    <!-- 泛微组件容器 -->
    <div ref="containerRef" :id="containerId" class="weaver-container"></div>
  </div>
</template>

<style scoped lang="scss">
@use './index.scss';
</style>
