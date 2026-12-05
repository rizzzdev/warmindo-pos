function computeStockStatus(currentStock, minimumStockThreshold) {
  if (currentStock <= 0) {
    return "out_of_stock";
  }
  if (currentStock <= minimumStockThreshold) {
    return "low";
  }
  return "safe";
}

export { computeStockStatus as c };
//# sourceMappingURL=ingredient.domain-BqtC3Vp8.js.map
