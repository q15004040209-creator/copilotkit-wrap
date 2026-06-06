/**
 * CopilotKit-Wrap Demo - 主页面
 */

import { CopilotSidebar } from "@copilotkit/react-core/v2";
import { CopilotPopup } from "@copilotkit/react-ui";

export default function Home() {
  return (
    <main style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
        🤖 CopilotKit 演示应用
      </h1>

      <p style={{ color: "#666", marginBottom: "2rem" }}>
        基于 CopilotKit 构建的 AI 助手，支持多 Agent 路由、自定义工具调用、
        多模型切换。试试向助手提问！
      </p>

      {/* 方式1：侧边栏模式（推荐） */}
      <CopilotSidebar
        labels={{
          placeholder: "问我任何问题...",
          initial: "你好！我是你的 AI 助手，可以帮你：\n• 回答问题\n• 搜索文档\n• 分析数据\n• 写代码",
        }}
      />

      {/* 方式2：弹窗模式（适合移动端） */}
      {/* <CopilotPopup 
        instructions="你是一个友好的中文助手，用简洁的口吻回答问题。"
        defaultVelocity={5}
      /> */}
    </main>
  );
}
