function formatRupiah(amount) {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return `Rp ${safeAmount.toLocaleString("id-ID")}`;
}
export {
  formatRupiah as f
};
