<template>
  <section class="app-main" v-loading="mainLoadingValue" element-loading-text="努力加载中......">
    <router-view v-slot="{ Component, route }">
      <transition v-if="!route.meta.noCache" :enter-active-class="animate" mode="out-in">
        <keep-alive v-if="!route.meta.noCache" :include="tagsViewStore.cachedViews">
          <div style="width: 100%; height: 100%">
            <component :is="Component" v-if="!route.meta.link" :key="route.path" />
          </div>
        </keep-alive>
      </transition>
      <transition v-if="route.meta.noCache" :enter-active-class="animate" mode="out-in">
        <div style="width: 100%; height: 100%">
          <component :is="Component" v-if="!route.meta.link && route.meta.noCache" :key="route.path" />
        </div>
      </transition>
    </router-view>
    <iframe-toggle />
  </section>
</template>

<script setup name="AppMain" lang="ts">
import { useSettingsStore } from '@/store/modules/settings';
import { useTagsViewStore } from '@/store/modules/tagsView';

import IframeToggle from './IframeToggle/index.vue';
import { useAppStore } from '@/store/modules/app';

const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const route = useRoute();
const tagsViewStore = useTagsViewStore();
const appStore = useAppStore();

// 随机动画集合
const animate = ref<string>('');
const animationEnable = ref(useSettingsStore().animationEnable);
watch(
  () => useSettingsStore().animationEnable,
  (val: boolean) => {
    animationEnable.value = val;
    if (val) {
      animate.value = proxy?.animate.animateList[Math.round(Math.random() * proxy?.animate.animateList.length)] as string;
    } else {
      animate.value = proxy?.animate.defaultAnimate as string;
    }
  },
  { immediate: true }
);
const mainLoadingValue = ref(false);
watch(
  () => useSettingsStore().mainLoading,
  (val: boolean) => {
    mainLoadingValue.value = val;
  },
  { immediate: true }
);

onMounted(() => {
  addIframe();
});

watchEffect(() => {
  addIframe();
});

function addIframe() {
  if (route.meta.link) {
    useTagsViewStore().addIframeView(route);
  }
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables.module.scss' as *;

.app-main {
  width: 100%;
  /* 60= navbar  34=tagsView  20=margin  */
  //height: calc(100vh - 60px - 34px - 2 * 20px - 1px);
  min-height: calc(100vh - 60px - 34px - 2 * 20px);
  //width: calc(100vw - 200px);
  position: relative;
  overflow: auto;
  background-color: #ffffff;
  margin: 20px 20px 20px 0;
}

.fixed-header + .app-main {
  padding-top: 80px;
}

.hasTagsView {
  .app-main {
    /* 84 = navbar + tags-view + 2 * padding = 60 + 34 + 20 */
    min-height: calc(100vh - 60px - 34px - 2 * 20px);
    overflow: auto;
  }

  .fixed-header + .app-main {
    padding-top: 114px;
  }
}
</style>
<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 6px;
  }
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background-color: #f1f1f1;
}

::-webkit-scrollbar-thumb {
  background-color: #c0c0c0;
  border-radius: 3px;
}
</style>
