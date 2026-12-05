import { posDb } from '$lib/features/pos-db.svelte';
import type { CartItem, MenuItem, PaymentMethod, CustomerMember, LoyaltyTier, TransactionRecord } from '$lib/features/pos-db.types';
import { authStore, toastStore } from '$lib/shared/stores';

class PosStore {
  cart = $state<CartItem[]>([]);
  selectedCustomerId = $state<string>('GUEST');
  activeCategory = $state<string>('all');
  searchQuery = $state<string>('');
  selectedPaymentMethod = $state<PaymentMethod>('Tunai');

  // Modals state
  toppingModalOpen = $state<boolean>(false);
  activeCustomizingItem = $state<MenuItem | null>(null);

  checkoutModalOpen = $state<boolean>(false);
  receiptModalOpen = $state<boolean>(false);
  lastTransaction = $state<TransactionRecord | null>(null);
  lastGivenAmount = $state<number>(0);
  lastChangeAmount = $state<number>(0);

  // Subtotal computation
  get subtotal(): number {
    return this.cart.reduce((sumTotal, item) => sumTotal + (item.unitPrice * item.qty), 0);
  }

  // Selected customer
  get selectedCustomer(): CustomerMember | null {
    if (this.selectedCustomerId === 'GUEST') return null;
    return posDb.customers.find(customer => customer.id === this.selectedCustomerId) || null;
  }

  // Selected customer's loyalty tier
  get selectedCustomerTier(): LoyaltyTier | null {
    const customer = this.selectedCustomer;
    if (!customer) return null;
    return posDb.loyaltyTiers.find(tier => tier.id === customer.tierId) || posDb.loyaltyTiers[0] || null;
  }

  // Discount computation
  get discountAmount(): number {
    const tier = this.selectedCustomerTier;
    if (tier && tier.discount > 0) {
      return Math.round(this.subtotal * (tier.discount / 100));
    }
    return 0;
  }

  // Final Total
  get finalTotal(): number {
    return Math.max(0, this.subtotal - this.discountAmount);
  }

