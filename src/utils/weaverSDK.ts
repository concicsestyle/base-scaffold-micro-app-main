/**
 * 泛微E10 SDK服务类
 * 封装SDK的初始化、认证、API调用等功能
 */
import { fetchETeamsId } from '@/api/workflow/weaver';
import { ReqWeaverParam } from '@/api/workflow/weaver/types';
import { useUserStore } from '@/store/modules/user';

const WEAVER_URL = import.meta.env.VITE_WEAVER_URL;

// 类型定义
interface WeaverSDKConfig {
  oadomain: string;
  staticDomain?: string;
  transferApi?: string;
  apiDomain?: string;
  prefixApiPath?: string;
  eteamsid?: string;
  authTokenRequest?: () => Promise<TokenResponse>;
  withCredentials?: boolean;
}

interface TokenResponse {
  status: boolean;
  data: {
    eteamsid: string;
  };
}

interface WeaverSDKError {
  message: string;
  code?: string;
  stack?: string;
  name?: string;
  url?: string;
  response?: any;
  request?: any;
}

// 声明全局类型
declare global {
  interface Window {
    weaverSDK: any;
    weappWorkflow: any;
    weappUi: any;
    weappUtils: any;
  }
}

class WeaverSDKService {
  private static instance: WeaverSDKService;
  private isInitialized = false;
  private isInitializing = false;
  private initPromise: Promise<void> | null = null;

  // SDK配置
  private config: WeaverSDKConfig = {
    oadomain: WEAVER_URL, // OA系统域名
    apiDomain: WEAVER_URL, // 后端接口跨域请求域名
    staticDomain: WEAVER_URL, // 前端静态资源访问域名
    prefixApiPath: '/', // E10内部接口地址统一前缀
    authTokenRequest: this.getAuthToken.bind(this)
  };

  private constructor() {}

  /**
   * 获取单例实例
   */
  public static getInstance(): WeaverSDKService {
    if (!WeaverSDKService.instance) {
      WeaverSDKService.instance = new WeaverSDKService();
    }
    return WeaverSDKService.instance;
  }

  /**
   * 获取认证Token
   */
  private async getAuthToken(): Promise<TokenResponse> {
    console.log('执行 authTokenRequest');

    try {
      // 方式1: 调用后端API获取
      // userType [JOB_NUM]: 工号 [EMAIL]: 邮箱 [MOBILE]: 手机号 [idNos]: 身份证 [loginID]: 登录名 [account]: 账号
      const param: ReqWeaverParam = {
        userId: useUserStore().staffCode,
        userType: 'JOB_NUM'
      };
      const { data } = await fetchETeamsId(param);
      console.log(data);
      return Promise.resolve({
        status: true,
        data: { eteamsid: data.data }
      });

      // 方式2: 硬编码token（仅用于测试）
      // const hardcodedToken = 'THIRDSSO_4cfdc55071ff5d3fc5b0cfac98c4ebaf-A5EL0B6NI58L9';
      // console.warn('使用硬编码 eteamsid（仅用于测试）');
      // return {
      //   status: true,
      //   data: { eteamsid: hardcodedToken }
      // };

      // 如果API和硬编码都失败，抛出错误
      throw new Error('无法获取有效的认证token');
    } catch (error) {
      console.error('获取认证token失败:', error);
      throw error;
    }
  }

  /**
   * 等待SDK脚本加载
   */
  private waitForSDK(maxAttempts = 10, interval = 500): Promise<void> {
    return new Promise((resolve, reject) => {
      let attempts = 0;

      const checkSDK = () => {
        attempts++;

        if (window.weaverSDK) {
          console.log('✅ SDK脚本加载完成');
          resolve();
        } else if (attempts >= maxAttempts) {
          reject(new Error(`等待SDK加载超时，已尝试 ${maxAttempts} 次`));
        } else {
          console.log(`等待SDK加载中... (${attempts}/${maxAttempts})`);
          setTimeout(checkSDK, interval);
        }
      };

      checkSDK();
    });
  }

  /**
   * 初始化SDK
   */
  private async initializeSDK(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!window.weaverSDK) {
        reject(new Error('weaverSDK 未加载，请检查脚本引入'));
        return;
      }

      console.log('开始初始化 weaverSDK...');
      console.log('SDK配置参数:', this.config);

      try {
        // 初始化SDK
        const initResult = window.weaverSDK.init(this.config);
        console.log('SDK init方法返回值:', initResult);

        // 设置就绪回调
        window.weaverSDK.ready(() => {
          console.log('✅ weaverSDK 初始化成功，已就绪');
          this.isInitialized = true;
          resolve();
        });

        // 设置错误回调
        window.weaverSDK.error((error: WeaverSDKError) => {
          console.error('❌ weaverSDK 初始化失败:', error);

          const errorInfo = {
            message: error?.message || '未知错误',
            code: error?.code || 'UNKNOWN_ERROR',
            stack: error?.stack,
            name: error?.name,
            url: error?.url,
            response: error?.response,
            request: error?.request
          };

          console.error('详细错误信息:', errorInfo);
          this.isInitialized = false;
          reject(error);
        });
      } catch (error) {
        console.error('执行 weaverSDK.init 时发生异常:', error);
        this.isInitialized = false;
        reject(error);
      }
    });
  }

  /**
   * 公共初始化方法
   */
  public async initialize(): Promise<void> {
    // 如果已经初始化，直接返回
    if (this.isInitialized) {
      return Promise.resolve();
    }

    // 如果正在初始化，返回现有的Promise
    if (this.isInitializing && this.initPromise) {
      return this.initPromise;
    }

    // 开始初始化
    this.isInitializing = true;
    this.initPromise = this.performInitialization();

    try {
      await this.initPromise;
    } finally {
      this.isInitializing = false;
    }
  }

  /**
   * 执行初始化流程
   */
  private async performInitialization(): Promise<void> {
    try {
      console.log('🚀 开始泛微SDK初始化流程...');

      // 1. 等待SDK脚本加载
      await this.waitForSDK();

      // 2. 初始化SDK
      await this.initializeSDK();

      console.log('🎉 泛微SDK初始化完成');
    } catch (error) {
      console.error('💥 泛微SDK初始化失败:', error);
      this.isInitialized = false;
      throw error;
    }
  }

  /**
   * 检查是否已初始化
   */
  public isReady(): boolean {
    return this.isInitialized && !!window.weaverSDK;
  }

  /**
   * 获取SDK实例
   */
  public getSDK(): any {
    if (!this.isReady()) {
      throw new Error('SDK未初始化，请先调用 initialize() 方法');
    }
    return window.weaverSDK;
  }

  /**
   * 设置配置
   */
  public setConfig(config: Partial<WeaverSDKConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * 重新初始化
   */
  public async reinitialize(): Promise<void> {
    this.isInitialized = false;
    this.isInitializing = false;
    this.initPromise = null;
    await this.initialize();
  }

  /**
   * 销毁SDK
   */
  public destroy(): void {
    this.isInitialized = false;
    this.isInitializing = false;
    this.initPromise = null;

    if (window.weaverSDK && typeof window.weaverSDK.destroy === 'function') {
      window.weaverSDK.destroy();
    }
  }
}

// 导出单例实例
export const weaverSDKService = WeaverSDKService.getInstance();

// 导出类型
export type { WeaverSDKConfig, TokenResponse, WeaverSDKError };

// 导出类（如果需要创建多个实例）
export { WeaverSDKService };
