# 新UI修改涉及的文件
- ## assets
```text
1. assets/icons文件夹新增图标 
 - 新增application、exit、flow、manage、report、setting-2、userCircle.svg
2. styles文件夹修改 
  - 新增assets/styles/base.css  
  - 调整assets/styles/index.scss  
  - 调整assets/styles/sidebar.scss 
  - 调整assets/styles/variables.module.scss 
``` 

- ## layout
```text
1. layout/components/AppMain.vue  
2. layout/components/Sidebar/index.vue、layout/components/SidebarItem/index.vue  
3. layout/components/TagsView/index.vue  
4. layout/index.vue  
5. layout/components/Navbar/index.vue  
```

- ## components
```text
1. components/IconSelect/index.vue  
2. components/Screenfull/index.vue  
3. components/SvgIcon/index.vue  
4. components/TopNav/index.vue  
```

- ## settings.ts
```text
需调整sideTheme
```

上述文件为通用组件及样式，业务系统如果未更改布局、侧边栏等则只需覆盖页面及样式即可，如果有调整，为避免冲突， 可在git日志中参考具体修改内容，参考内容如下：
1. https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/base-scaffold-admin/-/commit/1717d393a6c78a2ca62017e82185041da85a8c45
2. https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/base-scaffold-admin/-/commit/6dd54e1a84a09214e1b42ceead2efc76ecbcf720
3. https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/base-scaffold-admin/-/commit/3143ef66a3c210f61c5cf4eecbc0405016a69a26