  // Filtered menus
  get filteredMenus(): MenuItem[] {
    const query = this.searchQuery.toLowerCase().trim();
    return posDb.menus.filter(item => {
      const matchCat = this.activeCategory === 'all' || item.category === this.activeCategory;
      const matchQuery = item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query);
      return matchCat && matchQuery;
    });
  }

  handleItemClick(item: MenuItem): void {
    if (item.status === 'sold_out') return;
    if (item.category === 'mie' || item.category === 'nasi') {
      this.openToppingModal(item);
    } else {
      this.addSimpleItem(item);
    }
  }

  addSimpleItem(item: MenuItem): void {
    const existing = this.cart.find(cartItem => cartItem.itemId === item.id && !cartItem.customized);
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
        spiceLevel: '',
        note: '',
        stockDeductions: item.stockBahan || []
      });
    }
    toastStore.success(`${item.name} ditambahkan`);
  }

  openToppingModal(item: MenuItem): void {
    this.activeCustomizingItem = item;
    this.toppingModalOpen = true;
  }

  closeToppingModal(): void {
    this.toppingModalOpen = false;
    this.activeCustomizingItem = null;
  }

  confirmCustomizedItem(
    spiceLevel: string,
    toppings: { name: string; price: number; stockName: string; qty: number }[],
    note: string
  ): void {
    if (!this.activeCustomizingItem) return;

    const extraPrice = toppings.reduce((sumTotal, topping) => sumTotal + topping.price, 0);
    const extraDeductions = toppings.map(topping => ({ name: topping.stockName, qty: topping.qty }));

    this.cart.push({
      cartId: Date.now() + Math.random(),
      itemId: this.activeCustomizingItem.id,
      name: this.activeCustomizingItem.name,
      basePrice: this.activeCustomizingItem.price,
      unitPrice: this.activeCustomizingItem.price + extraPrice,
      qty: 1,
      customized: true,
      toppings: toppings.map(topping => topping.name),
      spiceLevel,
      note: note.trim(),
      stockDeductions: this.activeCustomizingItem.stockBahan || [],
      extraDeductions
    });

    toastStore.success(`${this.activeCustomizingItem.name} ditambahkan`);
    this.closeToppingModal();
  }

  changeQty(cartId: number, delta: number): void {
    const item = this.cart.find(cartItem => cartItem.cartId === cartId);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        this.cart = this.cart.filter(cartItem => cartItem.cartId !== cartId);
      }
    }
  }

  clearCart(): void {
    this.cart = [];
  }

  openCheckoutModal(): void {
    if (this.cart.length === 0) return;
    this.selectedPaymentMethod = 'Tunai';
    this.checkoutModalOpen = true;
  }

  closeCheckoutModal(): void {
    this.checkoutModalOpen = false;
  }

  handleQuickTender(amountType: 'exact' | number): void {
    if (this.cart.length === 0) {
      toastStore.error('Keranjang masih kosong!');
      return;
    }

    const finalAmount = this.finalTotal;
    let given = finalAmount;

    if (amountType !== 'exact') {
      given = amountType;
      if (given < finalAmount) {
        toastStore.error(`Nominal Rp ${given.toLocaleString('id-ID')} kurang dari total tagihan!`);
        return;
      }
    }

    this.selectedPaymentMethod = 'Tunai';
    this.processPayment(finalAmount, given, given - finalAmount);
  }

  processPayment(finalTotal: number, given: number, change: number): void {
    const currentUser = authStore.currentUser || {
      id: 'U02',
      name: 'Kasir',
      shift: 'Shift 1'
    };

    const now = new Date();
    const timeFormatted = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const customerObj = this.selectedCustomer;

    // Build order payload for API
    const orderPayload = {
      cashierId: currentUser.id,
      cashierName: currentUser.name ?? 'Kasir',
      shift: 'morning', // will map from currentUser.shift when fully migrated
      customerId: customerObj?.id ?? null,
      customerName: customerObj?.name ?? null,
      subtotalAmount: this.subtotal,
      discountAmount: this.discountAmount,
      taxAmount: 0,
      totalAmount: finalTotal,
      paidAmount: given,
      changeAmount: change,
      paymentMethod: this.selectedPaymentMethod === 'QRIS' ? 'qris' : this.selectedPaymentMethod === 'Transfer' ? 'bank_transfer' : 'cash',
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

    // Send to API asynchronously (fire-and-then-refresh pattern)
    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    })
      .then(async (res) => {
        if (!res.ok) {
          const err = await res.json();
          console.error('[pos] Order API error', err);
          toastStore.error('Gagal menyimpan transaksi ke server');
          return;
        }
        const order = await res.json() as Record<string, unknown>;
        const newInvoice = order.invoiceNumber as string;

        // Post KDS ticket
        await fetch('/api/kds', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            invoice: newInvoice,
            customerName: customerObj?.name ?? 'Pelanggan POS',
            orderTime: timeFormatted,
            items: this.cart.map((cartItem) => ({
              name: cartItem.name,
              qty: cartItem.qty,
              spiceLevel: cartItem.spiceLevel || '',
              toppings: cartItem.toppings || [],
              note: cartItem.note || ''
            }))
          })
        });

        // Refresh client-side stores from API
        await Promise.allSettled([
          posDb.refreshInventory(),
          posDb.refreshTransactions(),
          posDb.refreshCashflow(),
          posDb.refreshKitchenQueue()
        ]);

        toastStore.success(`Transaksi ${newInvoice} Berhasil & Dikirim ke KDS!`);
      })
      .catch((err) => {
        console.error('[pos] Network error during payment', err);
        toastStore.error('Gagal menghubungi server, coba lagi.');
      });

    // Immediately build a temporary local transaction record for receipt display
    const newInvoice = `WM-${String(Date.now()).slice(-6)}`;
    const itemsSummary = this.cart.map((cartItem) => `${cartItem.qty}x ${cartItem.name}`).join(', ');
    const newTx: TransactionRecord = {
      invoice: newInvoice,
      time: timeFormatted,
      customerName: customerObj ? customerObj.name : 'Umum',
      items: itemsSummary,
      method: this.selectedPaymentMethod,
      total: finalTotal,
      cashierId: currentUser.id,
      cashierName: currentUser.name ?? 'Kasir',
      shift: currentUser.shift
    };

    // Open receipt immediately with local data; actual data will refresh in background
    this.lastTransaction = newTx;
    this.lastGivenAmount = given;
    this.lastChangeAmount = change;
    this.checkoutModalOpen = false;
    this.receiptModalOpen = true;
    this.cart = [];
  }

  closeReceiptModal(): void {
    this.receiptModalOpen = false;
    this.lastTransaction = null;
  }
}

export const posStore = new PosStore();



