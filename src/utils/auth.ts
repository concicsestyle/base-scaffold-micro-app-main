const appWebShortName = import.meta.env.VITE_APP_WEB_SHORT_APP_NAME
  ? import.meta.env.VITE_APP_WEB_SHORT_APP_NAME
  : import.meta.env.VITE_APP_SHORT_APP_NAME;
const simulateToken = import.meta.env.VITE_APP_SIMULATE_TOKEN;
const appEnv = import.meta.env.VITE_APP_ENV;
const TokenKey = 'WEB-TOKEN-' + appWebShortName;
const CurrentLoginKey = 'WEB-CURRENT-LOGIN-KEY-' + appWebShortName;

const tokenStorage = useStorage<null | string>(TokenKey, null);
const currentLoginKeyStorage = useStorage<null | string>(CurrentLoginKey, null);

export const getToken = () => {
  if (simulateToken && appEnv !== 'prod') {
    return simulateToken;
  }
  return tokenStorage.value;
};

export const getCurrentLoginKey = () => {
  return currentLoginKeyStorage.value;
};

export const setToken = (access_token: string) => (tokenStorage.value = access_token);

export const setCurrentLoginKey = (currentLogin: string) => (currentLoginKeyStorage.value = currentLogin);

export const removeToken = () => (tokenStorage.value = null);

export const removeCurrentLoginKey = () => (currentLoginKeyStorage.value = null);
