/**
 * CopilotKit-Wrap Demo - 根布局
 */

import { CopilotKit } from "@copilotkit/react-core/v2";
import "@copilotkit/react-core/v2/styles.css";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        {/* 
          runtimeUrl 必须与 route.ts 的 endpoint 路径对应
          例如：endpoint="/api/copilotkit" → runtimeUrl="/api/copilotkit"
        */}
        <CopilotKit runtimeUrl="/api/copilotkit">
          {children}
        </CopilotKit>
      </body>
    </html>
  );
}
