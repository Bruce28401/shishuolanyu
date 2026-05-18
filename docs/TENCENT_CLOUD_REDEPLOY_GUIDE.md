# 腾讯云重新部署简明说明

最后更新：2026-05-11

## 适用场景

- 代码已经备份到 GitHub
- 腾讯云服务器环境没有大改
- 只是把最新代码重新部署到当前腾讯云轻量服务器

## 当前线上信息

- 演示地址：`http://43.129.231.176:3000`
- 项目目录：`/var/www/sslyapp`
- PM2 进程名：`sslyapp`

## 标准重部署流程

如果是正常更新 `main` 分支，可按下面顺序执行：

```bash
cd /var/www/sslyapp
git restore .
git clean -fd
git fetch origin
git checkout main
git pull origin main
npm ci
npm run build
pm2 restart sslyapp
pm2 status
curl -I http://127.0.0.1:3000
```

如果是部署某个固定版本标签，例如 `1.3.8`，建议按下面顺序执行：

```bash
cd /var/www/sslyapp
git restore .
git clean -fd
git fetch --tags origin
git checkout 1.3.8
git status
node -p "require('./package.json').version"
npm ci
npm run build
pm2 restart sslyapp
pm2 status
curl -I http://127.0.0.1:3000
```

## 部署完成后检查

继续执行：

```bash
pm2 status
curl -I http://127.0.0.1:3000
```

正常情况下应看到：

- `pm2 status` 中 `sslyapp` 为 `online`
- `curl` 返回 `200` 或 `302`

最后再用浏览器访问：

- `http://43.129.231.176:3000`

## 如果这次更新涉及数据库

如果本次 GitHub 备份包含：

- `supabase/migrations/*.sql`
- `supabase/schemas.sql`
- `supabase/policies.sql`

那么不要只重启腾讯云，还要先去 Supabase 后台执行对应 SQL，再重新部署。  
否则常见结果是：

- 页面能打开
- 但新功能报错
- 接口缺表、缺字段、缺策略

## 推荐的固定顺序

以后每次发新版本，建议固定按这个顺序：

1. 先备份 GitHub 版本
2. 如果有数据库变更，先执行 Supabase SQL
3. 登录腾讯云服务器
4. 先清理服务器工作区
5. 拉取目标分支或目标 tag
6. 确认 `package.json` 版本号正确
7. 执行 `npm ci`
8. 执行 `npm run build`
9. 执行 `pm2 restart sslyapp`
10. 检查 `pm2 status` 和 `curl -I http://127.0.0.1:3000`
11. 最后浏览器访问线上地址

## 常用命令

只想快速更新 `main`：

```bash
cd /var/www/sslyapp
git restore .
git clean -fd
git pull origin main
npm ci
npm run build
pm2 restart sslyapp
```

只想部署某个版本标签：

```bash
cd /var/www/sslyapp
git restore .
git clean -fd
git fetch --tags origin
git checkout 1.3.8
node -p "require('./package.json').version"
npm ci
npm run build
pm2 restart sslyapp
```

只想重启服务：

```bash
cd /var/www/sslyapp
pm2 restart sslyapp
```

只想看运行状态：

```bash
pm2 status
curl -I http://127.0.0.1:3000
```

## 注意事项

- 当前演示地址仍以 `:3000` 为准，不要默认切到 `80` 端口
- 服务器部署固定版本时，优先使用 `npm ci`，不要默认先跑 `npm install`
- 如果 `npm run build` 失败，不要跳过构建直接重启 PM2
- `.env.local` 不在 GitHub 仓库里，不要误删服务器上的环境变量文件

## 2026-05-11 部署踩坑记录

### 现象

目标是部署 `1.3.8`，服务器执行了：

```bash
cd /var/www/sslyapp
git fetch --tags origin
git checkout 1.3.8
npm install
npm run build
pm2 restart sslyapp
```

但最终构建输出显示的是：

```bash
> my-v0-project@1.3.7 build
```

### 根本原因

不是 GitHub 没推送 `1.3.8`，而是服务器 **没有成功切换到 `1.3.8`**。

当时关键报错是：

```bash
error: Your local changes to the following files would be overwritten by checkout:
        package-lock.json
Please commit your changes or stash them before you switch branches.
Aborting
```

这说明：

1. 服务器工作区不是干净状态
2. `package-lock.json` 在服务器本地被改过
3. `git checkout 1.3.8` 实际失败
4. 但后面的 `npm install`、`npm run build` 仍继续执行
5. 所以最终构建的还是旧版本代码

### 为什么 `package-lock.json` 会变脏

很常见的原因是服务器执行过：

```bash
npm install
```

`npm install` 在某些情况下会改写 `package-lock.json`，导致工作区变脏。  
一旦工作区变脏，再切某个 tag，就容易失败。

### 如何识别是否又遇到这个问题

部署前先执行：

```bash
git status
node -p "require('./package.json').version"
```

如果看到：

```bash
HEAD detached from 1.3.6
modified:   package-lock.json
```

或者目标明明是 `1.3.8`，但版本输出仍是 `1.3.7`，  
说明当前 **不能继续 build**，必须先清理工作区，再切换版本。

### 正确修复步骤

如果确认 `/var/www/sslyapp` 里没有需要保留的本地临时文件，可执行：

```bash
cd /var/www/sslyapp
git restore .
git clean -fd
git fetch --tags origin
git checkout 1.3.8
git status
node -p "require('./package.json').version"
npm ci
npm run build
pm2 restart sslyapp
pm2 status
curl -I http://127.0.0.1:3000
```

其中两个关键检查点：

1. `git status` 必须显示工作区干净
2. `node -p "require('./package.json').version"` 必须明确输出目标版本，例如 `1.3.8`

如果这两点不对，就不要继续后面的部署步骤。
