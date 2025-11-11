# migrate-frontend-git.ps1

Write-Host "start moving Git Submodules..." -ForegroundColor Green

# 备份重要配置文件
mkdir tmp-config -Force
if (Test-Path "package.json") {
    Copy-Item "package.json" "tmp-config/package.json" -Force
}
if (Test-Path "vite.config.ts") {
    Copy-Item "vite.config.ts" "tmp-config/vite.config.ts" -Force
}
if (Test-Path "tsconfig.json") {
    Copy-Item "tsconfig.json" "tmp-config/tsconfig.json" -Force
}

# 删除现有的目录（如果存在）
$directoriesToRemove = @(
    "src/api/bizTest",
    "src/api/common",
    "src/api/infra",
    "src/api/workflow",
    "src/assets",
    "src/components",
    "src/directive",
    "src/layout",
    "src/plugins",
    "src/utils",
    "src/views/bizTest",
    "src/views/common",
    "src/views/infra",
    "src/views/microApp",
    "src/views/workflow"
)

foreach ($dir in $directoriesToRemove) {
    if (Test-Path $dir) {
        rm -R -force $dir
    }
}

# 删除旧的 git 子模块记录
$submodulePaths = @(
    ".\.git\modules\src\api\bizTest\",
    ".\.git\modules\src\api\common\",
    ".\.git\modules\src\api\infra\",
    ".\.git\modules\src\api\workflow\",
    ".\.git\modules\src\assets\",
    ".\.git\modules\src\components\",
    ".\.git\modules\src\directive\",
    ".\.git\modules\src\layout\",
    ".\.git\modules\src\plugins\",
    ".\.git\modules\src\utils\",
    ".\.git\modules\src\views\bizTest\",
    ".\.git\modules\src\views\common\",
    ".\.git\modules\src\views\infra\",
    ".\.git\modules\src\views\microApp\",
    ".\.git\modules\src\views\workflow\"
)

foreach ($path in $submodulePaths) {
    if (Test-Path $path) {
        rm -R -force $path
    }
}

# 从 Git 缓存中移除
git rm -r --cache src/api/bizTest
git rm -r --cache src/api/common
git rm -r --cache src/api/infra
git rm -r --cache src/api/workflow
git rm -r --cache src/assets
git rm -r --cache src/components
git rm -r --cache src/directive
git rm -r --cache src/layout
git rm -r --cache src/plugins
git rm -r --cache src/utils
git rm -r --cache src/views/bizTest
git rm -r --cache src/views/common
git rm -r --cache src/views/infra
git rm -r --cache src/views/microApp
git rm -r --cache src/views/workflow

# 添加新的子模块（请替换为实际的仓库地址）
Write-Host "add submodules..." -ForegroundColor Yellow

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/api-biztest.git src/api/bizTest
git config -f .gitmodules submodule.src/api/bizTest.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/api-common.git src/api/common
git config -f .gitmodules submodule.src/api/common.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/api-infra.git src/api/infra
git config -f .gitmodules submodule.src/api/infra.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/api-workflow.git src/api/workflow
git config -f .gitmodules submodule.src/api/workflow.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/assets.git src/assets
git config -f .gitmodules submodule.src/assets.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/components.git src/components
git config -f .gitmodules submodule.src/components.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/directive.git src/directive
git config -f .gitmodules submodule.src/directive.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/layout.git src/layout
git config -f .gitmodules submodule.src/layout.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/plugins.git src/plugins
git config -f .gitmodules submodule.src/plugins.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/utils.git src/utils
git config -f .gitmodules submodule.src/utils.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/views-biztest.git src/views/bizTest
git config -f .gitmodules submodule.src/views/bizTest.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/views-common.git src/views/common
git config -f .gitmodules submodule.src/views/common.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/views-infra.git src/views/infra
git config -f .gitmodules submodule.src/views/infra.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/views-microapp.git src/views/microApp
git config -f .gitmodules submodule.src/views/microApp.branch master

git submodule add -f https://git.erzhong-heavy.com:11210/ms-foundation/base-scaffold/micro-main-sub/views-workflow.git src/views/workflow
git config -f .gitmodules submodule.src/views/workflow.branch master

# 恢复配置文件
$configFiles = @("package.json", "vite.config.ts", "tsconfig.json")
foreach ($file in $configFiles) {
    $backupPath = "tmp-config/$file"
    if (Test-Path $backupPath) {
        Copy-Item $backupPath $file -Force
    }
}

# 清理临时目录
rm -R -force tmp-config

# 初始化并更新所有子模块
Write-Host "init and update submodules..." -ForegroundColor Yellow
git submodule init
git submodule update

# 同步子模块配置
Write-Host "sync submodule configurations..." -ForegroundColor Yellow
git submodule sync

Write-Host "project Git Submodules moving complete!" -ForegroundColor Green
Write-Host "please restart IDE to ensure setting active" -ForegroundColor Cyan
