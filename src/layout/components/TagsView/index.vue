<template>
  <div id="tags-view-container" class="tags-view-container">
    <div :class="useAppStore().sidebar.opened ? 'temp-div' : 'temp-div-hide'"></div>
    <scroll-pane ref="scrollPaneRef" class="tags-view-wrapper" @scroll="handleScroll">
      <!--      <router-link-->
      <!--        v-for="tag in visitedViews"-->
      <!--        :key="tag.path"-->
      <!--        :data-path="tag.path"-->
      <!--        :class="{ 'active': isActive(tag), 'has-icon': tagsIcon }"-->
      <!--        class="tags-view-item"-->
      <!--        :to="{ path: tag.path ? tag.path : '', query: tag.query, fullPath: tag.fullPath ? tag.fullPath : '' }"-->
      <!--        :style="activeStyle(tag)"-->
      <!--        @click.middle="!isAffix(tag) ? closeSelectedTag(tag) : ''"-->
      <!--        @contextmenu.prevent="openMenu(tag, $event)"-->
      <!--        @click.stop="handleClick(tag, $event)"-->
      <!--      >-->
      <!--        <svg-icon v-if="tagsIcon && tag.meta && tag.meta.icon && tag.meta.icon !== '#'" :icon-class="tag.meta.icon" />-->
      <!--        {{ tag.title }}-->
      <!--        <span v-if="!isAffix(tag)" @click.prevent.stop="closeSelectedTag(tag)">-->
      <!--          <close class="el-icon-close" style="width: 1em; height: 1em; vertical-align: middle" />-->
      <!--        </span>-->
      <!--      </router-link>-->
      <div
        v-for="tag in visitedViews"
        :key="tag.path"
        :data-path="tag.path"
        :class="{ 'active': isActive(tag), 'has-icon': tagsIcon }"
        class="tags-view-item"
        :style="activeStyle(tag)"
        @click.middle="!isAffix(tag) ? closeSelectedTag(tag) : ''"
        @contextmenu.prevent="openMenu(tag, $event)"
        @click.stop="handleClick(tag, $event)"
      >
        <svg-icon v-if="tagsIcon && tag.meta && tag.meta.icon && tag.meta.icon !== '#'" :icon-class="tag.meta.icon" />
        {{ tag.title }}
        <span v-if="!isAffix(tag)" @click.prevent.stop="closeSelectedTag(tag)">
          <close class="el-icon-close" style="width: 1em; height: 1em; vertical-align: middle" />
        </span>
      </div>
    </scroll-pane>
    <ul v-show="visible" :style="{ left: left + 'px', top: top + 'px' }" class="contextmenu">
      <li @click="refreshSelectedTag(selectedTag)">
        <refresh-right style="width: 1em; height: 1em" />
        刷新页面
      </li>
      <li v-if="!isAffix(selectedTag)" @click="closeSelectedTag(selectedTag)">
        <close style="width: 1em; height: 1em" />
        关闭当前
      </li>
      <li @click="closeOthersTags">
        <circle-close style="width: 1em; height: 1em" />
        关闭其他
      </li>
      <li v-if="!isFirstView()" @click="closeLeftTags">
        <back style="width: 1em; height: 1em" />
        关闭左侧
      </li>
      <li v-if="!isLastView()" @click="closeRightTags">
        <right style="width: 1em; height: 1em" />
        关闭右侧
      </li>
      <li @click="closeAllTags(selectedTag)">
        <circle-close style="width: 1em; height: 1em" />
        全部关闭
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import ScrollPane from './ScrollPane.vue';
import { getNormalPath } from '@/utils/common';
import { useSettingsStore } from '@/store/modules/settings';
import { usePermissionStore } from '@/store/modules/permission';
import { useTagsViewStore } from '@/store/modules/tagsView';
import { useAppStore } from '@/store/modules/app';
import { RouteRecordRaw, RouteLocationNormalized } from 'vue-router';
import microApp, { EventCenterForMicroApp } from '@micro-zoe/micro-app';
import { toCamelCase } from '@/utils';

