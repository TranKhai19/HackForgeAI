import React, { Suspense } from "react";
import { WorkspaceShell } from "@/components/workspace/WorkspaceShell";

export default function WorkspacePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center text-sm text-ink-muted">
          Đang khởi tạo HackForge Workspace...
        </div>
      }
    >
      <WorkspaceShell />
    </Suspense>
  );
}
