"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  availableRooms,
  dateToday,
  demoService,
  facilities,
  initialState,
  menu,
  money,
  nightsBetween,
  uid,
  type Booking,
  type DemoState,
  type Expense,
  type Order,
  type Review,
  type Role,
  type Room,
} from "./model";
import "./portal.css";

type Tab =
  | "overview"
  | "book"
  | "stays"
  | "services"
  | "facilities"
  | "rooms"
  | "reservations"
  | "requests"
  | "financials";
type Setter = React.Dispatch<React.SetStateAction<DemoState>>;
const guestNav: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "◫" },
  { id: "book", label: "Book a stay", icon: "▦" },
  { id: "stays", label: "My stays", icon: "◇" },
  { id: "services", label: "Order & request", icon: "✳" },
  { id: "facilities", label: "The hotel", icon: "◌" },
];
const managerNav: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "◫" },
  { id: "rooms", label: "Rooms & rates", icon: "▦" },
  { id: "reservations", label: "Reservations", icon: "◇" },
  { id: "requests", label: "Orders & requests", icon: "✳" },
  { id: "financials", label: "Financial summary", icon: "◌" },
];
const labels: Record<Tab, string> = {
  overview: "Overview",
  book: "Book a stay",
  stays: "My stays",
  services: "Order & request",
  facilities: "The hotel",
  rooms: "Rooms & rates",
  reservations: "Reservations",
  requests: "Orders & requests",
  financials: "Financial summary",
};

function Chip({ children }: { children: React.ReactNode }) {
  return <span className="p-chip">{children}</span>;
}
function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="p-empty">
      <span aria-hidden="true">✳</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
function Heading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="p-heading">
      <div>
        <p className="p-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="p-description">{description}</p>
      </div>
      {action}
    </div>
  );
}

function Login({ onLogin }: { onLogin: (role: Role) => void }) {
  const [role, setRole] = useState<Role>("guest");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (
      email.trim().toLowerCase() === `${role}@stillwell.demo` &&
      password === "stillwell"
    ) {
      setError("");
      onLogin(role);
    } else
      setError("Those details don’t match the demo credentials shown below.");
  }
  return (
    <div className="login-shell">
      <div className="login-image">
        <Link href="/" className="login-brand">
          THE STILLWELL<span>.</span>
        </Link>
        <div className="login-image-copy">
          <p className="p-eyebrow">A more considered stay</p>
          <h1>
            Make yourself
            <br />
            <em>at home.</em>
          </h1>
          <p>A little more space for the moments that matter.</p>
        </div>
        <span className="login-image-footer">
          THE STILLWELL · DEMO EXPERIENCE
        </span>
      </div>
      <main className="login-main">
        <div className="login-top">
          <Link href="/">← Back to the hotel</Link>
          <span>THE STILLWELL.</span>
        </div>
        <div className="login-content">
          <p className="p-eyebrow">WELCOME TO THE STILLWELL</p>
          <h2>
            Your stay, <em>your way.</em>
          </h2>
          <p className="login-intro">
            Sign in to explore a more thoughtful hotel experience.
          </p>
          <div className="role-switch" aria-label="Choose demo account">
            <button
              type="button"
              className={role === "guest" ? "selected" : ""}
              aria-pressed={role === "guest"}
              onClick={() => {
                setRole("guest");
                setError("");
                setEmail("");
                setPassword("");
              }}
            >
              Guest
            </button>
            <button
              type="button"
              className={role === "manager" ? "selected" : ""}
              aria-pressed={role === "manager"}
              onClick={() => {
                setRole("manager");
                setError("");
                setEmail("");
                setPassword("");
              }}
            >
              Manager
            </button>
          </div>
          <div className="demo-credentials">
            <strong>Try the {role} demo</strong>
            <p>
              Email <b>{role}@stillwell.demo</b> &nbsp; · &nbsp; Password{" "}
              <b>stillwell</b>
            </p>
          </div>
          <form onSubmit={submit} className="p-form">
            <label>
              Email address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                placeholder={`${role}@stillwell.demo`}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Enter demo password"
                required
              />
            </label>
            {error && (
              <p className="p-error" role="alert">
                {error}
              </p>
            )}
            <button className="p-button" type="submit">
              Enter {role} experience
            </button>
          </form>
          <p className="login-note">
            This is a frontend demo. Sign-in is simulated and does not secure
            access. Nothing is sent or stored.
          </p>
        </div>
        <p className="login-bottom">A LITTLE MORE ROOM TO BREATHE</p>
      </main>
    </div>
  );
}