const visible = ref(false);
const top = ref(0);
const left = ref(0);
const selectedTag = ref<RouteLocationNormalized>();
const affixTags = ref<RouteLocationNormalized[]>([]);
const scrollPaneRef = ref<InstanceType<typeof ScrollPane>>();
const sidebar = computed(() => useAppStore().sidebar);

const { proxy } = getCurrentInstance() as ComponentInternalInstance;
const route = useRoute();
const router = useRouter();

const visitedViews = computed(() => useTagsViewStore().getVisitedViews());
const routes = computed(() => usePermissionStore().getRoutes());
const theme = computed(() => useSettingsStore().theme);
const tagsIcon = computed(() => useSettingsStore().tagsIcon);
const curSubMicroAppRouteInfo = computed(() => useTagsViewStore().getCurSubMicroAppRouteInfo());

watch(curSubMicroAppRouteInfo, () => {
  addSubMicroAppTagsView(curSubMicroAppRouteInfo.value);
});

watch(route, () => {
  addTags();
  moveToCurrentTag();
});
watch(visible, (value) => {
  if (value) {
    document.body.addEventListener('click', closeMenu);
  } else {
    document.body.removeEventListener('click', closeMenu);
  }
});

const isActive = (r: RouteLocationNormalized): boolean => {
  if (curSubMicroAppRouteInfo.value && route.path.indexOf(curSubMicroAppRouteInfo.value.source) > -1) {
    const path = curSubMicroAppRouteInfo.value?.data?.path;
    return path === r.path;
  }
  return r.path === route.path;
};
const activeStyle = (tag: RouteLocationNormalized) => {
  if (!isActive(tag)) return {};
  return {
    'background-color': 'var(--tags-view-active-bg)',
    'border-color': 'var(--tags-view-active-border-color)'
  };
};
const isAffix = (tag: RouteLocationNormalized) => {
  return tag?.meta && tag?.meta?.affix;
};
const isFirstView = () => {
  try {
    return selectedTag.value.fullPath === '/index' || selectedTag.value.fullPath === visitedViews.value[1].fullPath;
  } catch (err) {
    return false;
  }
};
const isLastView = () => {
  try {
    return selectedTag.value.fullPath === visitedViews.value[visitedViews.value.length - 1].fullPath;
  } catch (err) {
    return false;
  }
};
const filterAffixTags = (routes: RouteRecordRaw[], basePath = '') => {
  let tags: RouteLocationNormalized[] = [];

  routes.forEach((route) => {
    if (route.meta && route.meta.affix) {
      const tagPath = getNormalPath(basePath + '/' + route.path);
      tags.push({
        hash: '',
        matched: [],
        params: undefined,
        query: undefined,
        redirectedFrom: undefined,
        fullPath: tagPath,
        path: tagPath,
        name: route.name as string,
        meta: { ...route.meta }
      });
    }
    if (route.children) {
      const tempTags = filterAffixTags(route.children, route.path);
      if (tempTags.length >= 1) {
        tags = [...tags, ...tempTags];
      }
    }
  });
  return tags;
};
const initTags = () => {
  const res = filterAffixTags(routes.value);
  affixTags.value = res;
  for (const tag of res) {
    // Must have tag name
    if (tag.name) {
      useTagsViewStore().addVisitedView(tag);
    }
  }
};
const addTags = () => {
  const { name } = route;
  if (route.query.title) {
    route.meta.title = route.query.title as string;
  }
  if (name) {
    useTagsViewStore().addView(route as any);
  }
};
const moveToCurrentTag = () => {
  nextTick(() => {
    for (const r of visitedViews.value) {
      if (r.path === route.path) {
        scrollPaneRef.value?.moveToTarget(r);
        // when query is different then update
        if (r.fullPath !== route.fullPath) {
          useTagsViewStore().updateVisitedView(route);
        }
      }
    }
  });
};
const refreshSelectedTag = (view: RouteLocationNormalized) => {
  proxy?.$tab.refreshPage(view);
  if (route.meta.link) {
    useTagsViewStore().delIframeView(route);
  }
};
const closeSelectedTag = (view: RouteLocationNormalized) => {
  proxy?.$tab.closePage(view).then(({ visitedViews }: any) => {
    if (isActive(view)) {
      toLastView(visitedViews, view);
    }
  });
};
const closeRightTags = () => {
  proxy?.$tab.closeRightPage(selectedTag.value).then((visitedViews: RouteLocationNormalized[]) => {
    if (!visitedViews.find((i: RouteLocationNormalized) => i.fullPath === route.fullPath)) {
      toLastView(visitedViews);
    }
  });
};
const closeLeftTags = () => {
  proxy?.$tab.closeLeftPage(selectedTag.value).then((visitedViews: RouteLocationNormalized[]) => {
    if (!visitedViews.find((i: RouteLocationNormalized) => i.fullPath === route.fullPath)) {
      toLastView(visitedViews);
    }
  });
};
const closeOthersTags = () => {
  router.push(selectedTag.value).catch(() => {});
  proxy?.$tab.closeOtherPage(selectedTag.value).then(() => {
    moveToCurrentTag();
  });
};
const closeAllTags = (view: RouteLocationNormalized) => {
  proxy?.$tab.closeAllPage().then(({ visitedViews }) => {
    if (affixTags.value.some((tag) => tag.path === route.path)) {
      return;
    }
    toLastView(visitedViews, view);
  });
};
const toLastView = (visitedViews: RouteLocationNormalized[], view?: RouteLocationNormalized) => {
  const latestView = visitedViews.slice(-1)[0];
  if (latestView) {
    router.push(latestView.fullPath as string);
  } else {
    // now the default is to redirect to the home page if there is no tags-view,
    // you can adjust it according to your needs.
    if (view?.name === 'Dashboard') {
      // to reload home page
      router.replace({ path: '/redirect' + view?.fullPath });
    } else {
      router.push('/');
    }
  }
};
const openMenu = (tag: RouteLocationNormalized, e: MouseEvent) => {
  const menuMinWidth = 105;
  const offsetLeft = proxy?.$el.getBoundingClientRect().left; // container margin left
  const offsetWidth = proxy?.$el.offsetWidth; // container width
  const maxLeft = offsetWidth - menuMinWidth; // left boundary
  const l = e.clientX - offsetLeft + 15; // 15: margin right

  if (l > maxLeft) {
    left.value = maxLeft;
  } else {
    left.value = l;
  }

  top.value = e.clientY;
  visible.value = true;
  selectedTag.value = tag;
};
const closeMenu = () => {
  visible.value = false;
};
const handleScroll = () => {
  closeMenu();
};

