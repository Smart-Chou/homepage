import { useEffect } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

type ToastInput = string | { message?: string; duration?: number };

/**
 * 把现有的 window.showToast(...) 桥接到 sonner。
 * React 水合完成前，页面使用 index.astro 里的轻量兜底实现。
 */
export default function ToastBridge() {
  useEffect(() => {
    const fallback = window.showToast;

    window.showToast = (input: ToastInput, duration?: number) => {
      const message = typeof input === "string" ? input : (input?.message ?? "");
      if (!message) return;

      const ms =
        duration ??
        (typeof input === "object" ? input?.duration : undefined) ??
        3000;

      toast.custom(
        () => (
          <div
            className="glass-popover rounded-full px-6 py-2.5 text-center text-[14px] text-white"
            dangerouslySetInnerHTML={{ __html: message }}
          />
        ),
        { duration: ms },
      );
    };

    return () => {
      window.showToast = fallback;
    };
  }, []);

  return <Toaster position="top-center" theme="dark" />;
}
