```bash
# 安装依赖
pnpm i
或者
npm install --registry=https://registry.npmmirror.com
```

### 微前端应用说明
1. 如需关闭微前端，注释掉 VITE_APP_MICRO_APP_FLAG 即可
2. 主应用/子应用不支持部署配置上下文，请使用独立域名部署