onMounted(() => {
  initTags();
  addTags();
});

const handleClick = (tag: any, e: MouseEvent) => {
  // console.log('handleClick', tag, route);
  try {
    // useSettingsStore().setMainLoading(true);
    if (tag?.data?.data) {
      // console.log('handleClick 子应用阻止跳转');
      e.preventDefault();
      // 通知对应子应用切换路由
      if (window.__MICRO_APP_ENVIRONMENT__ || window.__MICRO_APP_BASE_APPLICATION__) {
        const subMicroAppCode = tag?.data?.source;
        useAppStore().toggleSideBarHide(true);
        const data = {
          source: import.meta.env.VITE_APP_MICRO_APP_CODE,
          target: subMicroAppCode,
          type: 'changeRoute',
          data: {
            path: tag.path,
            query: tag.query,
            fullPath: tag.fullPath
          }
        };
        // console.log('主应用微前端环境发送切换路由消息', data);
        microApp.setGlobalData(data);
        // 当前路由不是当前子应用路由
        if (route.path.indexOf(subMicroAppCode) < 0) {
          router.push({ path: tag.path });
        }
      }
    } else {
      nextTick(() => {
        // 发送全局事件隐藏菜单侧边栏
        if (window.__MICRO_APP_ENVIRONMENT__ || window.__MICRO_APP_BASE_APPLICATION__) {
          // console.log('主应用微前端环境发送隐藏sideBar消息');
          microApp.setGlobalData({
            source: import.meta.env.VITE_APP_MICRO_APP_CODE,
            type: 'sideBarHide'
          });
        }
        // console.log('handleClick 路由跳转');
        router.push({ path: tag.path ? tag.path : '', query: tag.query, fullPath: tag.fullPath ? tag.fullPath : '' });
      });
    }
  } catch (e) {
    console.log('handleClick 路由跳转异常', e);
  } finally {
    // 等待路由跳转完成
    // setTimeout(() => {
    //   useSettingsStore().setMainLoading(false);
    // }, 1000);
  }
};

