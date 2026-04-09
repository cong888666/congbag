# DataLearn - 基于Python的数据分析在线教育平台

专为商务数据分析与应用专业学生设计的在线教育平台，提供完整的课程体系和互动学习体验。

## 功能特性

- **完整的课程体系**：包含Python基础、数据分析、数据可视化、商务分析等课程
- **互动式学习模块**：支持在线代码编辑和执行
- **学、练习、测评**：包含课程学习、互动练习、测验和编码挑战
- **成就激励系统**：徽章、进度追踪、排行榜

## 技术栈

- **前端**：React 18 + TypeScript + Tailwind CSS
- **后端**：Supabase (Auth, Database, Storage)
- **状态管理**：Zustand
- **路由**：React Router
- **图标**：Lucide React

## 项目结构

```
├── src/
│   ├── components/      # 可复用组件
│   ├── pages/           # 页面组件
│   ├── store/           # 状态管理
│   ├── types/           # TypeScript类型定义
│   ├── utils/           # 工具函数
│   ├── App.tsx          # 主应用组件
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── .trae/documents/     # 产品需求和技术架构文档
├── package.json         # 项目配置和依赖
└── tailwind.config.js   # Tailwind CSS配置
```

## 开发环境设置

### 安装依赖

```bash
npm install
```

### 开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

## 部署到Cloudflare Pages

### 前提条件

- Cloudflare账户
- Git仓库

### 部署步骤

1. **创建Git仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **推送到GitHub/GitLab**
   - 在GitHub或GitLab上创建新仓库
   - 推送代码到远程仓库

3. **部署到Cloudflare Pages**
   - 登录Cloudflare账户
   - 导航到Pages
   - 点击"Create a project"
   - 选择你的Git仓库
   - 配置构建设置：
     - 构建命令：`npm run build`
     - 构建输出目录：`dist`
   - 点击"Save and Deploy"

4. **配置环境变量**
   - 在Cloudflare Pages项目设置中，添加以下环境变量：
     - `VITE_SUPABASE_URL`：你的Supabase项目URL
     - `VITE_SUPABASE_ANON_KEY`：你的Supabase匿名密钥

5. **完成部署**
   - Cloudflare Pages会自动构建和部署你的应用
   - 部署完成后，你会获得一个唯一的URL

## 本地开发注意事项

- 请确保在`src/utils/supabase.ts`中设置正确的Supabase配置
- 本项目使用Supabase作为后端服务，需要创建Supabase项目并配置数据库表结构
- 数据库表结构定义在`.trae/documents/TechnicalArchitecture.md`文件中

## 功能模块

1. **首页**：英雄区、课程分类、精选课程、成就展示
2. **课程目录**：课程列表、搜索、过滤
3. **课程详情**：章节列表、课程内容、练习
4. **练习**：互动练习、测验、编码挑战
5. **成就系统**：徽章、进度追踪、排行榜
6. **个人资料**：学习历史、成就、设置
7. **认证**：登录、注册

## 设计特点

- **响应式设计**：适配桌面、平板和移动设备
- **现代UI**：使用Tailwind CSS构建的美观界面
- **用户体验**：流畅的动画和交互效果
- **可访问性**：符合Web可访问性标准

## 许可证

MIT License
