"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  ShieldAlert,
} from "lucide-react";
import { COLLECTION_OPTIONS, WATCH_PRODUCTS } from "@/data/watches";
import { DEMONSTRATION_STORES_BY_CITY } from "@/data/campaign";
import { useApp } from "@/context/AppContext";
import { StoreBooking } from "@/types";

const CITIES = Object.keys(DEMONSTRATION_STORES_BY_CITY);

const TIME_SLOTS = [
  "11:00 AM – 12:00 PM",
  "12:30 PM – 01:30 PM",
  "03:00 PM – 04:00 PM",
  "05:00 PM – 06:00 PM",
  "06:30 PM – 07:30 PM",
];

function StoreVisitContent() {
  const searchParams = useSearchParams();
  const initialWatchId = searchParams.get("watch") || WATCH_PRODUCTS[0].id;
  const initialWatch = WATCH_PRODUCTS.find((w) => w.id === initialWatchId) || WATCH_PRODUCTS[0];
  const { addBooking, bookings } = useApp();

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("Ahmedabad");
  const [storeName, setStoreName] = useState(DEMONSTRATION_STORES_BY_CITY["Ahmedabad"][0]);
  const [date, setDate] = useState("2027-01-18");
  const [time, setTime] = useState(TIME_SLOTS[3]);
  const [collectionPreference, setCollectionPreference] = useState(
    initialWatch.collectionName
  );
  const [watchId, setWatchId] = useState(initialWatch.id);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<StoreBooking | null>(null);

  const cityStores = useMemo(
    () => DEMONSTRATION_STORES_BY_CITY[city] || [],
    [city]
  );

  const handleCityChange = (nextCity: string) => {
    setCity(nextCity);
    const stores = DEMONSTRATION_STORES_BY_CITY[nextCity] || [];
    setStoreName(stores[0] || "Demo Boutique");
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!city) nextErrors.city = "Please choose a preferred city.";
    if (!storeName) nextErrors.storeName = "Please choose a demonstration store.";
    if (!date) nextErrors.date = "Please choose a preferred date.";
    if (!time) nextErrors.time = "Please choose a preferred time slot.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedWatch = WATCH_PRODUCTS.find((w) => w.id === watchId);
    const created = addBooking({
      customerName: customerName.trim(),
      email: email.trim(),
      city,
      storeName,
      date,
      time,
      collectionPreference,
      watchId,
      watchName: selectedWatch ? selectedWatch.name : "Selected Timepiece",
      message: message.trim(),
    });
    setConfirmed(created);
  };

  return (
    <div className="pt-28 pb-24 bg-navy min-h-screen">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-gold/20 pb-8">
          <div className="inline-flex items-center gap-2 border border-gold/40 bg-navy-light/70 px-3.5 py-1 text-[10px] tracking-[0.2em] text-gold uppercase">
            <ShieldAlert className="h-3.5 w-3.5" />
            Simulated Store Booking Experience · Stored Locally Only
          </div>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-ivory">
            Book a Store Visit
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-silver leading-relaxed">
            Demonstrating Titan&apos;s omnichannel O2O conversion flow (digitally assisted
            walk-ins represent 25–30% of Titan business). Submissions are stored locally
            in your browser—no personal information is transmitted to Titan and no real
            reservation is made.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            {confirmed ? (
              <div className="border border-gold bg-navy-light/60 p-7 sm:p-9 space-y-5">
                <div className="flex items-center gap-3 text-gold">
                  <CheckCircle2 className="h-7 w-7" />
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase">
                      Simulated Booking Confirmation · {confirmed.id}
                    </p>
                    <h2 className="font-serif text-3xl text-ivory">
                      Demonstration Visit Logged
                    </h2>
                  </div>
                </div>

                <p className="text-xs text-gold-light border-l-2 border-gold pl-3 py-1">
                  Important: This is a simulated academic booking stored only in your
                  browser—no data was sent to Titan Company Limited and no real store
                  reservation has been created.
                </p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-gold/20 py-5 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-silver/70">
                      Customer Name
                    </dt>
                    <dd className="text-ivory mt-0.5">{confirmed.customerName}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-silver/70">
                      Email
                    </dt>
                    <dd className="text-ivory mt-0.5">{confirmed.email}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-silver/70">
                      City & Demonstration Store
                    </dt>
                    <dd className="text-gold mt-0.5">
                      {confirmed.city} — {confirmed.storeName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-silver/70">
                      Date & Time
                    </dt>
                    <dd className="text-ivory mt-0.5 tabular-nums">
                      {confirmed.date} · {confirmed.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-silver/70">
                      Collection Preference
                    </dt>
                    <dd className="text-ivory mt-0.5">{confirmed.collectionPreference}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wider text-silver/70">
                      Selected Watch
                    </dt>
                    <dd className="text-ivory mt-0.5">{confirmed.watchName}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmed(null)}
                    className="bg-gold px-6 py-3 text-xs font-semibold tracking-[0.16em] uppercase text-navy hover:bg-gold-light"
                  >
                    Create Another Demo Booking
                  </button>
                  <a
                    href="https://www.titan.co.in/extras-storelocator/storelocator"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-gold/40 px-5 py-3 text-xs tracking-[0.16em] uppercase text-gold hover:border-gold"
                  >
                    Official Titan Store Locator <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="border border-gold/25 bg-navy-light/45 p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="customerName"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="customerName"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Aarav Mehta"
                      className="w-full border border-gold/30 bg-navy-deep px-3.5 py-2.5 text-sm text-ivory placeholder:text-silver/50 focus:border-gold focus:outline-none"
                    />
                    {errors.customerName && (
                      <p className="mt-1 text-xs text-red-300">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. aarav@example.com"
                      className="w-full border border-gold/30 bg-navy-deep px-3.5 py-2.5 text-sm text-ivory placeholder:text-silver/50 focus:border-gold focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-300">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      City Selection *
                    </label>
                    <select
                      id="city"
                      value={city}
                      onChange={(e) => handleCityChange(e.target.value)}
                      className="w-full border border-gold/30 bg-navy-deep px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="storeName"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      Store Selection (Demo Stores) *
                    </label>
                    <select
                      id="storeName"
                      value={storeName}
                      onChange={(e) => setStoreName(e.target.value)}
                      className="w-full border border-gold/30 bg-navy-deep px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {cityStores.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="date"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border border-gold/30 bg-navy-deep px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    />
                    {errors.date && (
                      <p className="mt-1 text-xs text-red-300">{errors.date}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="time"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      Preferred Time *
                    </label>
                    <select
                      id="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full border border-gold/30 bg-navy-deep px-3 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="collectionPreference"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      Watch Collection Preference *
                    </label>
                    <select
                      id="collectionPreference"
                      value={collectionPreference}
                      onChange={(e) => setCollectionPreference(e.target.value)}
                      className="w-full border border-gold/30 bg-navy-deep px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {COLLECTION_OPTIONS.filter((c) => c !== "All").map((col) => (
                        <option key={col} value={col}>
                          {col}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="watchId"
                      className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                    >
                      Specific Timepiece *
                    </label>
                    <select
                      id="watchId"
                      value={watchId}
                      onChange={(e) => setWatchId(e.target.value)}
                      className="w-full border border-gold/30 bg-navy-deep px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
                    >
                      {WATCH_PRODUCTS.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.name} — ₹{w.priceInr.toLocaleString("en-IN")} Demo
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[10px] tracking-[0.2em] text-gold uppercase mb-2"
                  >
                    Optional Message / Milestone Context
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="e.g. Looking for a First Salary gift consultation..."
                    className="w-full border border-gold/30 bg-navy-deep px-3.5 py-2.5 text-sm text-ivory placeholder:text-silver/50 focus:border-gold focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-gold px-6 py-4 text-xs font-semibold tracking-[0.2em] uppercase text-navy hover:bg-gold-light transition-colors"
                >
                  <Calendar className="h-4 w-4" />
                  Confirm Simulated Booking
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-gold/25 bg-navy-deep p-6">
              <div className="flex items-center gap-2 text-gold">
                <MapPin className="h-4 w-4" />
                <h2 className="text-xs font-semibold tracking-[0.22em] uppercase">
                  Official Titan Store Locator
                </h2>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-silver">
                Titan operates 3,603 stores across 440+ towns (FY 2025–26). Use the
                official store locator below to find real Titan World or Helios locations.
              </p>
              <a
                href="https://www.titan.co.in/extras-storelocator/storelocator"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 border border-gold/45 px-4 py-2.5 text-xs tracking-[0.16em] uppercase text-gold hover:bg-gold hover:text-navy transition-colors"
              >
                Open titan.co.in Store Locator <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="border border-gold/25 bg-navy-light/35 p-6">
              <h3 className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                Recent Local Demo Bookings ({bookings.length})
              </h3>
              {bookings.length === 0 ? (
                <p className="mt-3 text-xs text-silver/75">
                  No demonstration visits booked in this browser session yet.
                </p>
              ) : (
                <ul className="mt-4 space-y-3 max-h-72 overflow-y-auto">
                  {bookings.slice(0, 5).map((b) => (
                    <li
                      key={b.id}
                      className="border border-gold/15 bg-navy-deep/80 p-3 text-xs"
                    >
                      <div className="flex justify-between text-gold font-medium">
                        <span>{b.city}</span>
                        <span className="tabular-nums">{b.id}</span>
                      </div>
                      <p className="mt-1 text-ivory">{b.storeName}</p>
                      <p className="text-silver">
                        {b.watchName} ({b.collectionPreference})
                      </p>
                      <p className="text-silver/75 tabular-nums">
                        {b.date} · {b.time}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StoreVisitPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-navy pt-32 text-center text-sm text-silver">
          Loading booking form...
        </div>
      }
    >
      <StoreVisitContent />
    </Suspense>
  );
}
