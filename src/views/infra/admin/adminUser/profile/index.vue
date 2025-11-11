<template>
  <div class="profile-page p-4">
    <!-- 外层容器居中，限制最大宽度 -->
    <div class="max-w-7xl mx-auto">
      <el-row :gutter="30" class="justify-center">
        <!-- 个人信息卡片 - 调整宽度比例 -->
        <el-col :span="6" :xs="24" :sm="12" :md="8">
          <el-card class="box-card profile-card shadow-md hover:shadow-lg transition-shadow">
            <template #header>
              <div class="text-center">
                <span class="text-lg font-semibold">个人信息</span>
              </div>
            </template>
            <div class="pt-4">
              <!-- 头像居中放大 -->
              <div class="text-center mb-6">
                <userAvatar class="w-24 h-24 mx-auto" />
              </div>

              <ul class="list-group list-group-striped profile-list">
                <li class="list-group-item flex items-center justify-between py-3">
                  <span class="flex items-center text-gray-600">
                    <svg-icon icon-class="people" class="mr-2" /> 工号
                  </span>
                  <span class="font-medium">{{ state.user.staffCode }}</span>
                </li>
                <li class="list-group-item flex items-center justify-between py-3">
                  <span class="flex items-center text-gray-600">
                    <svg-icon icon-class="phone" class="mr-2" /> 手机号码
                  </span>
                  <span class="font-medium">{{ state.user.phone }}</span>
                </li>
                <li class="list-group-item flex items-center justify-between py-3">
                  <span class="flex items-center text-gray-600">
                    <svg-icon icon-class="email" class="mr-2" /> 用户邮箱
                  </span>
                  <span class="font-medium">{{ state.user.email }}</span>
                </li>
                <li class="list-group-item flex items-center justify-between py-3">
                  <span class="flex items-center text-gray-600">
                    <svg-icon icon-class="tree" class="mr-2" /> 当前部门
                  </span>
                  <span v-if="state.user.deptName" class="font-medium">{{ state.user.deptName }}</span>
                </li>
                <li class="list-group-item flex items-center justify-between py-3">
                  <span class="flex items-center text-gray-600">
                    <svg-icon icon-class="peoples" class="mr-2" /> 我的角色
                  </span>
                  <el-tooltip :content="state.roleGroup" placement="top">
                    <span class="font-medium whitespace-nowrap max-w-[120px] truncate">
                      {{ state.roleGroup }}
                    </span>
                  </el-tooltip>
                </li>
                <li class="list-group-item flex items-center justify-between py-3">
                  <span class="flex items-center text-gray-600">
                    <svg-icon icon-class="date" class="mr-2" /> 入职日期
                  </span>
                  <span class="font-medium">{{ state.user.enterDate }}</span>
                </li>
              </ul>
            </div>
          </el-card>
        </el-col>

        <!-- 基本资料卡片 - 调整宽度比例 -->
        <el-col :span="12" :xs="24" :md="14">
          <el-card class="profile-card shadow-md hover:shadow-lg transition-shadow">
            <template #header>
              <div class="text-center">
                <span class="text-lg font-semibold">基本资料</span>
              </div>
            </template>
            <el-tabs v-model="activeTab" class="mt-4">
              <el-tab-pane label="修改密码" name="resetPwd">
                <div class="p-4">
                  <resetPwd />
                </div>
              </el-tab-pane>
            </el-tabs>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup name="Profile" lang="ts">
import UserAvatar from './userAvatar.vue';
import UserInfo from './userInfo.vue';
import ResetPwd from './resetPwd.vue';
import ThirdParty from './thirdParty.vue';
import OnlineDevice from './onlineDevice.vue';
import { getAuthList } from '@/api/infra/admin/adminSocial/auth';
import { getUserProfile } from '@/api/infra/admin/adminUser';
import { getOnline } from '@/api/infra/global/globalOnlineUser';
import { UserVO } from '@/api/infra/admin/adminUser/types';

const singleLoginWay = import.meta.env.VITE_APP_SINGLE_LOGIN_WAY;
const activeTab = ref('resetPwd');

interface State {
  user: Partial<UserVO>;
  roleGroup: string;
  postGroup: string;
  auths: any;
  devices: any;
}

const state = ref<State>({
  user: {},
  roleGroup: '',
  postGroup: '',
  auths: [],
  devices: []
});

const userForm = ref({});

const getUser = async () => {
  const res = await getUserProfile();
  state.value.user = res.data.user;
  userForm.value = { ...res.data.user };
  state.value.roleGroup = res.data.roleGroup;
  state.value.postGroup = res.data.postGroup;
};

const getAuths = async () => {
  const res = await getAuthList();
  state.value.auths = res.data;
};

const getOnlines = async () => {
  const res = await getOnline();
  state.value.devices = res.rows;
};

onMounted(() => {
  getUser();
  // 可根据需要启用以下功能
  // getAuths();
  // getOnlines();
});
</script>

<style scoped>
.profile-page {
  background-color: #f5f7fa;
  min-height: calc(100vh - 64px); /* 减去导航栏高度 */
}

.profile-card {
  border-radius: 12px;
  overflow: hidden;
  border: none;
}

.profile-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.list-group-item {
  border: none;
  border-bottom: 1px solid #f0f2f5;
  background-color: transparent;
  transition: background-color 0.2s;
}

.list-group-item:last-child {
  border-bottom: none;
}

.list-group-item:hover {
  background-color: #f5f7fa;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .profile-page {
    padding: 20px 15px;
  }

  .el-col {
    margin-bottom: 20px;
  }
}
</style>