function Shell({
  role,
  tab,
  setTab,
  onSignOut,
  children,
}: {
  role: Role;
  tab: Tab;
  setTab: (t: Tab) => void;
  onSignOut: () => void;
  children: React.ReactNode;
}) {
  const nav = role === "guest" ? guestNav : managerNav;
  return (
    <div className="portal">
      <aside className="p-sidebar">
        <Link className="p-brand" href="/">
          THE STILLWELL<span>.</span>
        </Link>
        <div className="p-side-label">
          {role === "guest" ? "GUEST SPACE" : "MANAGEMENT"}
        </div>
        <nav className="p-nav" aria-label={`${role} navigation`}>
          {nav.map((n) => (
            <button
              key={n.id}
              className={tab === n.id ? "active" : ""}
              aria-current={tab === n.id ? "page" : undefined}
              onClick={() => setTab(n.id)}
            >
              <span aria-hidden="true">{n.icon}</span>
              {n.label}
            </button>
          ))}
        </nav>
        <div className="p-side-bottom">
          <div className="p-side-card">
            <span>✳</span>
            <p>A little more room to breathe.</p>
            <small>THE STILLWELL WAY</small>
          </div>
          <button onClick={onSignOut} className="p-signout">
            Sign out <span>↗</span>
          </button>
        </div>
      </aside>
      <div className="p-workspace">
        <header className="p-topbar">
          <div>
            <span className="p-top-mobile">THE STILLWELL.</span>
            <span className="p-breadcrumb">
              {role === "guest" ? "Guest space" : "Management"} <span>/</span>{" "}
              {labels[tab]}
            </span>
          </div>
          <div className="p-top-user">
            <span className="p-demo-badge">● &nbsp; DEMO MODE</span>
            <span className="p-avatar">{role === "guest" ? "G" : "M"}</span>
            <span className="p-user-name">
              {role === "guest" ? "Demo guest" : "Hotel manager"}
              <small>
                {role === "guest" ? "Guest account" : "Manager account"}
              </small>
            </span>
            <button className="p-mobile-signout" onClick={onSignOut}>
              Sign out
            </button>
          </div>
        </header>
        <nav className="p-mobile-nav" aria-label={`${role} navigation`}>
          {nav.map((n) => (
            <button
              key={n.id}
              className={tab === n.id ? "active" : ""}
              aria-current={tab === n.id ? "page" : undefined}
              onClick={() => setTab(n.id)}
            >
              {n.label}
            </button>
          ))}
        </nav>
        <div className="p-content">
          <div className="p-demo-notice">
            DEMO EXPERIENCE <span>·</span> Sample data only. Changes reset when
            you refresh. No payments or requests are sent.
          </div>
          {children}
          <footer className="p-footer">
            <span>
              THE STILLWELL<span className="p-muted">.</span>
            </span>
            <span>MADE FOR A SLOWER MOMENT</span>
            <span>FRONTEND DEMO</span>
          </footer>
        </div>
      </div>
    </div>
  );
}

function GuestOverview({
  state,
  setTab,
}: {
  state: DemoState;
  setTab: (t: Tab) => void;
}) {
  const active = state.bookings.filter((b) => b.status !== "Refunded");
  const latest = active[active.length - 1];
  const room = state.rooms.find((r) => r.id === latest?.roomId);
  return (
    <>
      <Heading
        eyebrow="YOUR GUEST SPACE"
        title="Good to have you here."
        description="A little more room to make yourself at home."
        action={
          <button className="p-button compact" onClick={() => setTab("book")}>
            Explore a stay <span>↗</span>
          </button>
        }
      />
      <section className="guest-hero">
        <div>
          <p className="p-eyebrow">A PLACE TO PAUSE</p>
          <h2>
            Stay for
            <br />
            <em>the feeling.</em>
          </h2>
          <p>
            Beautiful spaces, thoughtful details, and time that’s entirely
            yours.
          </p>
          <button onClick={() => setTab("book")} className="p-light-button">
            Discover our rooms <span>↗</span>
          </button>
        </div>
        <span className="hero-index">THE STILLWELL / YOUR ESCAPE</span>
      </section>
      <div className="p-section-heading">
        <div>
          <p className="p-eyebrow">YOUR TIME WITH US</p>
          <h2>Make the most of your stay.</h2>
        </div>
        <span>THE DETAILS, TAKEN CARE OF</span>
      </div>
      <div className="overview-grid">
        <div className="p-card overview-stay">
          <div className="p-card-top">
            <span className="p-icon">◇</span>
            <Chip>{latest ? "CONFIRMED" : "YOUR NEXT STAY"}</Chip>
          </div>
          <h3>{latest ? room?.name : "A stay worth looking forward to."}</h3>
          <p>
            {latest
              ? `${latest.checkIn} — ${latest.checkOut} · ${latest.guests} guest${latest.guests === 1 ? "" : "s"}`
              : "Your next escape starts with a little inspiration."}
          </p>
          <button
            className="p-text-button"
            onClick={() => setTab(latest ? "stays" : "book")}
          >
            {latest ? "View your stay" : "Find your room"} <span>↗</span>
          </button>
        </div>
        <div className="p-card overview-action">
          <div className="p-card-top">
            <span className="p-icon">✳</span>
            <span className="p-mini">AT YOUR SERVICE</span>
          </div>
          <h3>Whatever you need.</h3>
          <p>From a slow breakfast to a little extra comfort, we’re here.</p>
          <button className="p-text-button" onClick={() => setTab("services")}>
            Explore services <span>↗</span>
          </button>
        </div>
        <div className="p-card overview-action">
          <div className="p-card-top">
            <span className="p-icon">◌</span>
            <span className="p-mini">TAKE A MOMENT</span>
          </div>
          <h3>Discover the hotel.</h3>
          <p>Explore the spaces and small pleasures that make a stay.</p>
          <button
            className="p-text-button"
            onClick={() => setTab("facilities")}
          >
            Explore amenities <span>↗</span>
          </button>
        </div>
      </div>
      <div className="p-bottom-quote">
        <span>✳</span>
        <p>“The best moments are the ones you don’t have to rush.”</p>
        <small>THE STILLWELL WAY</small>
      </div>
    </>
  );
}

