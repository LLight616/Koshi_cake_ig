import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  Copy,
  ImagePlus,
  MessageCircle,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { ChangeEvent, useMemo, useState } from 'react';
import { BAKERY_INFO } from '../data/menu';
import { ProductItem, ProductVariant } from '../types/bakery';
import { CakePreviewStage } from './CakePreviewStage';
import { WavyUnderline } from './WavyUnderline';

interface CustomizeCakePageProps {
  onBack: () => void;
  onAddCustomToBag: (item: ProductItem, variant: ProductVariant, openDrawer: boolean) => void;
}

interface FlavorOption {
  id: string;
  name: string;
  pricePerLb: number;
  frostingHex: string;
  image: string;
}

const FLAVORS: FlavorOption[] = [
  {
    id: 'cherry-cream',
    name: 'Cherry Cream',
    pricePerLb: 950,
    frostingHex: '#F5CBD2',
    image: '/src/assets/images/spotlight_cherry_cake_1797765597547.jpg',
  },
  {
    id: 'double-chocolate',
    name: 'Double Chocolate',
    pricePerLb: 950,
    frostingHex: '#4E3124',
    image: '/src/assets/images/collection_double_choco_cake_1797765596782.jpg',
  },
  {
    id: 'black-forest',
    name: 'Black Forest',
    pricePerLb: 850,
    frostingHex: '#F7F1E8',
    image: '/src/assets/images/cake_black_forest_1797767405885.jpg',
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet',
    pricePerLb: 1050,
    frostingHex: '#8C1D2C',
    image: '/src/assets/images/cake_red_velvet_1797767408901.jpg',
  },
  {
    id: 'butterscotch',
    name: 'Butterscotch',
    pricePerLb: 850,
    frostingHex: '#DDA853',
    image: '/src/assets/images/cake_butterscotch_1797767408436.jpg',
  },
  {
    id: 'vanilla-bean',
    name: 'Vanilla Bean',
    pricePerLb: 800,
    frostingHex: '#FAF6EC',
    image: '/src/assets/images/cake_vanilla_bean_1797767407319.jpg',
  },
  {
    id: 'pineapple',
    name: 'Fresh Pineapple',
    pricePerLb: 800,
    frostingHex: '#F7DE7B',
    image: '/src/assets/images/cake_pineapple_fresh_1797767410451.jpg',
  },
  {
    id: 'blueberry',
    name: 'Blueberry Cream',
    pricePerLb: 1000,
    frostingHex: '#B89FD0',
    image: '/src/assets/images/cake_blueberry_cream_1797767409685.jpg',
  },
];

const POUNDS = [
  { value: 1, label: '1 lb', serves: '4–6 people' },
  { value: 1.5, label: '1.5 lb', serves: '6–8 people' },
  { value: 2, label: '2 lb', serves: '8–12 people' },
  { value: 3, label: '3 lb', serves: '14–18 people' },
  { value: 4, label: '4 lb', serves: '20–24 people' },
  { value: 5, label: '5 lb', serves: '26–30 people' },
];

const SHAPES = [
  { id: 'Round', extra: 0 },
  { id: 'Heart', extra: 150 },
  { id: 'Square', extra: 100 },
];

const OCCASIONS = ['Birthday', 'Anniversary', 'Farewell / Office', 'Wedding', 'Other'];

const PICKUP_SLOTS = ['10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM', '6:00 PM', '7:30 PM'];

function getTomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function CustomizeCakePage({ onBack, onAddCustomToBag }: CustomizeCakePageProps) {
  const [occasion, setOccasion] = useState('Birthday');
  const [flavorId, setFlavorId] = useState(FLAVORS[0].id);
  const [pounds, setPounds] = useState(1.5);
  const [shape, setShape] = useState('Round');
  const [eggPreference, setEggPreference] = useState<'With Egg' | 'Eggless'>('With Egg');
  const [cakeMessage, setCakeMessage] = useState('');
  const [pickupDate, setPickupDate] = useState(getTomorrowIso);
  const [pickupTime, setPickupTime] = useState('4:00 PM');
  const [fulfillment, setFulfillment] = useState<'Store Pickup' | 'Local Delivery'>('Store Pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [designNotes, setDesignNotes] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedFlavor = useMemo(
    () => FLAVORS.find((f) => f.id === flavorId) ?? FLAVORS[0],
    [flavorId]
  );

  const selectedShape = useMemo(
    () => SHAPES.find((s) => s.id === shape) ?? SHAPES[0],
    [shape]
  );

  const egglessFee = eggPreference === 'Eggless' ? Math.round(150 * pounds) : 0;
  const basePrice = Math.round(selectedFlavor.pricePerLb * pounds);
  const estimatedTotal = basePrice + selectedShape.extra + egglessFee;

  const formattedDate = useMemo(() => {
    if (!pickupDate) return 'Not selected';
    try {
      return new Date(`${pickupDate}T00:00:00`).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return pickupDate;
    }
  }, [pickupDate]);

  const cleanWhatsappText = useMemo(() => {
    const lines = [
      `🎂 *Custom Cake Order — ${BAKERY_INFO.name}*`,
      `────────────────────`,
      `• *Occasion:* ${occasion}`,
      `• *Flavor:* ${selectedFlavor.name}`,
      `• *Weight:* ${pounds} lb`,
      `• *Shape:* ${shape}`,
      `• *Preference:* ${eggPreference}`,
      `• *Message on Cake:* ${cakeMessage.trim() ? `"${cakeMessage.trim()}"` : 'None'}`,
      `• *Pickup / Delivery:* ${fulfillment}`,
      fulfillment === 'Local Delivery'
        ? `• *Address:* ${deliveryAddress.trim() || 'To be confirmed'}`
        : `• *Location:* ${BAKERY_INFO.address}`,
      `• *Date:* ${formattedDate}`,
      `• *Time:* ${pickupTime}`,
      designNotes.trim() ? `• *Design Notes:* ${designNotes.trim()}` : '',
      referencePreview ? `• *Reference Photo:* Attached below in chat` : '',
      `────────────────────`,
      `• *Customer:* ${customerName.trim() || 'Not entered yet'}`,
      customerPhone.trim() ? `• *Phone:* ${customerPhone.trim()}` : '',
      `• *Estimated Price:* NPR ${estimatedTotal.toLocaleString()}`,
      ``,
      `Please confirm availability. Thank you!`,
    ];
    return lines.filter((line) => line !== '').join('\n');
  }, [
    occasion,
    selectedFlavor.name,
    pounds,
    shape,
    eggPreference,
    cakeMessage,
    fulfillment,
    deliveryAddress,
    formattedDate,
    pickupTime,
    designNotes,
    referencePreview,
    customerName,
    customerPhone,
    estimatedTotal,
  ]);

  const whatsappUrl = `https://wa.me/977${BAKERY_INFO.phone}?text=${encodeURIComponent(
    cleanWhatsappText
  )}`;

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferencePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanWhatsappText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const missingRequired =
    !customerName.trim() ||
    !customerPhone.trim() ||
    (fulfillment === 'Local Delivery' && !deliveryAddress.trim());

  const handleAddToBag = () => {
    const customItem: ProductItem = {
      id: `custom-cake-${selectedFlavor.id}-${pounds}lb-${shape.toLowerCase()}`,
      name: `Custom ${selectedFlavor.name} Cake`,
      category: 'Cakes',
      boardCategory: 'Cakes & Pastries',
      description: `${pounds} lb · ${shape} · ${eggPreference}${
        cakeMessage.trim() ? ` · "${cakeMessage.trim()}"` : ''
      } · ${formattedDate}, ${pickupTime}`,
      price: estimatedTotal,
      image: selectedFlavor.image,
    };
    const variant: ProductVariant = {
      label: `${pounds} lb · ${shape} · ${eggPreference}`,
      price: estimatedTotal,
    };
    onAddCustomToBag(customItem, variant, true);
  };

  return (
    <div className="bg-bakery-doodles min-h-[calc(100vh-4rem)] pb-20 pt-8 lg:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Back Link */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-[#D8D0BD] bg-[#F6F1E4] px-5 text-sm font-medium text-[#241C14] transition-colors hover:border-[#2D5016] hover:text-[#2D5016]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {BAKERY_INFO.name}</span>
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E3E7D8] px-4 py-1.5 text-xs font-semibold text-[#2D5016]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Direct WhatsApp Order Link</span>
          </span>
        </div>

        {/* Page Heading */}
        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[#241C14]">
            Customize Your <span className="text-[#2D5016]">Cake</span>
          </h1>
          <WavyUnderline className="mt-2 h-3 w-48 sm:w-60" />
          <p className="mt-4 text-[15px] leading-relaxed text-[#6C5E4E]">
            Fill in your flavor, pound weight, cake message, and pickup time once — then tap send to deliver clean order details straight to Koshili Bakery on WhatsApp ({BAKERY_INFO.phone}).
          </p>
        </div>

        <div
          className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
        >
          {/* Left Form Column */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Occasion & Flavor */}
            <div className="rounded-3xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-6 shadow-sm sm:p-7">
              <div className="flex items-center justify-between gap-2 border-b border-[#E4DCC8] pb-3">
                <h2 className="font-display text-xl font-medium text-[#241C14]">
                  1. Occasion &amp; Flavor
                </h2>
                <span className="text-xs font-medium text-[#6C5E4E]">Price per lb shown</span>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]">
                  Occasion
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {OCCASIONS.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setOccasion(occ)}
                      className={`h-9 rounded-full px-4 text-xs font-semibold transition-colors ${
                        occasion === occ
                          ? 'bg-[#2D5016] text-white'
                          : 'border border-[#D4CCB8] bg-white/80 text-[#4C4235] hover:border-[#2D5016]'
                      }`}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]">
                  Choose Flavor
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {FLAVORS.map((flavor) => {
                    const isActive = flavor.id === flavorId;
                    return (
                      <button
                        key={flavor.id}
                        type="button"
                        onClick={() => setFlavorId(flavor.id)}
                        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                          isActive
                            ? 'border-[#2D5016] bg-[#2D5016] text-white shadow-sm'
                            : 'border-[#DDD5C1] bg-white/85 text-[#241C14] hover:border-[#2D5016]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-black/15 shadow-inner"
                            style={{ backgroundColor: flavor.frostingHex }}
                            aria-hidden="true"
                          />
                          <span className="text-sm font-semibold">{flavor.name}</span>
                        </span>
                        <span
                          className={`tabular-nums text-xs font-medium ${
                            isActive ? 'text-[#EFD050]' : 'text-[#6C5E4E]'
                          }`}
                        >
                          NPR {flavor.pricePerLb}/lb
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Weight (Pounds), Shape & Preference */}
            <div className="rounded-3xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-6 shadow-sm sm:p-7">
              <h2 className="font-display border-b border-[#E4DCC8] pb-3 text-xl font-medium text-[#241C14]">
                2. Weight (Pounds), Shape &amp; Style
              </h2>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]">
                  Weight in Pounds
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {POUNDS.map((option) => {
                    const isActive = option.value === pounds;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setPounds(option.value)}
                        className={`rounded-2xl border px-4 py-3 text-center transition-all ${
                          isActive
                            ? 'border-[#2D5016] bg-[#EFD050] text-[#1E2B14] shadow-sm'
                            : 'border-[#DDD5C1] bg-white/85 text-[#241C14] hover:border-[#2D5016]'
                        }`}
                      >
                        <span className="block text-base font-bold tabular-nums">{option.label}</span>
                        <span className="mt-0.5 block text-[11px] opacity-80">{option.serves}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]">
                    Cake Shape
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {SHAPES.map((s) => {
                      const isActive = s.id === shape;
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setShape(s.id)}
                          className={`h-10 rounded-full border px-4 text-xs font-semibold transition-colors ${
                            isActive
                              ? 'border-[#2D5016] bg-[#2D5016] text-white'
                              : 'border-[#D4CCB8] bg-white/85 text-[#241C14] hover:border-[#2D5016]'
                          }`}
                        >
                          {s.id}
                          {s.extra > 0 ? ` (+${s.extra})` : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]">
                    Egg Preference
                  </p>
                  <div className="mt-2.5 flex gap-2">
                    {(['With Egg', 'Eggless'] as const).map((pref) => {
                      const isActive = pref === eggPreference;
                      return (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setEggPreference(pref)}
                          className={`h-10 flex-1 rounded-full border px-4 text-xs font-semibold transition-colors ${
                            isActive
                              ? 'border-[#2D5016] bg-[#2D5016] text-white'
                              : 'border-[#D4CCB8] bg-white/85 text-[#241C14] hover:border-[#2D5016]'
                          }`}
                        >
                          {pref}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Message on Cake & Design Notes */}
            <div className="rounded-3xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-6 shadow-sm sm:p-7">
              <h2 className="font-display border-b border-[#E4DCC8] pb-3 text-xl font-medium text-[#241C14]">
                3. Message on Cake &amp; Design
              </h2>

              <div className="mt-5">
                <label
                  htmlFor="cake-message-input"
                  className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]"
                >
                  Message to write on the cake
                </label>
                <input
                  id="cake-message-input"
                  type="text"
                  maxLength={50}
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  placeholder="e.g. Happy Birthday Aayush!"
                  className="mt-2 h-11 w-full rounded-xl border border-[#D4CCB8] bg-white px-4 text-sm text-[#241C14] placeholder:text-[#9C8E7B] focus:border-[#2D5016] focus:outline-none focus:ring-1 focus:ring-[#2D5016]"
                />
                <p className="mt-1.5 text-right text-[11px] text-[#6C5E4E] tabular-nums">
                  {cakeMessage.length}/50 characters
                </p>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="cake-design-notes"
                  className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]"
                >
                  Color theme or special requests (optional)
                </label>
                <textarea
                  id="cake-design-notes"
                  rows={2}
                  value={designNotes}
                  onChange={(e) => setDesignNotes(e.target.value)}
                  placeholder="e.g. Soft pink frosting, fresh strawberries, less sugar, gold sprinkles..."
                  className="mt-2 w-full rounded-xl border border-[#D4CCB8] bg-white p-3.5 text-sm text-[#241C14] placeholder:text-[#9C8E7B] focus:border-[#2D5016] focus:outline-none focus:ring-1 focus:ring-[#2D5016]"
                />
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]">
                  Reference photo preview (optional)
                </p>
                <label className="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#C7BFA9] bg-white/70 px-4 py-3 text-sm text-[#5C5040] transition-colors hover:border-[#2D5016]">
                  <ImagePlus className="h-5 w-5 shrink-0 text-[#2D5016]" aria-hidden="true" />
                  <span className="flex-1 truncate">
                    {referencePreview
                      ? 'Photo selected — attach it when WhatsApp opens'
                      : 'Upload an inspiration cake photo to preview'}
                  </span>
                  <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                </label>
                {referencePreview && (
                  <div className="mt-3 flex items-center gap-3">
                    <img
                      src={referencePreview}
                      alt="Uploaded cake reference preview"
                      className="h-16 w-16 rounded-xl object-cover ring-1 ring-[#D4CCB8]"
                    />
                    <button
                      type="button"
                      onClick={() => setReferencePreview(null)}
                      className="text-xs font-semibold text-[#A62C3E] hover:underline"
                    >
                      Remove photo
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Step 4: Pickup / Delivery Time & Your Details */}
            <div className="rounded-3xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-6 shadow-sm sm:p-7">
              <h2 className="font-display border-b border-[#E4DCC8] pb-3 text-xl font-medium text-[#241C14]">
                4. Pickup Time &amp; Contact Details
              </h2>

              <div className="mt-5 flex gap-2.5">
                {(['Store Pickup', 'Local Delivery'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFulfillment(mode)}
                    className={`h-10 flex-1 rounded-full border text-xs font-semibold transition-colors ${
                      fulfillment === mode
                        ? 'border-[#2D5016] bg-[#2D5016] text-white'
                        : 'border-[#D4CCB8] bg-white/85 text-[#241C14] hover:border-[#2D5016]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pickup-date"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Date</span>
                  </label>
                  <input
                    id="pickup-date"
                    type="date"
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="mt-2 h-11 w-full rounded-xl border border-[#D4CCB8] bg-white px-3 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pickup-time-select"
                    className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]"
                  >
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pickup / Delivery Time</span>
                  </label>
                  <select
                    id="pickup-time-select"
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="mt-2 h-11 w-full rounded-xl border border-[#D4CCB8] bg-white px-3 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none"
                  >
                    {PICKUP_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {fulfillment === 'Local Delivery' && (
                <div className="mt-4">
                  <label
                    htmlFor="custom-address"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]"
                  >
                    Delivery Address (Thimi / Bhaktapur)
                  </label>
                  <input
                    id="custom-address"
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="Street, tole, or nearby landmark"
                    className="mt-2 h-11 w-full rounded-xl border border-[#D4CCB8] bg-white px-4 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none"
                  />
                </div>
              )}

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="custom-name"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]"
                  >
                    Your Name
                  </label>
                  <input
                    id="custom-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Full name"
                    className="mt-2 h-11 w-full rounded-xl border border-[#D4CCB8] bg-white px-4 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="custom-phone"
                    className="block text-xs font-semibold uppercase tracking-[0.1em] text-[#6C5E4E]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="custom-phone"
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                    className="tabular-nums mt-2 h-11 w-full rounded-xl border border-[#D4CCB8] bg-white px-4 text-sm text-[#241C14] focus:border-[#2D5016] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Preview & WhatsApp Order Summary */}
          <div className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            {/* Live Cake Preview Card */}
            <div className="bg-forest-doodles overflow-hidden rounded-3xl border border-[#EFD050]/45 p-6 text-white shadow-xl">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EFD050]">
                  Live Cake Preview
                </p>
                <span className="tabular-nums rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white">
                  {pounds} lb · {shape}
                </span>
              </div>

              {/* Real studio photography preview for every flavor */}
              <CakePreviewStage
                flavorName={selectedFlavor.name}
                image={selectedFlavor.image}
                referencePreview={referencePreview}
                shape={shape}
                pounds={pounds}
                occasion={occasion}
                cakeMessage={cakeMessage}
                eggPreference={eggPreference}
              />

              <div className="space-y-1.5 border-t border-white/15 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#D2DBC4]">Flavor</span>
                  <span className="font-semibold text-white">{selectedFlavor.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D2DBC4]">Weight</span>
                  <span className="tabular-nums font-semibold text-white">{pounds} lb</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#D2DBC4]">Pickup</span>
                  <span className="font-semibold text-white">
                    {formattedDate} · {pickupTime}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-white/15 pt-3">
                  <span className="text-sm text-[#D2DBC4]">Estimated Total</span>
                  <span className="font-display tabular-nums text-3xl font-medium text-[#EFD050]">
                    NPR {estimatedTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#EFD050] px-6 text-sm font-bold text-[#1E2B14] shadow-md transition-colors hover:bg-[#E5C33A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send Order to WhatsApp</span>
                </a>
                {missingRequired && (
                  <p className="text-center text-[11px] text-[#E6EADA]/90">
                    Tip: Add your name &amp; phone above for faster confirmation.
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleAddToBag}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#EFD050]" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Clean WhatsApp Message Preview */}
            <div className="rounded-2xl border border-[#E4DCC8] bg-[#F6F1E4]/95 p-5 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2D5016]">
                WhatsApp Message Preview
              </p>
              <pre className="mt-3 max-h-60 overflow-y-auto whitespace-pre-wrap rounded-xl bg-white p-3.5 font-sans text-xs leading-relaxed text-[#3B3227] ring-1 ring-[#E4DCC8]">
                {cleanWhatsappText}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
