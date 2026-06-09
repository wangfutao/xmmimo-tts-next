# xmmimo-tts 语音合成

基于 小米mimo-v2.5-tts模型 开发的 文本转语音 Web 应用，支持多种声音、音调、情绪、方言和角色扮演的语音合成功能。

![screenshot.jpg](assets/screenshot.jpg)

## ✨ 功能特性

- 🎤 **多音色支持**：提供冰糖、茉莉、苏打、白桦等中英文音色
- 🎵 **丰富的音调选项**：温柔、高冷、活泼、严肃、磁性等 21 种音调
- 😊 **情绪表达**：开心、悲伤、愤怒、兴奋等 24 种情绪选择
- 🗣️ **方言支持**：东北话、粤语、四川话、台湾腔等 11 种方言
- 🎭 **角色扮演**：孙悟空、林黛玉、新闻主播、卡通角色等特色角色
- ✍️ **自定义风格**：支持自定义风格描述，精确控制语音效果
- 💾 **本地存储**：自动保存最近 10 条合成记录，支持离线播放
- ⬇️ **下载导出**：支持将合成的音频下载为 WAV 格式

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 配置环境变量

在项目根目录创建 `.env` 文件，配置以下环境变量：

```env
# xmmimo TTS API 地址
TTS_URL=https://api.xiaomimimo.com/v1/chat/completions

# TTS 模型名称
TTS_MODEL=mimo-v2.5-tts

# API 密钥（请替换为你自己的密钥）
API_KEY=your_api_key

*请自行前往小米mimo开放平台https://platform.xiaomimimo.com注册，并在控制台创建API KEY,目前(2026-06-09)mimo-tts-2.5模型免费使用。
```

**重要提示**：
- `API_KEY` 需要替换为你自己的 xiaomi-mimo API 密钥
- 请勿将包含真实密钥的 `.env` 文件提交到版本控制系统
- `.env` 文件已在 `.gitignore` 中忽略

### 开发模式运行

```bash
npm run dev
```

应用将在 [http://localhost:3000](http://localhost:3000) 启动。

## 📦 构建部署

### 本地构建

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm start
```
