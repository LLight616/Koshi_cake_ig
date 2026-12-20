import { Check, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { BAKERY_INFO } from '../data/menu';
import { CartItem, CompletedOrder } from '../types/bakery';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [fulfillment, setFulfillment] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'fonepay'>('cod');
  const [notes, setNotes] = useState('');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= BAKERY_INFO.freeDeliveryThreshold;
  const deliveryFee =
    fulfillment === 'pickup' || items.length === 0 || qualifiesFreeDelivery
      ? 0
      : BAKERY_INFO.deliveryFee;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, BAKERY_INFO.freeDeliveryThreshold - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / BAKERY_INFO.freeDeliveryThreshold) * 100));

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    if (fulfillment === 'delivery' && !address.trim()) return;

    const orderNum = `KB-${Math.floor(1000 + Math.random() * 9000)}`;
    const order: CompletedOrder = {
      orderId: orderNum,
      customerName: customerName.trim(),
      phone: phone.trim(),
      fulfillment,
      address: fulfillment === 'delivery' ? address.trim() : `Pickup at ${BAKERY_INFO.address}`,
      paymentMethod,
      notes: notes.trim(),
      items: [...items],
      subtotal,
      deliveryFee,
      total,
      createdAt: new Date().toLocaleString(),
    };

    setCompletedOrder(order);
    onClearCart();
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setCompletedOrder(null);
    }
    onClose();
  };

  const buildWhatsappMessage = (order: CompletedOrder) => {
    const lines = order.items.map(
      (i) =>
        `• ${i.name}${i.variantLabel ? ` (${i.variantLabel})` : ''} × ${i.quantity} = NPR ${(
          i.unitPrice * i.quantity
        ).toLocaleString()}`
    );
    return [
      `New Order — ${BAKERY_INFO.name}`,
      `Order ID: ${order.orderId}`,
      `Name: ${order.customerName}`,
      `Phone: ${order.phone}`,
      `Type: ${order.fulfillment === 'delivery' ? 'Local Delivery' : 'Store Pickup'}`,
      `Address: ${order.address}`,
      `Payment: ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'QR Payment (Scanned)'}`,
      '',
      'Items:',
      ...lines,
      '',
      `Subtotal: NPR ${order.subtotal.toLocaleString()}`,
      `Delivery: NPR ${order.deliveryFee.toLocaleString()}`,
      `Total: NPR ${order.total.toLocaleString()}`,
      order.notes ? `Notes: ${order.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag drawer"
    >
      <button
        type="button"
        onClick={handleClose}
        className="fixed inset-0 bg-[#1B2216]/45 backdrop-blur-[1px]"
        aria-label="Close order bag"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F6F1E4] shadow-2xl dark:bg-[#1A2216]">
        <div className="flex items-center justify-between border-b border-[#E4DCC8] px-6 py-4 dark:border-[#2C3626]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#2D5016] dark:text-[#EFD050]" aria-hidden="true" />
            <h2 className="font-display text-lg font-medium text-[#241C14] dark:text-[#F6F1E6]">
              {step === 'bag' && 'Your Order Bag'}
              {step === 'checkout' && 'Delivery & Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#6C5E4E] hover:bg-[#EAE2D0] dark:text-[#C5BBA8] dark:hover:bg-[#263120]"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag className="h-10 w-10 text-[#C9C1AD] dark:text-[#3A4732]" aria-hidden="true" />
                  <p className="font-display mt-4 text-xl text-[#241C14] dark:text-[#F6F1E6]">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs text-sm text-[#6C5E4E] dark:text-[#B9B09E]">
                    Add cakes, pastries, breads, momo, pizza, noodles, or coffee to start an order.
                  </p>
                  <button
                    type="button"
                    onClick={handleClose}
                    className="mt-6 inline-flex h-10 items-center rounded-full bg-[#2D5016] px-6 text-sm font-semibold text-white hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13]"
                  >
                    Explore the Menu
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-5 rounded-xl bg-[#EAE3D1] p-3.5 dark:bg-[#232E1D]">
                    <p className="text-xs font-medium text-[#524637] dark:text-[#C9C1AE]">
                      {qualifiesFreeDelivery ? (
                        <span className="font-semibold text-[#2D5016] dark:text-[#EFD050]">
                          Your order qualifies for free delivery in Madhyapur Thimi.
                        </span>
                      ) : (
                        <>
                          Add{' '}
                          <span className="tabular-nums font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                            NPR {remainingForFree.toLocaleString()}
                          </span>{' '}
                          more for free local delivery
                        </>
                      )}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#D7CEBA] dark:bg-[#324029]">
                      <div
                        className="h-full rounded-full bg-[#2D5016] transition-all duration-300 dark:bg-[#EFD050]"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  <ul className="divide-y divide-[#E4DCC8] dark:divide-[#2C3626]">
                    {items.map((item) => (
                      <li key={item.key} className="flex gap-3.5 py-4">
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-16 w-16 shrink-0 rounded-xl object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#DFE5D1] text-[10px] font-semibold uppercase text-[#2D5016] dark:bg-[#2A3921] dark:text-[#EFD050]">
                            {item.category}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="truncate font-display text-sm font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                              {item.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              className="text-[#857867] hover:text-[#C93B4B]"
                              aria-label={`Remove ${item.name}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {item.variantLabel && (
                            <p className="mt-0.5 text-xs text-[#6C5E4E] dark:text-[#B9B09E]">
                              {item.variantLabel}
                            </p>
                          )}

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#D4CCB8] bg-white/80 dark:border-[#34422C] dark:bg-[#212B1C]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                className="flex h-7 w-7 items-center justify-center text-[#241C14] dark:text-[#F6F1E6]"
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                className="flex h-7 w-7 items-center justify-center text-[#241C14] dark:text-[#F6F1E6]"
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="tabular-nums text-sm font-bold text-[#2D5016] dark:text-[#EFD050]">
                              NPR {(item.unitPrice * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <p className="text-xs font-medium text-[#6C5E4E] dark:text-[#C5BBA8]">Fulfillment method</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`h-10 rounded-full border text-xs font-semibold transition-colors ${
                      fulfillment === 'delivery'
                        ? 'border-[#2D5016] bg-[#2D5016] text-white dark:border-[#EFD050] dark:bg-[#EFD050] dark:text-[#1D2A13]'
                        : 'border-[#D4CCB8] bg-white/80 text-[#241C14] dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]'
                    }`}
                  >
                    Local Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`h-10 rounded-full border text-xs font-semibold transition-colors ${
                      fulfillment === 'pickup'
                        ? 'border-[#2D5016] bg-[#2D5016] text-white dark:border-[#EFD050] dark:bg-[#EFD050] dark:text-[#1D2A13]'
                        : 'border-[#D4CCB8] bg-white/80 text-[#241C14] dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]'
                    }`}
                  >
                    Store Pickup
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="checkout-name" className="block text-xs font-medium text-[#524637] dark:text-[#C5BBA8]">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1.5 h-10 w-full rounded-xl border border-[#D4CCB8] bg-white px-3 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-xs font-medium text-[#524637] dark:text-[#C5BBA8]">
                  Mobile number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98XXXXXXXX"
                  className="tabular-nums mt-1.5 h-10 w-full rounded-xl border border-[#D4CCB8] bg-white px-3 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]"
                />
              </div>

              {fulfillment === 'delivery' ? (
                <div>
                  <label htmlFor="checkout-address" className="block text-xs font-medium text-[#524637] dark:text-[#C5BBA8]">
                    Delivery address (Thimi / Bhaktapur)
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street, tole, or nearby landmark"
                    className="mt-1.5 h-10 w-full rounded-xl border border-[#D4CCB8] bg-white px-3 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]"
                  />
                </div>
              ) : (
                <div className="rounded-xl bg-[#EAE3D1] p-3 text-xs leading-relaxed text-[#524637] dark:bg-[#232E1D] dark:text-[#C9C1AE]">
                  Pickup location: <span className="font-semibold text-[#241C14] dark:text-[#F6F1E6]">{BAKERY_INFO.address}</span>.
                </div>
              )}

              <div>
                <p className="text-xs font-medium text-[#524637] dark:text-[#C5BBA8]">Payment method</p>
                <div className="mt-2 space-y-2">
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#D4CCB8] bg-white px-3 py-2.5 text-sm text-[#241C14] dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="accent-[#2D5016]"
                    />
                    <span>Cash on Delivery / Pay at Counter</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#D4CCB8] bg-white px-3 py-2.5 text-sm text-[#241C14] dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'fonepay'}
                      onChange={() => setPaymentMethod('fonepay')}
                      className="accent-[#2D5016]"
                    />
                    <span>Scan QR Code</span>
                  </label>
                </div>

                {paymentMethod === 'fonepay' && (
                  <div className="mt-3 flex flex-col items-center rounded-xl border border-[#E4DCC8] bg-white p-4 text-center">
                    <img
                      src={BAKERY_INFO.qrCode}
                      alt="Koshili Bakery QR code"
                      className="h-36 w-36 object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <p className="mt-2 text-xs text-[#6C5E4E]">
                      Scan this QR to complete payment or support Koshili Bakery
                    </p>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="checkout-notes" className="block text-xs font-medium text-[#524637] dark:text-[#C5BBA8]">
                  Cake message or spice notes (optional)
                </label>
                <textarea
                  id="checkout-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g. Happy Birthday message, extra spicy achar..."
                  className="mt-1.5 w-full rounded-xl border border-[#D4CCB8] bg-white p-3 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]"
                />
              </div>
            </form>
          )}

          {step === 'confirmed' && completedOrder && (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#DFE5D1] p-5 dark:bg-[#24321D]">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#2D5016] dark:text-[#EFD050]">
                  <Check className="h-4 w-4" aria-hidden="true" />
                  <span>Order {completedOrder.orderId} prepared</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#3E392E] dark:text-[#D5CEBE]">
                  Thank you, {completedOrder.customerName}. Send this receipt via WhatsApp to{' '}
                  <span className="tabular-nums font-semibold">{BAKERY_INFO.phone}</span> so our kitchen starts right away.
                </p>
              </div>

              <ul className="divide-y divide-[#E4DCC8] text-sm dark:divide-[#2C3626]">
                {completedOrder.items.map((item) => (
                  <li key={item.key} className="flex justify-between py-2.5">
                    <span className="text-[#524637] dark:text-[#C9C1AE]">
                      {item.name}
                      {item.variantLabel ? ` (${item.variantLabel})` : ''} × {item.quantity}
                    </span>
                    <span className="tabular-nums font-semibold text-[#241C14] dark:text-[#F6F1E6]">
                      NPR {(item.unitPrice * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-between border-t border-[#2D5016] pt-3 text-base font-bold text-[#2D5016] dark:border-[#EFD050] dark:text-[#EFD050]">
                <span>Total</span>
                <span className="tabular-nums">NPR {completedOrder.total.toLocaleString()}</span>
              </div>

              <a
                href={`https://wa.me/977${BAKERY_INFO.phone}?text=${encodeURIComponent(
                  buildWhatsappMessage(completedOrder)
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#2D5016] px-5 text-sm font-semibold text-white hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send Order on WhatsApp ({BAKERY_INFO.phone})</span>
              </a>
            </div>
          )}
        </div>

        {step !== 'confirmed' && items.length > 0 && (
          <div className="border-t border-[#E4DCC8] bg-[#F6F1E4] px-6 py-4 dark:border-[#2C3626] dark:bg-[#1A2216]">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6C5E4E] dark:text-[#C5BBA8]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#241C14] dark:text-[#F6F1E6]">
                  NPR {subtotal.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-[#6C5E4E] dark:text-[#C5BBA8]">
                <span>Delivery</span>
                <span className="tabular-nums text-[#241C14] dark:text-[#F6F1E6]">
                  {deliveryFee === 0 ? 'Free' : `NPR ${deliveryFee.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E4DCC8] pt-2 text-base font-bold text-[#2D5016] dark:border-[#2C3626] dark:text-[#EFD050]">
                <span>Total</span>
                <span className="tabular-nums">NPR {total.toLocaleString()}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2D5016] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13]"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="mt-4 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-[#D4CCB8] bg-white px-5 text-sm font-semibold text-[#241C14] dark:border-[#34422C] dark:bg-[#212B1C] dark:text-[#F4EFE6]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-[#2D5016] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#223E10] dark:bg-[#EFD050] dark:text-[#1D2A13]"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
