<template>
  <div v-if="subMicroAppCode">
    <!--  disable-sandbox 关闭沙箱模式后  可能会存在样式覆盖问题  -->
    <!--  浏览器地址更优雅  -->
    <!--    <micro-app-->
    <!--      :name="subMicroAppCode"-->
    <!--      :url="subMicroAppUrl"-->
    <!--      disable-sandbox-->
    <!--      keep-alive-->
    <!--      :data="microAppData"-->
    <!--      @created="handleCreate"-->
    <!--      @beforemount="handleBeforeMount"-->
    <!--      @mounted="handleMount"-->
    <!--      @unmount="handleUnmount"-->
    <!--      @error="handleError"-->
    <!--      @datachange="handleDataChange"-->
    <!--    ></micro-app>-->

    <!--  浏览器地址更长 且访问根路径不会切换  -->
    <!--    <micro-app-->
    <!--      :name="subMicroAppCode"-->
    <!--      :url="subMicroAppUrl"-->
    <!--      iframe-->
    <!--      keep-alive-->
    <!--      :data="microAppData"-->
    <!--      @created="handleCreate"-->
    <!--      @beforemount="handleBeforeMount"-->
    <!--      @mounted="handleMount"-->
    <!--      @unmount="handleUnmount"-->
    <!--      @error="handleError"-->
    <!--      @datachange="handleDataChange"-->
    <!--    ></micro-app>-->

    <micro-app
      :name="subMicroAppCode"
      :url="subMicroAppUrl"
      :iframe="iframeFlag"
      :disable-sandbox="disableSandboxFlag"
      keep-alive
      :data="microAppData"
      @created="handleCreate"
      @beforemount="handleBeforeMount"
      @mounted="handleMount"
      @unmount="handleUnmount"
      @error="handleError"
      @datachange="handleDataChange"
    ></micro-app>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';
import { getToken } from '@/utils/auth';
import microApp, { EventCenterForMicroApp } from '@micro-zoe/micro-app';
import { getBaseUrl, getFirstLevelPath, toCamelCase } from '@/utils';
// const iframeFlag = ref(true);
// const disableSandboxFlag = ref(false);
const iframeFlag = ref(false);
const disableSandboxFlag = ref(true);
let loadingInstance: LoadingInstance;

const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const route = useRoute();
import { useSettingsStore } from '@/store/modules/settings';
import { useTagsViewStore } from '@/store/modules/tagsView';
import { getRouterDetail } from '@/api/common/admin/menu';
import { LoadingInstance } from 'element-plus/es/components/loading/src/loading';
const microAppLoading = ref(false);
const microAppCode = import.meta.env.VITE_APP_MICRO_APP_CODE;
// 改为从接口获取
const subMicroAppCode = ref();
const subMicroAppUrl = ref();
const microAppData = ref<any>({
  source: microAppCode
});

const handleCreate = () => {
  microAppData.value['type'] = 'baseDataInfo';
  microAppData.value['msg'] = '基础数据信息';
  microAppData.value['authInfo'] = {
    token: getToken()
  };
  // console.log(`${subMicroAppCode.value} 创建了！`);
};

const handleBeforeMount = () => {
  // console.log(`${subMicroAppCode.value} 即将被渲染！`);
};

const handleMount = () => {
  // console.log(`${subMicroAppCode.value} 已经渲染完成！`);
  setTimeout(() => {
    microAppData.value = { msg: '主应用共享认证信息' };
  }, 150);
};

const handleUnmount = () => {
  // console.log(`${subMicroAppCode.value} 卸载了！`);
};

const handleError = () => {
  // console.log(`${subMicroAppCode.value} 加载出错了！`);
};

const handleDataChange = (e: CustomEvent) => {
  console.log(`接收到来自【${subMicroAppCode.value}】微前端子应用的数据`, e.detail.data);
  if (e?.detail?.data) {
    // console.log('全屏加载，收到消息主动关闭加载！');
    microAppLoading.value = false;
    // setTimeout(() => {
    //   useSettingsStore().setHideHeader(false);
    // }, 500);
    setTimeout(() => {
      loadingInstance.close();
    }, 100);
  } else {
    return;
  }
  // 处理接收到的数据
  const data = e.detail.data;
  if (data.type === 'tagsView') {
    // 更新数据
    useTagsViewStore().setCurSubMicroAppRouteInfo(data);
  }
};

onMounted(async () => {
  // useSettingsStore().setHideHeader(true);
  loadingInstance = ElLoading.service({
    lock: true,
    text: '页面加载中...',
    background: 'rgba(255, 255, 255, 1.0)'
  });
  microAppLoading.value = true;
  // console.log('主应用微前端环境值 __MICRO_APP_NAME__', window.__MICRO_APP_NAME__);
  // console.log('主应用微前端环境值 __MICRO_APP_ENVIRONMENT__', window.__MICRO_APP_ENVIRONMENT__);
  // console.log('主应用微前端环境值 __MICRO_APP_BASE_APPLICATION__', window.__MICRO_APP_BASE_APPLICATION__);
  // 根据路径获取到对应的子应用信息
  const curPageUrl = window.location.href;
  // console.log('curPageUrl: ', curPageUrl);
  let baseUrl = getBaseUrl(curPageUrl);
  const firstLevelPath = getFirstLevelPath(curPageUrl);
  // 查询详情
  const routerDetailRes = await getRouterDetail({ menuCode: firstLevelPath, moduleFlag: microAppCode ? 1 : '' });
  const routerDetail = routerDetailRes?.data;
  console.log('routerDetail: ', routerDetail);
  if (routerDetail?.moduleInfo?.baseUrl) {
    baseUrl = routerDetail?.moduleInfo?.baseUrl;
  } else {
    if (routerDetail?.moduleInfo?.path?.startsWith('http')) {
      baseUrl = getBaseUrl(routerDetail?.moduleInfo?.path);
    }
  }
  // baseUrl = 'http://localhost:19901/sub-micro-app-basic/'
  subMicroAppCode.value = firstLevelPath;
  subMicroAppUrl.value = baseUrl;
  console.log('subMicroAppCode: ', subMicroAppCode.value);
  console.log('subMicroAppUrl: ', subMicroAppUrl.value);
  // 关闭沙箱后需要自定义事件对象
  if (disableSandboxFlag.value) {
    const subMicroAppCodeCamelCase = toCamelCase(subMicroAppCode.value, true, false, true);
    window[`eventCenterFor${subMicroAppCodeCamelCase}`] = new EventCenterForMicroApp(subMicroAppCode.value);
  }
  setTimeout(() => {
    if (microAppLoading.value) {
      // console.log('全屏加载，超时自动关闭加载！');
      // useSettingsStore().setHideHeader(false);
      loadingInstance.close();
      microAppLoading.value = false;
    }
  }, 200);
});
</script>

<style lang="scss" scoped></style>
