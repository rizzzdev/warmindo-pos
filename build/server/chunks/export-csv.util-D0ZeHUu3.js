function downloadCsv(content, fileName) {
  if (typeof window === "undefined") return;
  const file = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  URL.revokeObjectURL(url);
}

export { downloadCsv as d };
//# sourceMappingURL=export-csv.util-D0ZeHUu3.js.map
