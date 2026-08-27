import { reactive } from "vue";

export type ToastType = "success" | "error";

export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

const TOAST_DURATION_MS = 4000;

const toasts = reactive<Toast[]>([]);
let nextId = 1;

function remove(id: number) {
  const index = toasts.findIndex((toast) => toast.id === id);
  if (index !== -1) {
    toasts.splice(index, 1);
  }
}

function push(type: ToastType, message: string) {
  const id = nextId++;
  toasts.push({ id, type, message });
  setTimeout(() => remove(id), TOAST_DURATION_MS);
}

export function useToast() {
  return {
    toasts,
    success: (message: string) => push("success", message),
    error: (message: string) => push("error", message),
    remove,
  };
}
