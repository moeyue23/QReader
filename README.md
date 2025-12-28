# QReader
一个可以用自定义 AI 语音朗读文本或聊天记录的语音阅读器。

## 灵感来源
起初只是想实现一个能自动朗读 QQ 群聊天消息的功能，晚上可以无需盯着手机屏幕。后来决定不再局限于聊天记录，而是成为一个能够朗读任意文本的智能语音阅读器，同时旨在为视障群体提供更便捷的信息获取方式。

## 技术栈
- 前端：React + TypeScript
- 样式：Tailwind CSS 
- 语音合成（TTS）：Web Speech API 
- 部署：Vercel （暂定）

## 功能简介
- 朗读聊天记录
- 可选择不同 AI 语音
- 可调节语速与音调
- 智能语音助手（可选）

## 安装与运行（开发阶段）
1. 克隆项目

    ```bash
    git clone https://github.com/moeyue23/QReader
    ```

2. 安装依赖：

   ```bash
   pnpm install
   ```
3. 启动：

   ```bash
   pnpm run dev
   ```