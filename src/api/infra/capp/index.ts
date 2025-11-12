import request from '@/utils/request';

// 获取服务器地址
export const getBaseUrl = () => {
  return request({
    url: `basic/capp/cappInterface/getBaseUrl`,
    method: 'get',
  });
};
// 获取服务器-登录token
export const getTokenLogin = (query) => {
  return request({
    url: `basic/capp/cappInterface/login`,
    method: 'post',
    data: query
  });
};
