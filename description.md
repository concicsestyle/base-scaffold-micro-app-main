# 新UI修改涉及的文件
- ## assets
```text
1. icons文件夹新增图标 -- 业务系统无需更改
2. styles文件夹修改 
  - 新增base.css  #业务系统无需更改
  - 调整index.scss  #业务系统无需更改
  - 调整sidebar.scss  #业务系统如果未调整侧边栏则无需更改
  - 调整variables.module.scss -- 可能会有变量命名重复，业务系统请自行处理
``` 

- ## layout
```text
1. AppMain.vue  #业务系统如果未调整则无需修改
2. Sidebar/index.vue、SidebarItem/index.vue  #业务系统如果未调整侧边栏则无需修改
3. TagsView/index.vue  #业务系统如果未调整则无需修改
4. index.vue  #业务系统如果未调整布局则无需修改
5. Navbar/index.vue  #顶部导航条，业务系统如果未调整则无需修改
```

- ## components
```text
1. IconSelect/index.vue  #图标选择组件，业务系统如果未使用则无需修改
2. Screenfull/index.vue  #业务系统无需修改
3. SvgIcon/index.vue  #SVG图标加载组件，业务如未调整则无需修改
4. TopNav/index.vue  #微前端主应用横向菜单栏，业务系统无需修改
```

- ## settings.ts
```text
需调整sideTheme
```

上述文件为通用组件及样式，业务系统如果未更改布局、侧边栏等则只需更新代码即可应用新样式