const addSubMicroAppTagsView = (data: any) => {
  const subRouteData = data?.data;
  if (!subRouteData || !subRouteData?.name) {
    return;
  }
  const curRoute: any = {
    fullPath: subRouteData?.fullPath,
    path: subRouteData?.path,
    hash: subRouteData?.hash,
    matched: subRouteData?.matched,
    redirectedFrom: subRouteData?.redirectedFrom,
    params: subRouteData?.params,
    query: subRouteData?.query,
    name: data?.source + '-' + subRouteData?.name,
    meta: subRouteData?.meta
  };
  if (curRoute?.meta?.title) {
    curRoute.meta.title = subRouteData?.microAppSubTitle + '-' + curRoute?.meta?.title;
  }
  // 额外存储数据信息
  curRoute.data = data;
  useTagsViewStore().addView(curRoute as any);
  nextTick(() => {
    for (const r of visitedViews.value) {
      if (r.path === curRoute.path) {
        scrollPaneRef.value?.moveToTarget(r);
        if (r.fullPath !== curRoute.fullPath) {
          useTagsViewStore().updateVisitedView(curRoute);
        }
      }
    }
  });
};
</script>

<style lang="scss" scoped>
.tags-view-container {
  height: 34px;
  width: 100%;
  background-color: var(--el-bg-color);
  border: 1px solid var(--el-border-color-light);
  border-left: 0;
  box-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.12),
    0 0 3px 0 rgba(0, 0, 0, 0.04);
  display: flex;
  align-items: center;

  .tags-view-wrapper {
    flex: 1;

    .tags-view-item {
      display: inline-block;
      position: relative;
      cursor: pointer;
      height: 26px;
      line-height: 23px;
      background-color: var(--el-bg-color);
      border: 1px solid var(--el-border-color-light);
      color: #495060;
      padding: 0 8px;
      font-size: 12px;
      margin-left: 5px;
      margin-top: 4px;

      &:hover {
        color: var(--el-color-primary);
      }

      &:first-of-type {
        margin-left: 15px;
      }

      &:last-of-type {
        margin-right: 15px;
      }

      &.active {
        background-color: #42b983;
        color: #fff;
        border-color: #42b983;

        &::before {
          content: '';
          background: #fff;
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          position: relative;
          margin-right: 5px;
        }
      }
    }
  }

  .tags-view-item.active.has-icon::before {
    content: none !important;
  }

  .contextmenu {
    margin: 0;
    background: var(--el-bg-color);
    z-index: 3000;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);

    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;

      &:hover {
        background: #eee;
      }
    }
  }
}

.temp-div {
  background-color: var(--bg-fill-3);
  width: 200px;
  height: 34px;
  flex-shrink: 0;
  position: relative; /* 为伪元素提供定位基准 */
  overflow: hidden; /* 避免渐变超出元素范围（可选） */
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);
}
.temp-div-hide {
  background-color: var(--bg-fill-3);
  width: 60px;
  height: 34px;
  flex-shrink: 0;
  position: relative; /* 为伪元素提供定位基准 */
  overflow: hidden; /* 避免渐变超出元素范围（可选） */
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);
}

.temp-div::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  /* 从中间向上下发散的渐变：中间白色透明度高，上下两端透明 */
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.02) 100%);
  pointer-events: none; /* 不影响原元素交互 */
  z-index: 1;
}
</style>

<style lang="scss">
//reset element css of el-icon-close
.tags-view-wrapper {
  .tags-view-item {
    .el-icon-close {
      width: 16px;
      height: 16px;
      vertical-align: 2px;
      border-radius: 50%;
      text-align: center;
      transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
      transform-origin: 100% 50%;

      &:before {
        transform: scale(0.6);
        display: inline-block;
        vertical-align: -3px;
      }

      &:hover {
        background-color: #b4bccc;
        color: #fff;
        width: 12px !important;
        height: 12px !important;
      }
    }
  }
}
</style>
