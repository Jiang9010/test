# 跨学科实训营主题设计：云平台部署版

这是一个适合直接部署到云平台的版本。你不需要在自己电脑上安装 Node.js，只要把这个项目上传到云平台即可。

## 支持的部署方式
这个包可以部署到：
- Render
- Railway
- Zeabur
- 云服务器 Docker
- 宝塔面板 Node 项目

## 一、最快的用法

### 方案 A：部署到 Render
1. 注册并登录 Render
2. 新建 Web Service
3. 上传本项目，或把它放到 GitHub 后从 GitHub 导入
4. Render 会自动识别：
   - buildCommand: npm install
   - startCommand: npm start
5. 部署完成后，你会得到一个公开网址

### 方案 B：部署到 Railway
1. 登录 Railway
2. 新建项目
3. 上传这个项目文件夹，或从 GitHub 导入
4. Railway 会自动读取 package.json 并启动
5. 部署完成后获得公开网址

### 方案 C：部署到 Zeabur
1. 新建项目
2. 上传整个项目
3. 选择 Node.js 服务部署
4. 启动命令填：npm start

## 二、投票页面与管理页面

部署完成后：

### 投票页面
https://你的域名/

### 管理页面
https://你的域名/admin.html

默认管理员口令是：
admin123

更建议你在云平台里设置环境变量：

- 变量名：ADMIN_TOKEN
- 值：你自己的管理员密码

系统会优先读取环境变量里的管理员口令。

## 三、功能
- 多人在线共享同一份票数
- 无记名投票
- 每人最多选 3 个主题
- 实时更新票数
- 排名展示
- 管理员重置票数
- 管理员导出 JSON 结果

## 四、重要说明

### 1. 当前版本的数据存储方式
目前票数保存在项目里的 data.json 中。

这意味着：
- 在普通单机运行、局域网运行时没问题
- 在某些云平台免费实例上，重启后数据可能丢失
- 如果平台重新构建或重新部署，历史票数也可能被重置

### 2. 如果你要长期正式使用
建议下一步升级成数据库版，例如接入：
- Supabase
- Firebase
- MySQL
- MongoDB

这样票数就不会因为平台重启而丢失。

## 五、适合你的使用建议

### 临时活动 / 一次性评选
当前版本已经够用，直接部署即可。

### 正式评选 / 多天持续投票
建议升级：
- 数据库存储
- 学号登录或验证码
- 投票截止时间
- Excel 导出
- 管理员后台权限控制

## 六、Docker 部署（可选）
如果你有服务器，也可以直接用 Docker：

docker build -t cross-disciplinary-vote .
docker run -d -p 3000:3000 -e ADMIN_TOKEN=你的密码 --name vote-app cross-disciplinary-vote

## 七、文件说明
- public/index.html：投票页面
- public/admin.html：管理页面
- server.js：后端服务
- data.json：票数数据
- Dockerfile：Docker 部署
- render.yaml：Render 配置
- railway.json：Railway 配置

## 八、后续最值得升级的方向
如果你准备把这个系统真的发给很多师范生公开投票，最值得继续升级的是：
1. 改成数据库版
2. 加管理员登录
3. 加投票截止时间
4. 加 Excel 导出
5. 加一人一票身份校验
