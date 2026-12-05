class ToastStore {
  message = "Aksi berhasil dijalankan";
  icon = "check_circle";
  type = "success";
  visible = false;
  timer = null;
  show(message, icon = "check_circle", type = "success", durationMs = 2400) {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.message = message;
    this.icon = icon;
    this.type = type;
    this.visible = true;
    this.timer = setTimeout(
      () => {
        this.visible = false;
      },
      durationMs
    );
  }
  success(message, icon = "check_circle") {
    this.show(message, icon, "success");
  }
  error(message, icon = "error") {
    this.show(message, icon, "error", 3e3);
  }
  info(message, icon = "info") {
    this.show(message, icon, "info");
  }
  hide() {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.visible = false;
  }
}
const toastStore = new ToastStore();

export { toastStore as t };
//# sourceMappingURL=toast.store.svelte-BMol59kN.js.map
