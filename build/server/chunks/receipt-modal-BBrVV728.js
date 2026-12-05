import { p as prevent_snippet_stringification, F as FILENAME } from './index.js-CqOAbHPq.js';
import { v as validate_snippet_args, p as push_element, a as pop_element } from './dev-JjV5T70m.js';
import { M as Modal } from './modal-C3C2HU5l.js';
import { B as Button } from './button-DpViPgLF.js';
import { T as Thermal_receipt } from './thermal-receipt-CBd35vwx.js';
import { p as posDb } from './pos-db.svelte-Bd6WnviW.js';
import { t as toastStore } from './toast.store.svelte-BMol59kN.js';
import { a as authStore } from './auth.store.svelte-BrWShx9m.js';

class PosStore {
  cart = [];
  selectedCustomerId = "GUEST";
  activeCategory = "all";
  searchQuery = "";
  selectedPaymentMethod = "Tunai";
  // Modals state
  toppingModalOpen = false;
  activeCustomizingItem = null;
  checkoutModalOpen = false;
  receiptModalOpen = false;
  lastTransaction = null;
  lastGivenAmount = 0;
  lastChangeAmount = 0;
  // Subtotal computation
  get subtotal() {
    return this.cart.reduce((sumTotal, item) => sumTotal + item.unitPrice * item.qty, 0);
  }
  // Selected customer
  get selectedCustomer() {
    if (this.selectedCustomerId === "GUEST") return null;
    return posDb.customers.find((customer) => customer.id === this.selectedCustomerId) || null;
  }
  // Selected customer's loyalty tier
  get selectedCustomerTier() {
    const customer = this.selectedCustomer;
    if (!customer) return null;
    return posDb.loyaltyTiers.find((tier) => tier.id === customer.tierId) || posDb.loyaltyTiers[0] || null;
  }
  // Discount computation
  get discountAmount() {
    const tier = this.selectedCustomerTier;
    if (tier && tier.discount > 0) {
      return Math.round(this.subtotal * (tier.discount / 100));
    }
    return 0;
  }
  // Final Total
  get finalTotal() {
    return Math.max(0, this.subtotal - this.discountAmount);
  }
  // Filtered menus
  get filteredMenus() {
    const query = this.searchQuery.toLowerCase().trim();
    return posDb.menus.filter((item) => {
      const matchCat = this.activeCategory === "all" || item.category === this.activeCategory;
      const matchQuery = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });
  }
  handleItemClick(item) {
    if (item.status === "sold_out") return;
    if (item.category === "mie" || item.category === "nasi") {
      this.openToppingModal(item);
    } else {
      this.addSimpleItem(item);
    }
  }
  addSimpleItem(item) {
    const existing = this.cart.find((cartItem) => cartItem.itemId === item.id && !cartItem.customized);
    if (existing) {
      existing.qty++;
    } else {
      this.cart.push({
        cartId: Date.now() + Math.random(),
        itemId: item.id,
        name: item.name,
        basePrice: item.price,
        unitPrice: item.price,
        qty: 1,
        customized: false,
        toppings: [],
        spiceLevel: "",
        note: "",
        stockDeductions: item.stockBahan || []
      });
    }
    toastStore.success(`${item.name} ditambahkan`);
  }
  openToppingModal(item) {
    this.activeCustomizingItem = item;
    this.toppingModalOpen = true;
  }
  closeToppingModal() {
    this.toppingModalOpen = false;
    this.activeCustomizingItem = null;
  }
  confirmCustomizedItem(spiceLevel, toppings, note) {
    if (!this.activeCustomizingItem) return;
    const extraPrice = toppings.reduce((sumTotal, topping) => sumTotal + topping.price, 0);
    const extraDeductions = toppings.map((topping) => ({ name: topping.stockName, qty: topping.qty }));
    this.cart.push({
      cartId: Date.now() + Math.random(),
      itemId: this.activeCustomizingItem.id,
      name: this.activeCustomizingItem.name,
      basePrice: this.activeCustomizingItem.price,
      unitPrice: this.activeCustomizingItem.price + extraPrice,
      qty: 1,
      customized: true,
      toppings: toppings.map((topping) => topping.name),
      spiceLevel,
      note: note.trim(),
      stockDeductions: this.activeCustomizingItem.stockBahan || [],
      extraDeductions
    });
    toastStore.success(`${this.activeCustomizingItem.name} ditambahkan`);
    this.closeToppingModal();
  }
  changeQty(cartId, delta) {
    const item = this.cart.find((cartItem) => cartItem.cartId === cartId);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        this.cart = this.cart.filter((cartItem) => cartItem.cartId !== cartId);
      }
    }
  }
  clearCart() {
    this.cart = [];
  }
  openCheckoutModal() {
    if (this.cart.length === 0) return;
    this.selectedPaymentMethod = "Tunai";
    this.checkoutModalOpen = true;
  }
  closeCheckoutModal() {
    this.checkoutModalOpen = false;
  }
  handleQuickTender(amountType) {
    if (this.cart.length === 0) {
      toastStore.error("Keranjang masih kosong!");
      return;
    }
    const finalAmount = this.finalTotal;
    let given = finalAmount;
    if (amountType !== "exact") {
      given = amountType;
      if (given < finalAmount) {
        toastStore.error(`Nominal Rp ${given.toLocaleString("id-ID")} kurang dari total tagihan!`);
        return;
      }
    }
    this.selectedPaymentMethod = "Tunai";
    this.processPayment(finalAmount, given, given - finalAmount);
  }
  processPayment(finalTotal, given, change) {
    const currentUser = authStore.currentUser || { id: "U02", name: "Kasir", shift: "Shift 1" };
    const now = /* @__PURE__ */ new Date();
    const timeFormatted = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    const customerObj = this.selectedCustomer;
    const orderPayload = {
      cashierId: currentUser.id,
      cashierName: currentUser.name ?? "Kasir",
      shift: "morning",
      // will map from currentUser.shift when fully migrated
      customerId: customerObj?.id ?? null,
      customerName: customerObj?.name ?? null,
      subtotalAmount: this.subtotal,
      discountAmount: this.discountAmount,
      taxAmount: 0,
      totalAmount: finalTotal,
      paidAmount: given,
      changeAmount: change,
      paymentMethod: this.selectedPaymentMethod === "QRIS" ? "qris" : this.selectedPaymentMethod === "Transfer" ? "bank_transfer" : "cash",
      orderNotes: null,
      items: this.cart.map((cartItem) => ({
        menuItemId: cartItem.itemId,
        menuItemName: cartItem.name,
        unitPrice: cartItem.unitPrice,
        quantity: cartItem.qty,
        subtotal: cartItem.unitPrice * cartItem.qty,
        notes: cartItem.note || null
      }))
    };
    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload)
    }).then(async (res) => {
      if (!res.ok) {
        const err = await res.json();
        console.error("[pos] Order API error", err);
        toastStore.error("Gagal menyimpan transaksi ke server");
        return;
      }
      const order = await res.json();
      const newInvoice2 = order.invoiceNumber;
      await fetch("/api/kds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoice: newInvoice2,
          customerName: customerObj?.name ?? "Pelanggan POS",
          orderTime: timeFormatted,
          items: this.cart.map((cartItem) => ({
            name: cartItem.name,
            qty: cartItem.qty,
            spiceLevel: cartItem.spiceLevel || "",
            toppings: cartItem.toppings || [],
            note: cartItem.note || ""
          }))
        })
      });
      await Promise.allSettled([
        posDb.refreshInventory(),
        posDb.refreshTransactions(),
        posDb.refreshCashflow(),
        posDb.refreshKitchenQueue()
      ]);
      toastStore.success(`Transaksi ${newInvoice2} Berhasil & Dikirim ke KDS!`);
    }).catch((err) => {
      console.error("[pos] Network error during payment", err);
      toastStore.error("Gagal menghubungi server, coba lagi.");
    });
    const newInvoice = `WM-${String(Date.now()).slice(-6)}`;
    const itemsSummary = this.cart.map((cartItem) => `${cartItem.qty}x ${cartItem.name}`).join(", ");
    const newTx = {
      invoice: newInvoice,
      time: timeFormatted,
      customerName: customerObj ? customerObj.name : "Umum",
      items: itemsSummary,
      method: this.selectedPaymentMethod,
      total: finalTotal,
      cashierId: currentUser.id,
      cashierName: currentUser.name ?? "Kasir",
      shift: currentUser.shift
    };
    this.lastTransaction = newTx;
    this.lastGivenAmount = given;
    this.lastChangeAmount = change;
    this.checkoutModalOpen = false;
    this.receiptModalOpen = true;
    this.cart = [];
  }
  closeReceiptModal() {
    this.receiptModalOpen = false;
    this.lastTransaction = null;
  }
}
const posStore = new PosStore();
Receipt_modal[FILENAME] = "src/lib/features/pos/components/receipt-modal.svelte";
function Receipt_modal($$renderer, $$props) {
  $$renderer.component(
    ($$renderer2) => {
      function handlePrint() {
        if (typeof window !== "undefined") {
          window.print();
        }
      }
      {
        let footer = function($$renderer3) {
          validate_snippet_args($$renderer3);
          $$renderer3.push(`<div class="flex items-center gap-2">`);
          push_element($$renderer3, "div", 30, 4);
          Button($$renderer3, {
            variant: "slate",
            size: "sm",
            icon: "print",
            class: "flex-1 py-2 font-bold",
            onclick: handlePrint,
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->Cetak Struk`);
            })
          });
          $$renderer3.push(`<!----> `);
          Button($$renderer3, {
            variant: "red",
            size: "sm",
            icon: "check",
            class: "flex-1 py-2 font-bold shadow-card",
            onclick: () => posStore.closeReceiptModal(),
            children: prevent_snippet_stringification(($$renderer4) => {
              $$renderer4.push(`<!---->Nota Baru`);
            })
          });
          $$renderer3.push(`<!----></div>`);
          pop_element();
        };
        prevent_snippet_stringification(footer);
        Modal($$renderer2, {
          open: posStore.receiptModalOpen,
          title: "Preview Struk Thermal",
          icon: "receipt",
          onclose: () => posStore.closeReceiptModal(),
          maxWidth: "max-w-xs",
          footer,
          children: prevent_snippet_stringification(($$renderer3) => {
            Thermal_receipt($$renderer3, {
              storeProfile: posDb.storeProfile,
              transaction: posStore.lastTransaction,
              givenAmount: posStore.lastGivenAmount,
              changeAmount: posStore.lastChangeAmount
            });
          })
        });
      }
    },
    Receipt_modal
  );
}
Receipt_modal.render = function() {
  throw new Error("Component.render(...) is no longer valid in Svelte 5. See https://svelte.dev/docs/svelte/v5-migration-guide#Components-are-no-longer-classes for more information");
};

export { Receipt_modal as R, posStore as p };
//# sourceMappingURL=receipt-modal-BBrVV728.js.map
