```bash
# 安装依赖
pnpm i
或者
npm install --registry=https://registry.npmmirror.com
```

### 微前端应用说明
1. 如需关闭微前端，注释掉 VITE_APP_MICRO_APP_FLAG 即可
2. 主应用/子应用不支持部署配置上下文，请使用独立域名部署

### Git操作
1. 执行 `git submodule update --init --recursive` 命令初始化子模块
2. 如果需要更新子模块代码，请执行 `git submodule update --remote` 命令

### Git迁移
如果使用了早期版本代码，请执行 [migrate-git.ps1](./00-doc/migrate-git.ps1) 进行git结构迁移