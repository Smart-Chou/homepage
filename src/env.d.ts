/// <reference types="astro/client" />

interface Window {
  MSInputMethodContext?: unknown;
  __STATE__: {
    imgLoadStatus: boolean;
    backgroundShow: boolean;
  };
  notify(eventName: string, detail?: unknown): void;
  showToast(msg: string | { message?: string; duration?: number }, duration?: number): void;
}

interface Document {
  documentMode?: number;
}
