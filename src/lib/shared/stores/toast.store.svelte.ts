class ToastStore {
  message = $state<string>('Aksi berhasil dijalankan');
  icon = $state<string>('check_circle');
  type = $state<'success' | 'error' | 'info'>('success');
  visible = $state<boolean>(false);
  private timer: ReturnType<typeof setTimeout> | null = null;

  show(
    message: string,
    icon: string = 'check_circle',
    type: 'success' | 'error' | 'info' = 'success',
    durationMs: number = 2400
  ): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.message = message;
    this.icon = icon;
    this.type = type;
    this.visible = true;

    this.timer = setTimeout(() => {
      this.visible = false;
    }, durationMs);
  }

  success(message: string, icon: string = 'check_circle'): void {
    this.show(message, icon, 'success');
  }

  error(message: string, icon: string = 'error'): void {
    this.show(message, icon, 'error', 3000);
  }

  info(message: string, icon: string = 'info'): void {
    this.show(message, icon, 'info');
  }

  hide(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.visible = false;
  }
}

export const toastStore = new ToastStore();
