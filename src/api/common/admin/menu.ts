import request from '../../../utils/request';
import { AxiosPromise } from 'axios';
import { RouteRecordRaw } from 'vue-router';

// 获取路由
export function getRouters(query: any): AxiosPromise<RouteRecordRaw[]> {
  return request({
    url: 'infra/admin/admin/menu/getRouters',
    method: 'get',
    params: query
  });
}

// 获取路由详情
export function getRouterDetail(query: any): AxiosPromise<RouteRecordRaw> {
  return request({
    url: 'infra/admin/admin/menu/getRouterDetail',
    method: 'get',
    params: query
  });
}