function BookingFlow({
  state,
  setState,
  setTab,
}: {
  state: DemoState;
  setState: Setter;
  setTab: (t: Tab) => void;
}) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [guests, setGuests] = useState(2);
  const [selected, setSelected] = useState("");
  const [step, setStep] = useState<"search" | "checkout" | "success">("search");
  const [error, setError] = useState("");
  const [paymentError, setPaymentError] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const room = state.rooms.find((r) => r.id === selected);
  const nights = from && to ? nightsBetween(from, to) : 0;
  const valid =
    !!from &&
    !!to &&
    from >= dateToday() &&
    Number.isInteger(nights) &&
    nights > 0 &&
    nights <= 365;
  function select(r: Room) {
    if (!valid) {
      setError(
        "Choose a valid check-in and check-out (up to 365 nights) to see availability.",
      );
      return;
    }
    if (guests > r.capacity) {
      setError(`${r.name} accommodates up to ${r.capacity} guests.`);
      return;
    }
    if (availableRooms(r, state.bookings, from, to) < 1) {
      setError("This room is unavailable for those dates.");
      return;
    }
    setSelected(r.id);
    setStep("checkout");
    setError("");
    setPaymentError(false);
  }
  function pay(succeed: boolean) {
    if (!room || !valid || availableRooms(room, state.bookings, from, to) < 1) {
      setError(
        "Your selection is no longer available. Please choose another room or dates.",
      );
      setStep("search");
      return;
    }
    if (!succeed) {
      setPaymentError(true);
      return;
    }
    const id = uid();
    const booking: Booking = {
      id,
      roomId: room.id,
      guest: "Demo Guest",
      checkIn: from,
      checkOut: to,
      guests,
      total: room.rate * nights,
      status: "Confirmed",
    };
    setState((s) => demoService.addBooking(s, booking));
    setConfirmation(id);
    setStep("success");
  }
  if (step === "success")
    return (
      <>
        <Heading
          eyebrow="YOUR NEXT ESCAPE"
          title="You’re on your way."
          description="A little something to look forward to."
        />
        <div className="p-panel success-panel">
          <div className="success-icon">✓</div>
          <p className="p-eyebrow">SIMULATED BOOKING CONFIRMED</p>
          <h2>Consider it a date.</h2>
          <p>
            Your demo stay has been added to this session. No booking or payment
            was made.
          </p>
          <p className="p-reference">REFERENCE &nbsp; SW-{confirmation}</p>
          <button className="p-button" onClick={() => setTab("stays")}>
            View my stays
          </button>
        </div>
      </>
    );
  if (step === "checkout" && room)
    return (
      <>
        <Heading
          eyebrow="YOUR NEXT ESCAPE"
          title="Almost there."
          description="Review your stay before the simulated checkout."
        />
        <div className="checkout-grid">
          <div className="p-panel">
            <button
              className="p-back"
              onClick={() => {
                setStep("search");
                setPaymentError(false);
              }}
            >
              ← Back to rooms
            </button>
            <p className="p-eyebrow">01 / YOUR STAY</p>
            <h2>{room.name}</h2>
            <div className="checkout-details">
              <div>
                <span>CHECK IN</span>
                <strong>{from}</strong>
              </div>
              <div>
                <span>CHECK OUT</span>
                <strong>{to}</strong>
              </div>
              <div>
                <span>GUESTS</span>
                <strong>
                  {guests} {guests === 1 ? "guest" : "guests"}
                </strong>
              </div>
            </div>
            <div className="p-divider"></div>
            <p className="p-eyebrow">02 / PAYMENT</p>
            <h3>Paystack-style demo checkout</h3>
            <p className="p-copy">
              No payment information is collected. Choose an outcome to preview
              the experience.
            </p>
            <div className="p-demo-box">
              SIMULATED PAYMENT ONLY · No Paystack connection or real
              transaction
            </div>
            {paymentError && (
              <p role="alert" className="p-error">
                The simulated payment was unsuccessful. Your room has not been
                booked; try again.
              </p>
            )}
            <div className="p-button-row">
              <button className="p-button" onClick={() => pay(true)}>
                Simulate successful payment
              </button>
              <button className="p-secondary" onClick={() => pay(false)}>
                Simulate failure
              </button>
            </div>
          </div>
          <div className="p-panel summary-panel">
            <p className="p-eyebrow">YOUR STAY</p>
            <img src={room.image} alt="" />
            <h3>{room.name}</h3>
            <div className="summary-line">
              <span>
                {money(room.rate)} × {nights}{" "}
                {nights === 1 ? "night" : "nights"}
              </span>
              <span>{money(room.rate * nights)}</span>
            </div>
            <div className="summary-line">
              <span>Taxes & fees</span>
              <span>Not included</span>
            </div>
            <div className="summary-total">
              <span>Illustrative total</span>
              <strong>{money(room.rate * nights)}</strong>
            </div>
            <p>For demonstration only. Availability is illustrative.</p>
          </div>
        </div>
      </>
    );
  return (
    <>
      <Heading
        eyebrow="YOUR NEXT ESCAPE"
        title="Find your kind of quiet."
        description="A thoughtful space for every kind of stay."
      />
      <div className="p-search-bar">
        <label>
          CHECK IN
          <input
            type="date"
            value={from}
            min={dateToday()}
            onChange={(e) => setFrom(e.target.value)}
          />
        </label>
        <label>
          CHECK OUT
          <input
            type="date"
            value={to}
            min={from || dateToday()}
            onChange={(e) => setTo(e.target.value)}
          />
        </label>
        <label>
          GUESTS
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          >
            <option value={1}>1 guest</option>
            <option value={2}>2 guests</option>
            <option value={3}>3 guests</option>
            <option value={4}>4 guests</option>
          </select>
        </label>
        <div className="search-note">
          ✳{" "}
          <span>
            Select your dates
            <br />
            <b>to explore availability</b>
          </span>
        </div>
      </div>
      {error && (
        <p className="p-error p-mt" role="alert">
          {error}
        </p>
      )}
      <div className="p-section-heading">
        <div>
          <p className="p-eyebrow">ROOMS & RESIDENCES</p>
          <h2>A space to call your own.</h2>
        </div>
        <span>ILLUSTRATIVE RATES · USD</span>
      </div>
      <div className="room-grid">
        {state.rooms.map((r) => {
          const available = valid
            ? availableRooms(r, state.bookings, from, to)
            : r.inventory;
          return (
            <article className="room-card" key={r.id}>
              <div className="room-image">
                <img src={r.image} alt={`${r.name} interior`} />
                <span>
                  {valid
                    ? available
                      ? `${available} AVAILABLE`
                      : "UNAVAILABLE"
                    : "THE STILLWELL"}
                </span>
              </div>
              <div className="room-info">
                <div className="room-title">
                  <h3>{r.name}</h3>
                  <span>UP TO {r.capacity} GUESTS</span>
                </div>
                <p>{r.description}</p>
                <div className="room-bottom">
                  <div>
                    <strong>{money(r.rate)}</strong>
                    <span> / night</span>
                  </div>
                  <button className="p-secondary" onClick={() => select(r)}>
                    View stay
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="p-footnote">
        Rates and availability are illustrative. Taxes and fees are not
        included.
      </p>
    </>
  );
}

function Stays({
  state,
  setTab,
}: {
  state: DemoState;
  setTab: (t: Tab) => void;
}) {
  return (
    <>
      <Heading
        eyebrow="YOUR GUEST SPACE"
        title="Your stays."
        description="All the details for your time with us."
        action={
          <button className="p-button compact" onClick={() => setTab("book")}>
            Book a stay ↗
          </button>
        }
      />
      {state.bookings.length === 0 ? (
        <Empty
          title="Nothing on the calendar yet."
          text="When you make a simulated booking, you’ll find it here for this session."
        />
      ) : (
        <div className="p-list">
          {[...state.bookings].reverse().map((b) => {
            const room = state.rooms.find((r) => r.id === b.roomId);
            return (
              <article className="stay-row p-panel" key={b.id}>
                <img src={room?.image} alt="" />
                <div className="stay-main">
                  <div className="p-card-top">
                    <span className="p-eyebrow">SW-{b.id}</span>
                    <Chip>{b.status}</Chip>
                  </div>
                  <h3>{room?.name}</h3>
                  <p>
                    {b.checkIn} — {b.checkOut} · {b.guests}{" "}
                    {b.guests === 1 ? "guest" : "guests"}
                  </p>
                  <small>SIMULATED BOOKING · {money(b.total)}</small>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}

function Services({ state, setState }: { state: DemoState; setState: Setter }) {
  const [kind, setKind] = useState<"Dining" | "Service">("Dining");
  const [item, setItem] = useState(menu[0].name);
  const [room, setRoom] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");
  function changeKind(k: "Dining" | "Service") {
    setKind(k);
    setItem(k === "Dining" ? menu[0].name : "Housekeeping");
    setMessage("");
  }
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!room.trim()) {
      setMessage("Please enter a room number.");
      return;
    }
    const price =
      kind === "Dining" ? menu.find((m) => m.name === item)?.price || 0 : 0;
    const order: Order = {
      id: uid(),
      kind,
      item,
      room: room.trim(),
      note: note.trim(),
      total: price,
      status: "New",
    };
    setState((s) => demoService.addOrder(s, order));
    setMessage("Demo request added. Nothing was sent to the hotel.");
    setNote("");
  }
  return (
    <>
      <Heading
        eyebrow="HERE FOR YOU"
        title="At your service."
        description="A little comfort, whenever you need it."
      />
      <div className="service-grid">
        <section>
          <div className="p-tab-switch">
            <button
              aria-pressed={kind === "Dining"}
              className={kind === "Dining" ? "active" : ""}
              onClick={() => changeKind("Dining")}
            >
              Dining
            </button>
            <button
              aria-pressed={kind === "Service"}
              className={kind === "Service" ? "active" : ""}
              onClick={() => changeKind("Service")}
            >
              Service requests
            </button>
          </div>
          <div className="p-panel">
            <p className="p-eyebrow">
              {kind === "Dining"
                ? "FROM OUR KITCHEN"
                : "A LITTLE EXTRA COMFORT"}
            </p>
            <h2>
              {kind === "Dining" ? "Something delicious." : "How can we help?"}
            </h2>
            <p className="p-copy">
              {kind === "Dining"
                ? "Illustrative room-service favourites, delivered at your pace."
                : "Choose a request and tell us what would make your stay better."}
            </p>
            {kind === "Dining" && (
              <div className="menu-list">
                {menu.map((m) => (
                  <button
                    type="button"
                    className={item === m.name ? "selected" : ""}
                    onClick={() => setItem(m.name)}
                    key={m.name}
                  >
                    <span>
                      <strong>{m.name}</strong>
                      <small>{m.description}</small>
                    </span>
                    <b>{money(m.price)}</b>
                  </button>
                ))}
              </div>
            )}
            <form onSubmit={submit} className="p-form service-form">
              {kind === "Service" && (
                <label>
                  Request type
                  <select
                    value={item}
                    onChange={(e) => setItem(e.target.value)}
                  >
                    <option>Housekeeping</option>
                    <option>Extra towels</option>
                    <option>Maintenance</option>
                    <option>Concierge assistance</option>
                  </select>
                </label>
              )}
              <label>
                Room number
                <input
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  placeholder="e.g. 204"
                  maxLength={20}
                  required
                />
              </label>
              <label>
                Additional note <span className="p-optional">optional</span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  maxLength={300}
                  placeholder="Anything else we should know?"
                />
              </label>
              <button className="p-button">
                Place demo {kind === "Dining" ? "order" : "request"}
              </button>
              {message && (
                <p role="status" className="p-message">
                  {message}
                </p>
              )}
            </form>
          </div>
        </section>
        <aside>
          <div className="p-section-heading side-heading">
            <div>
              <p className="p-eyebrow">THIS SESSION</p>
              <h2>Your requests.</h2>
            </div>
          </div>
          {state.orders.length === 0 ? (
            <Empty
              title="Nothing requested yet."
              text="Your demo orders and requests will appear here."
            />
          ) : (
            <div className="p-list">
              {[...state.orders].reverse().map((o) => (
                <div className="p-panel request-card" key={o.id}>
                  <div className="p-card-top">
                    <span className="p-eyebrow">
                      {o.kind} · ROOM {o.room}
                    </span>
                    <Chip>{o.status}</Chip>
                  </div>
                  <h3>{o.item}</h3>
                  <p>{o.note || "No additional note"}</p>
                  {o.total > 0 && <strong>{money(o.total)}</strong>}
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

function Facilities({
  state,
  setState,
}: {
  state: DemoState;
  setState: Setter;
}) {
  const [facility, setFacility] = useState(facilities[0].name);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (!comment.trim()) {
      setMessage("Please add a comment.");
      return;
    }
    const review: Review = {
      id: uid(),
      facility,
      rating,
      comment: comment.trim(),
    };
    setState((s) => demoService.addReview(s, review));
    setComment("");
    setMessage("Demo review added for this session. Nothing was submitted.");
  }
  return (
    <>
      <Heading
        eyebrow="THE STILLWELL EXPERIENCE"
        title="Take your time."
        description="Explore the spaces and small pleasures that make a stay."
      />
      <div className="facility-grid">
        {facilities.map((f) => (
          <article className="facility-card" key={f.name}>
            <img src={f.image} alt={`${f.name} at The Stillwell`} />
            <div>
              <span className="p-eyebrow">{f.category}</span>
              <h3>{f.name}</h3>
              <p>{f.description}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="review-grid">
        <div className="p-panel">
          <p className="p-eyebrow">TELL US WHAT YOU THINK</p>
          <h2>Every detail matters.</h2>
          <p className="p-copy">Share a demo review of a space you explored.</p>
          <form className="p-form" onSubmit={submit}>
            <label>
              Facility
              <select
                value={facility}
                onChange={(e) => setFacility(e.target.value)}
              >
                {facilities.map((f) => (
                  <option key={f.name}>{f.name}</option>
                ))}
              </select>
            </label>
            <label>
              Rating
              <select
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "star" : "stars"}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Your review
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                maxLength={500}
                required
                placeholder="What stood out to you?"
              />
            </label>
            <button className="p-button">Submit demo review</button>
            {message && (
              <p role="status" className="p-message">
                {message}
              </p>
            )}
          </form>
        </div>
        <div>
          <div className="p-section-heading side-heading">
            <div>
              <p className="p-eyebrow">THIS SESSION</p>
              <h2>Guest notes.</h2>
            </div>
          </div>
          {state.reviews.length === 0 ? (
            <Empty
              title="No reviews yet."
              text="Your simulated reviews will appear here."
            />
          ) : (
            <div className="p-list">
              {[...state.reviews].reverse().map((r) => (
                <article className="p-panel review-card" key={r.id}>
                  <div className="p-card-top">
                    <span className="p-eyebrow">{r.facility}</span>
                    <span aria-label={`${r.rating} out of 5 stars`}>
                      {"★".repeat(r.rating)}
                      {"☆".repeat(5 - r.rating)}
                    </span>
                  </div>
                  <p>“{r.comment}”</p>
                  <small>DEMO GUEST · THIS SESSION</small>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function ManagerOverview({
  state,
  setTab,
}: {
  state: DemoState;
  setTab: (t: Tab) => void;
}) {
  const active = state.bookings.filter(
    (b) => b.status === "Confirmed" || b.status === "Checked in",
  ).length;
  const open = state.orders.filter((o) => o.status !== "Completed").length;
  const receipts = state.bookings
    .filter((b) => b.status !== "Refunded")
    .reduce((n, b) => n + b.total, 0);
  const available = state.rooms.reduce((n, r) => n + r.inventory, 0);
  return (
    <>
      <Heading
        eyebrow="MANAGEMENT / OVERVIEW"
        title="A clearer view of your hotel."
        description="The little details, all in one place."
      />
      <div className="manager-welcome">
        <div>
          <p className="p-eyebrow">THE STILLWELL / MANAGEMENT</p>
          <h2>
            Good hospitality
            <br />
            <em>starts here.</em>
          </h2>
          <p>A calm space to keep everything moving beautifully.</p>
        </div>
        <div className="manager-welcome-mark">✳</div>
      </div>
      <div className="p-section-heading">
        <div>
          <p className="p-eyebrow">AT A GLANCE</p>
          <h2>The hotel today.</h2>
        </div>
        <span>SESSION DATA · ILLUSTRATIVE</span>
      </div>
      <div className="stat-grid">
        <div className="p-panel stat-card">
          <span>ACTIVE RESERVATIONS</span>
          <strong>{String(active).padStart(2, "0")}</strong>
          <small>Confirmed and checked in</small>
        </div>
        <div className="p-panel stat-card">
          <span>OPEN REQUESTS</span>
          <strong>{String(open).padStart(2, "0")}</strong>
          <small>Awaiting completion</small>
        </div>
        <div className="p-panel stat-card">
          <span>ROOM INVENTORY</span>
          <strong>{String(available).padStart(2, "0")}</strong>
          <small>Across all room types</small>
        </div>
        <div className="p-panel stat-card">
          <span>BOOKING RECEIPTS</span>
          <strong>{money(receipts)}</strong>
          <small>Net of simulated refunds</small>
        </div>
      </div>
      <div className="manager-quick">
        <div className="p-panel">
          <div className="p-card-top">
            <div>
              <p className="p-eyebrow">STAY ON TOP OF IT</p>
              <h2>Recent activity.</h2>
            </div>
            <button
              onClick={() => setTab("reservations")}
              className="p-text-button"
            >
              View reservations ↗
            </button>
          </div>
          {state.bookings.length === 0 && state.orders.length === 0 ? (
            <Empty
              title="A fresh start."
              text="Bookings and requests made in this demo will appear here."
            />
          ) : (
            <div className="activity-list">
              {[...state.bookings]
                .reverse()
                .slice(0, 3)
                .map((b) => (
                  <div key={b.id}>
                    <span className="p-icon">◇</span>
                    <div>
                      <strong>
                        {state.rooms.find((r) => r.id === b.roomId)?.name}
                      </strong>
                      <small>Reservation · {b.checkIn}</small>
                    </div>
                    <Chip>{b.status}</Chip>
                  </div>
                ))}
              {[...state.orders]
                .reverse()
                .slice(0, 3)
                .map((o) => (
                  <div key={o.id}>
                    <span className="p-icon">✳</span>
                    <div>
                      <strong>{o.item}</strong>
                      <small>
                        {o.kind} · Room {o.room}
                      </small>
                    </div>
                    <Chip>{o.status}</Chip>
                  </div>
                ))}
            </div>
          )}
        </div>
        <div className="p-panel manager-side-panel">
          <p className="p-eyebrow">QUICK ACTIONS</p>
          <h2>Where to next?</h2>
          <p>Manage the details that make every stay feel effortless.</p>
          <button onClick={() => setTab("rooms")}>
            Rooms & rates <span>↗</span>
          </button>
          <button onClick={() => setTab("requests")}>
            Orders & requests <span>↗</span>
          </button>
          <button onClick={() => setTab("financials")}>
            Financial summary <span>↗</span>
          </button>
        </div>
      </div>
    </>
  );
}
function RoomEditor({
  room,
  bookings,
  onSave,
}: {
  room: Room;
  bookings: Booking[];
  onSave: (rate: number, inventory: number) => void;
}) {
  const [rate, setRate] = useState(String(room.rate));
  const [inventory, setInventory] = useState(String(room.inventory));
  const [message, setMessage] = useState("");
  function save(e: FormEvent) {
    e.preventDefault();
    const r = Number(rate),
      i = Number(inventory);
    if (
      !Number.isFinite(r) ||
      r <= 0 ||
      r > 100000 ||
      !Number.isInteger(i) ||
      i < 0 ||
      i > 1000
    ) {
      setMessage(
        "Enter a positive rate and a whole inventory from 0 to 1,000.",
      );
      return;
    }
    const relevant = bookings.filter(
      (b) => b.roomId === room.id && b.status !== "Refunded",
    );
    const peak = relevant.reduce(
      (m, b) =>
        Math.max(
          m,
          relevant.filter(
            (other) => other.checkIn <= b.checkIn && other.checkOut > b.checkIn,
          ).length,
        ),
      0,
    );
    if (i < peak) {
      setMessage(
        `Inventory cannot be below ${peak}, the highest number of overlapping demo bookings.`,
      );
      return;
    }
    onSave(r, i);
    setMessage("Room details updated for this session.");
  }
  return (
    <form className="p-panel room-editor" onSubmit={save}>
      <img src={room.image} alt="" />
      <div className="editor-content">
        <div>
          <p className="p-eyebrow">UP TO {room.capacity} GUESTS</p>
          <h3>{room.name}</h3>
          <p>{room.description}</p>
        </div>
        <div className="editor-fields">
          <label>
            Nightly rate (USD)
            <input
              type="number"
              min="0.01"
              max="100000"
              step="0.01"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              required
            />
          </label>
          <label>
            Room inventory
            <input
              type="number"
              min="0"
              max="1000"
              step="1"
              value={inventory}
              onChange={(e) => setInventory(e.target.value)}
              required
            />
          </label>
          <button className="p-secondary" type="submit">
            Save changes
          </button>
        </div>
        {message && (
          <p className="p-message" role="status">
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
function Rooms({ state, setState }: { state: DemoState; setState: Setter }) {
  return (
    <>
      <Heading
        eyebrow="MANAGEMENT / INVENTORY"
        title="Rooms & rates."
        description="Set the details for the spaces you offer."
      />
      <div className="p-demo-box">
        Rates and inventory are illustrative. Changes last only for this session
        and apply to future demo bookings.
      </div>
      <div className="p-list p-mt-lg">
        {state.rooms.map((r) => (
          <RoomEditor
            key={r.id}
            room={r}
            bookings={state.bookings}
            onSave={(rate, inventory) =>
              setState((s) => demoService.updateRoom(s, r.id, rate, inventory))
            }
          />
        ))}
      </div>
    </>
  );
}
function Reservations({
  state,
  setState,
}: {
  state: DemoState;
  setState: Setter;
}) {
  function update(id: string, status: Booking["status"]) {
    setState((s) => demoService.updateBooking(s, id, status));
  }
  return (
    <>
      <Heading
        eyebrow="MANAGEMENT / STAYS"
        title="Reservations."
        description="A considered welcome, from check-in to check-out."
      />
      {state.bookings.length === 0 ? (
        <Empty
          title="No reservations yet."
          text="Simulated guest bookings will appear here for this session."
        />
      ) : (
        <div className="p-panel table-panel">
          <div className="table-header">
            <div>
              <p className="p-eyebrow">CURRENT SESSION</p>
              <h2>
                All reservations <span>{state.bookings.length}</span>
              </h2>
            </div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>GUEST / REFERENCE</th>
                  <th>ROOM</th>
                  <th>DATES</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {[...state.bookings].reverse().map((b) => (
                  <tr key={b.id}>
                    <td>
                      <strong>{b.guest}</strong>
                      <small>SW-{b.id}</small>
                    </td>
                    <td>{state.rooms.find((r) => r.id === b.roomId)?.name}</td>
                    <td>
                      {b.checkIn}
                      <br />
                      <span className="p-muted">to {b.checkOut}</span>
                    </td>
                    <td>{money(b.total)}</td>
                    <td>
                      <Chip>{b.status}</Chip>
                    </td>
                    <td>
                      <div className="table-actions">
                        {b.status === "Confirmed" && (
                          <>
                            <button onClick={() => update(b.id, "Checked in")}>
                              Check in
                            </button>
                            <button onClick={() => update(b.id, "Refunded")}>
                              Refund
                            </button>
                          </>
                        )}
                        {b.status === "Checked in" && (
                          <button onClick={() => update(b.id, "Checked out")}>
                            Check out
                          </button>
                        )}
                        {(b.status === "Checked out" ||
                          b.status === "Refunded") && (
                          <span className="p-muted">—</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <p className="p-footnote">
        Refunds and check-ins are simulated. A refund releases the room in this
        session.
      </p>
    </>
  );
}
function Requests({ state, setState }: { state: DemoState; setState: Setter }) {
  const update = (id: string, status: Order["status"]) =>
    setState((s) => demoService.updateOrder(s, id, status));
  return (
    <>
      <Heading
        eyebrow="MANAGEMENT / SERVICE"
        title="Orders & requests."
        description="Thoughtful service starts with the details."
      />
      {state.orders.length === 0 ? (
        <Empty
          title="All quiet for now."
          text="Guest demo orders and requests will appear here."
        />
      ) : (
        <div className="p-list">
          {[...state.orders].reverse().map((o) => (
            <article className="p-panel manager-request" key={o.id}>
              <div>
                <div className="p-card-top">
                  <span className="p-eyebrow">
                    {o.kind} · ROOM {o.room} · #{o.id}
                  </span>
                  <Chip>{o.status}</Chip>
                </div>
                <h3>{o.item}</h3>
                <p>{o.note || "No additional note."}</p>
                <small>
                  {o.total
                    ? `${money(o.total)} · Illustrative order value`
                    : "Service request · No charge"}
                </small>
              </div>
              <div className="request-actions">
                {o.status === "New" && (
                  <button
                    className="p-secondary"
                    onClick={() => update(o.id, "In progress")}
                  >
                    Start request
                  </button>
                )}
                {o.status === "In progress" && (
                  <button
                    className="p-button compact"
                    onClick={() => update(o.id, "Completed")}
                  >
                    Mark completed
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
      <div className="p-section-heading">
        <div>
          <p className="p-eyebrow">GUEST FEEDBACK</p>
          <h2>Facility reviews.</h2>
        </div>
      </div>
      {state.reviews.length === 0 ? (
        <p className="p-copy">No demo reviews in this session.</p>
      ) : (
        <div className="p-list">
          {state.reviews.map((r) => (
            <div className="p-panel review-card" key={r.id}>
              <div className="p-card-top">
                <span className="p-eyebrow">{r.facility}</span>
                <span aria-label={`${r.rating} out of 5 stars`}>
                  {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)}
                </span>
              </div>
              <p>“{r.comment}”</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
function Financials({
  state,
  setState,
}: {
  state: DemoState;
  setState: Setter;
}) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const gross = state.bookings.reduce((n, b) => n + b.total, 0);
  const refunds = state.bookings
    .filter((b) => b.status === "Refunded")
    .reduce((n, b) => n + b.total, 0);
  const expenses = state.expenses.reduce((n, e) => n + e.amount, 0);
  const orderValue = state.orders
    .filter((o) => o.status === "Completed")
    .reduce((n, o) => n + o.total, 0);
  function submit(e: FormEvent) {
    e.preventDefault();
    const value = Number(amount);
    if (
      !description.trim() ||
      !Number.isFinite(value) ||
      value <= 0 ||
      value > 1000000
    ) {
      setError("Enter a description and an amount greater than zero.");
      return;
    }
    const expense: Expense = {
      id: uid(),
      description: description.trim(),
      amount: value,
    };
    setState((s) => demoService.addExpense(s, expense));
    setDescription("");
    setAmount("");
    setError("");
  }
  return (
    <>
      <Heading
        eyebrow="MANAGEMENT / FINANCIALS"
        title="The numbers, simply."
        description="An illustrative operational view of activity in this session."
      />
      <div className="p-demo-box">
        DEMO ONLY · This is not an accounting balance sheet. Orders are not paid
        in the prototype.
      </div>
      <div className="stat-grid p-mt-lg">
        <div className="p-panel stat-card">
          <span>BOOKING PAYMENTS</span>
          <strong>{money(gross)}</strong>
          <small>Simulated gross payments</small>
        </div>
        <div className="p-panel stat-card">
          <span>REFUNDS</span>
          <strong>{money(refunds)}</strong>
          <small>Simulated booking refunds</small>
        </div>
        <div className="p-panel stat-card">
          <span>EXPENSES</span>
          <strong>{money(expenses)}</strong>
          <small>Manually entered</small>
        </div>
        <div className="p-panel stat-card">
          <span>NET BOOKING CASH</span>
          <strong>{money(gross - refunds - expenses)}</strong>
          <small>After refunds and expenses</small>
        </div>
      </div>
      <div className="financial-grid">
        <div className="p-panel">
          <p className="p-eyebrow">SESSION BREAKDOWN</p>
          <h2>Where things stand.</h2>
          <div className="financial-line">
            <span>Gross booking payments</span>
            <strong>{money(gross)}</strong>
          </div>
          <div className="financial-line">
            <span>Refunds</span>
            <strong>− {money(refunds)}</strong>
          </div>
          <div className="financial-line">
            <span>Manual expenses</span>
            <strong>− {money(expenses)}</strong>
          </div>
          <div className="financial-line total">
            <span>Net booking cash</span>
            <strong>{money(gross - refunds - expenses)}</strong>
          </div>
          <div className="financial-line">
            <span>
              Completed order value <small>not collected</small>
            </span>
            <strong>{money(orderValue)}</strong>
          </div>
          <p className="p-footnote">
            Completed orders are shown separately because the prototype does not
            collect order payments. No taxes or fees are calculated.
          </p>
        </div>
        <div className="p-panel">
          <p className="p-eyebrow">MANUAL ENTRY</p>
          <h2>Record an expense.</h2>
          <p className="p-copy">
            Keep an illustrative note of operational costs.
          </p>
          <form onSubmit={submit} className="p-form">
            <label>
              Description
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={100}
                placeholder="e.g. Linen service"
                required
              />
            </label>
            <label>
              Amount (USD)
              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                type="number"
                min="0.01"
                max="1000000"
                step="0.01"
                placeholder="0.00"
                required
              />
            </label>
            {error && (
              <p role="alert" className="p-error">
                {error}
              </p>
            )}
            <button className="p-button">Add demo expense</button>
          </form>
          {state.expenses.length > 0 && (
            <div className="expense-list">
              {[...state.expenses].reverse().map((e) => (
                <div key={e.id}>
                  <span>{e.description}</span>
                  <strong>{money(e.amount)}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
export default function Portal() {
  const [role, setRole] = useState<Role | null>(null);
  const [tab, setTab] = useState<Tab>("overview");
  const [state, setState] = useState<DemoState>(initialState);
  // A single client-side store is the demo service boundary; no browser storage or network calls are used.
  const body = useMemo(() => {
    if (!role) return null;
    if (role === "guest") {
      if (tab === "book")
        return (
          <BookingFlow state={state} setState={setState} setTab={setTab} />
        );
      if (tab === "stays") return <Stays state={state} setTab={setTab} />;
      if (tab === "services")
        return <Services state={state} setState={setState} />;
      if (tab === "facilities")
        return <Facilities state={state} setState={setState} />;
      return <GuestOverview state={state} setTab={setTab} />;
    }
    if (tab === "rooms") return <Rooms state={state} setState={setState} />;
    if (tab === "reservations")
      return <Reservations state={state} setState={setState} />;
    if (tab === "requests")
      return <Requests state={state} setState={setState} />;
    if (tab === "financials")
      return <Financials state={state} setState={setState} />;
    return <ManagerOverview state={state} setTab={setTab} />;
  }, [role, tab, state]);
  if (!role)
    return (
      <Login
        onLogin={(r) => {
          setRole(r);
          setTab("overview");
        }}
      />
    );
  return (
    <Shell
      role={role}
      tab={tab}
      setTab={setTab}
      onSignOut={() => {
        setRole(null);
        setTab("overview");
      }}
    >
      {body}
    </Shell>
  );
}
