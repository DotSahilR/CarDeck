"use client";
import { useMemo, useState, useEffect } from "react";

const THEME = {
  colors: {
    primary: "#0F62FE",
    primaryDark: "#0B4ED0",
    bg: "#F9FAFB",
    surface: "#FFFFFF",
    text: "#111827",
    textMuted: "#6B7280",
    accent: "#F59E0B",
    border: "#E5E7EB",
    overlay: "rgba(0,0,0,0.45)",
  },
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    full: "9999px",
  },
  shadow: {
    sm: "0 1px 2px rgba(0,0,0,0.06)",
    md: "0 4px 12px rgba(0,0,0,0.08)",
    lg: "0 10px 24px rgba(0,0,0,0.10)",
  },
  layout: {
    maxWidth: "1100px",
    sectionGap: "56px",
    contentGap: "24px",
    padX: "16px",
  },
  font: {
    // One system sans family applied everywhere
    base: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"',
    lineHeight: 1.55,
  },
};

function Container({ children, style }) {
  return (
    <div
      style={{
        maxWidth: THEME.layout.maxWidth,
        margin: "0 auto",
        padding: `0 ${THEME.layout.padX}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Button({ children, onClick, variant = "primary", style, ariaLabel }) {
  const [hover, setHover] = useState(false);
  const base =
    variant === "primary"
      ? {
          backgroundColor: hover
            ? THEME.colors.primaryDark
            : THEME.colors.primary,
          color: "#FFFFFF",
          border: `1px solid ${
            hover ? THEME.colors.primaryDark : THEME.colors.primary
          }`,
        }
      : {
          backgroundColor: hover ? "#F3F4F6" : "#FFFFFF",
          color: THEME.colors.text,
          border: `1px solid ${THEME.colors.border}`,
        };
  return (
    <button
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        cursor: "pointer",
        padding: "10px 16px",
        borderRadius: THEME.radius.sm,
        fontWeight: 600,
        transition: "background-color 120ms ease, border-color 120ms ease",
        ...base,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

function Navbar() {
  const [elevated, setElevated] = useState(false);
  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navLinkStyle = {
    color: THEME.colors.text,
    textDecoration: "none",
    fontWeight: 500,
    padding: "8px 10px",
    borderRadius: THEME.radius.sm,
  };
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 30,
        background: THEME.colors.surface,
        boxShadow: elevated ? THEME.shadow.sm : "none",
        borderBottom: `1px solid ${THEME.colors.border}`,
      }}
    >
      <Container
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 64,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            aria-hidden
            style={{
              width: 36,
              height: 36,
              borderRadius: THEME.radius.full,
              background: THEME.colors.primary,
              display: "grid",
              placeItems: "center",
              color: "#fff",
              fontWeight: 800,
              boxShadow: THEME.shadow.sm,
            }}
          >
            C
          </div>
          <strong
            style={{
              fontSize: 18,
              color: THEME.colors.text,
              letterSpacing: 0.2,
            }}
          >
            CarPrime
          </strong>
        </div>

        <nav
          aria-label="Primary"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            flexWrap: "wrap",
          }}
        >
          <a
            href="#home"
            onClick={(e) => (e.preventDefault(), scrollTo("home"))}
            style={navLinkStyle}
          >
            Home
          </a>
          <a
            href="#about"
            onClick={(e) => (e.preventDefault(), scrollTo("about"))}
            style={navLinkStyle}
          >
            About
          </a>
          <a
            href="#cars"
            onClick={(e) => (e.preventDefault(), scrollTo("cars"))}
            style={navLinkStyle}
          >
            Cars
          </a>
          <a
            href="#contact"
            onClick={(e) => (e.preventDefault(), scrollTo("contact"))}
            style={navLinkStyle}
          >
            Contact
          </a>
          <Button
            ariaLabel="Browse cars"
            onClick={() => scrollTo("cars")}
            style={{ marginLeft: 8 }}
          >
            Browse Cars
          </Button>
        </nav>
      </Container>
    </header>
  );
}

function Hero() {
  const scrollToCars = () => {
    const el = document.getElementById("cars");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section
      id="home"
      style={{
        position: "relative",
        backgroundColor: "#000",
        minHeight: "68vh",
        display: "flex",
        alignItems: "center",
        isolation: "isolate",
      }}
      aria-label="Hero"
    >
      <img
        src="https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1600&auto=format&fit=crop"
        alt="Luxury car on a scenic road"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          zIndex: -2,
        }}
        crossOrigin="anonymous"
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: THEME.colors.overlay, // Solid semi-transparent overlay (not a gradient)
          zIndex: -1,
        }}
      />
      <Container>
        <div style={{ maxWidth: 720, color: "#fff", padding: "48px 0" }}>
          <h1
            style={{
              fontSize: "40px",
              lineHeight: 1.2,
              margin: 0,
              fontWeight: 800,
              letterSpacing: 0.2,
            }}
          >
            Find Your Next Luxury Ride
          </h1>
          <p
            style={{
              marginTop: 12,
              fontSize: 18,
              color: "rgba(255,255,255,0.9)",
            }}
          >
            Explore a curated selection of premium vehicles. Transparent
            pricing. Exceptional service.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
            <Button ariaLabel="Browse cars" onClick={scrollToCars}>
              Browse Cars
            </Button>
            <Button
              ariaLabel="Learn more"
              variant="secondary"
              onClick={() => {
                const el = document.getElementById("about");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Learn More
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      style={{
        background: THEME.colors.bg,
        padding: "56px 0",
      }}
      aria-label="About"
    >
      <Container style={{ textAlign: "center" }}>
        <h2
          style={{
            fontSize: 28,
            margin: 0,
            color: THEME.colors.text,
            fontWeight: 800,
          }}
        >
          About CarPrime
        </h2>
        <p
          style={{
            marginTop: 12,
            color: THEME.colors.textMuted,
            maxWidth: 780,
            marginInline: "auto",
          }}
        >
          For over a decade, CarPrime has helped drivers discover vehicles that
          match their style and ambitions. Our team is dedicated to quality,
          transparency, and a seamless buying experience. From electric sedans
          to performance SUVs, we hand-pick cars you’ll be proud to drive.
        </p>
      </Container>
    </section>
  );
}

function CarCard({ car, onView }) {
  const [imgHover, setImgHover] = useState(false);

  return (
    <article
      style={{
        background: THEME.colors.surface,
        border: `1px solid ${THEME.colors.border}`,
        borderRadius: THEME.radius.md,
        boxShadow: THEME.shadow.sm,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        onMouseEnter={() => setImgHover(true)}
        onMouseLeave={() => setImgHover(false)}
        style={{
          position: "relative",
          width: "100%",
          paddingTop: "62%",
          overflow: "hidden",
        }}
      >
        <img
          src={car.image || "/placeholder.svg"}
          alt={`${car.make} ${car.model}`}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: imgHover ? "scale(1.06)" : "scale(1)",
            transition: "transform 240ms ease",
            willChange: "transform",
          }}
          crossOrigin="anonymous"
        />
      </div>
      <div
        style={{
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: 18,
            color: THEME.colors.text,
            fontWeight: 700,
          }}
        >
          {car.make} {car.model}
        </h3>
        <p style={{ margin: 0, color: THEME.colors.textMuted }}>
          Year: <strong style={{ color: THEME.colors.text }}>{car.year}</strong>
        </p>
        <p style={{ margin: 0, color: THEME.colors.textMuted }}>
          Price:{" "}
          <strong style={{ color: THEME.colors.text }}>
            {formatCurrency(car.price)}
          </strong>
        </p>
        <Button
          ariaLabel={`View details for ${car.make} ${car.model}`}
          onClick={() => onView(car)}
          style={{ marginTop: 8 }}
        >
          View Details
        </Button>
      </div>
    </article>
  );
}

function CarsGrid() {
  const [selected, setSelected] = useState(null);

  // Hardcoded car data
  const cars = useMemo(
    () => [
      {
        id: 1,
        make: "Tesla",
        model: "Model S",
        year: 2023,
        price: 88990,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/Tesla%20Model%20S.jpg",
        description:
          "All-electric luxury sedan with exceptional range, performance, and cutting-edge tech.",
      },
      {
        id: 2,
        make: "BMW",
        model: "X5",
        year: 2022,
        price: 67950,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/BMW%20X5.jpg",
        description:
          "Versatile performance SUV blending comfort, power, and advanced features.",
      },
      {
        id: 3,
        make: "Audi",
        model: "RS7",
        year: 2021,
        price: 116900,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/Audi%20RS7.jpg",
        description:
          "High-performance sportback with a bold design and exhilarating acceleration.",
      },
      {
        id: 4,
        make: "Mercedes-Benz",
        model: "S-Class",
        year: 2023,
        price: 124500,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/Mercedes-Benz%20S-Class.jpg",
        description:
          "Flagship luxury sedan with refined comfort and state-of-the-art technology.",
      },
      {
        id: 5,
        make: "Porsche",
        model: "911 Carrera",
        year: 2021,
        price: 114000,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/Porsche%20911%20Carrera.jpg",
        description:
          "Iconic sports car renowned for its precision handling and timeless design.",
      },
      {
        id: 6,
        make: "Lexus",
        model: "LX 600",
        year: 2023,
        price: 98250,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/Lexus%20LX%20600.jpg",
        description:
          "Full-size luxury SUV combining craftsmanship with impressive capability.",
      },
      {
        id: 7,
        make: "Jaguar",
        model: "F-Type",
        year: 2022,
        price: 78900,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/Jaguar%20F-Type.jpg",
        description:
          "Stunning coupe delivering thrilling performance and head-turning style.",
      },
      {
        id: 8,
        make: "Maserati",
        model: "Levante",
        year: 2021,
        price: 74950,
        image:
          "https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/Maserati%20Levante.jpg",
        description:
          "Luxury SUV with Italian flair and an engaging driving experience.",
      },
    ],
    []
  );

  return (
    <section
      id="cars"
      style={{ padding: "56px 0" }}
      aria-label="Available cars"
    >
      <Container>
        <header style={{ marginBottom: 16 }}>
          <h2
            style={{
              fontSize: 28,
              margin: 0,
              color: THEME.colors.text,
              fontWeight: 800,
            }}
          >
            Featured Cars
          </h2>
          <p style={{ marginTop: 8, color: THEME.colors.textMuted }}>
            Browse our selection of premium vehicles. Tap “View Details” to
            learn more.
          </p>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 16,
          }}
        >
          {cars.map((c) => (
            <CarCard key={c.id} car={c} onView={setSelected} />
          ))}
        </div>
      </Container>

      {selected && (
        <Modal
          title={`${selected.make} ${selected.model}`}
          onClose={() => setSelected(null)}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <img
              src={selected.image || "/placeholder.svg"}
              alt={`${selected.make} ${selected.model}`}
              style={{
                width: "100%",
                height: 220,
                objectFit: "cover",
                borderRadius: THEME.radius.sm,
              }}
              crossOrigin="anonymous"
            />
            <p style={{ margin: 0, color: THEME.colors.textMuted }}>
              {selected.description}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Badge>{selected.year}</Badge>
              <Badge tone="primary">{formatCurrency(selected.price)}</Badge>
              <Badge tone="neutral">{selected.make}</Badge>
            </div>
            <div
              style={{
                display: "flex",
                gap: 10,
                justifyContent: "flex-end",
                marginTop: 8,
              }}
            >
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Close
              </Button>
              <Button
                onClick={() =>
                  alert(
                    `Contact us to learn more about the ${selected.make} ${selected.model}.`
                  )
                }
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: {
      bg: "#F3F4F6",
      fg: THEME.colors.text,
      border: "#E5E7EB",
    },
    primary: {
      bg: "#EBF2FF",
      fg: THEME.colors.primary,
      border: "#D6E4FF",
    },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: THEME.radius.full,
        fontSize: 13,
        fontWeight: 600,
        backgroundColor: t.bg,
        color: t.fg,
        border: `1px solid ${t.border}`,
      }}
    >
      {children}
    </span>
  );
}

function Modal({ title, children, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "grid",
        placeItems: "center",
        padding: 16,
        zIndex: 50,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 640,
          background: THEME.colors.surface,
          borderRadius: THEME.radius.lg,
          boxShadow: THEME.shadow.lg,
          border: `1px solid ${THEME.colors.border}`,
          padding: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: 20,
              color: THEME.colors.text,
              fontWeight: 800,
            }}
          >
            {title}
          </h3>
          <Button
            variant="secondary"
            ariaLabel="Close dialog"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email.";
    }
    if (form.phone && !/^[0-9+\-\s()]{6,}$/.test(form.phone)) {
      e.phone = "Enter a valid phone number.";
    }
    if (!form.message.trim()) e.message = "Message is required.";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const v = validate();
    if (Object.keys(v).length) {
      setErrors(v);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    // simulate submit success
    // reset fields
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: THEME.radius.sm,
    border: `1px solid ${THEME.colors.border}`,
    outline: "none",
    background: THEME.colors.surface,
    color: THEME.colors.text,
  };

  const labelStyle = {
    fontWeight: 600,
    fontSize: 14,
    color: THEME.colors.text,
    marginBottom: 6,
  };

  const fieldStyle = { display: "flex", flexDirection: "column", gap: 6 };

  const errorStyle = { color: "#B91C1C", fontSize: 13 };

  return (
    <section
      id="contact"
      style={{ background: THEME.colors.bg, padding: "56px 0" }}
      aria-label="Contact"
    >
      <Container style={{ textAlign: "center" }}>
        <h2
          style={{
            fontSize: 28,
            margin: 0,
            color: THEME.colors.text,
            fontWeight: 800,
          }}
        >
          Get in Touch
        </h2>
        <p style={{ marginTop: 12, color: THEME.colors.textMuted }}>
          Have questions or want to schedule a test drive? We’re here to help.
        </p>

        <div style={{ marginTop: 16 }}>
          <Button
            ariaLabel="Email sales"
            onClick={() => {
              window.location.href = "mailto:sales@carprime.example";
            }}
          >
            Email Sales
          </Button>
        </div>

        <div
          style={{
            marginTop: 24,
            textAlign: "left",
            maxWidth: 700,
            marginInline: "auto",
            background: THEME.colors.surface,
            border: `1px solid ${THEME.colors.border}`,
            borderRadius: THEME.radius.md,
            boxShadow: THEME.shadow.sm,
            padding: 16,
          }}
        >
          {submitted && (
            <div
              role="status"
              aria-live="polite"
              style={{
                marginBottom: 12,
                padding: "10px 12px",
                borderRadius: THEME.radius.sm,
                background: "#ECFDF5",
                color: "#065F46",
                border: "1px solid #A7F3D0",
              }}
            >
              Thanks! Your message has been sent. We’ll get back to you soon.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div
              style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}
            >
              <div style={fieldStyle}>
                <label htmlFor="name" style={labelStyle}>
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  value={form.name}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, name: e.target.value }))
                  }
                  style={inputStyle}
                />
                {errors.name ? (
                  <span id="name-error" style={errorStyle}>
                    {errors.name}
                  </span>
                ) : null}
              </div>

              <div style={fieldStyle}>
                <label htmlFor="email" style={labelStyle}>
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  style={inputStyle}
                />
                {errors.email ? (
                  <span id="email-error" style={errorStyle}>
                    {errors.email}
                  </span>
                ) : null}
              </div>

              <div style={fieldStyle}>
                <label htmlFor="phone" style={labelStyle}>
                  Phone (optional)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  style={inputStyle}
                />
                {errors.phone ? (
                  <span id="phone-error" style={errorStyle}>
                    {errors.phone}
                  </span>
                ) : null}
              </div>

              <div style={fieldStyle}>
                <label htmlFor="message" style={labelStyle}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  value={form.message}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, message: e.target.value }))
                  }
                  style={{ ...inputStyle, resize: "vertical" }}
                />
                {errors.message ? (
                  <span id="message-error" style={errorStyle}>
                    {errors.message}
                  </span>
                ) : null}
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Button ariaLabel="Submit contact form" type="submit">
                  Submit
                </Button>
              </div>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer
      style={{
        background: THEME.colors.surface,
        borderTop: `1px solid ${THEME.colors.border}`,
        padding: "20px 0",
      }}
    >
      <Container
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span style={{ color: THEME.colors.textMuted }}>
          © {new Date().getFullYear()} CarPrime. All rights reserved.
        </span>
        <span style={{ color: THEME.colors.textMuted }}>
          Made with care for car enthusiasts.
        </span>
      </Container>
    </footer>
  );
}

function ParallaxBand({ bg, title, caption }) {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.25);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      aria-label={title}
      style={{
        position: "relative",
        height: 280,
        overflow: "hidden",
        borderTop: `1px solid ${THEME.colors.border}`,
        borderBottom: `1px solid ${THEME.colors.border}`,
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: -40,
          backgroundImage: `url(${bg})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: `center ${-offset}px`,
          filter: "saturate(1.05)",
          transform: "translateZ(0)",
          willChange: "background-position",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: THEME.colors.overlay,
        }}
      />
      <Container
        style={{
          position: "relative",
          display: "grid",
          placeItems: "center",
          height: "100%",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>{title}</h2>
          {caption ? (
            <p style={{ marginTop: 8, opacity: 0.9 }}>{caption}</p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

function formatCurrency(n) {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `₹${Number(n).toLocaleString("en-IN")}`;
  }
}

export default function App() {
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.fontFamily = THEME.font.base;
    document.body.style.color = THEME.colors.text;
    document.body.style.background = THEME.colors.surface;
    document.body.style.lineHeight = THEME.font.lineHeight;
    return () => {};
  }, []);

  return (
    <main>
      <Navbar />
      <Hero />
      <About />

      <ParallaxBand
        bg="https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/para1.jpg"
        title="Premium Selection"
        caption="Handpicked luxury cars tailored for Indian roads and tastes."
      />

      <CarsGrid />

      <ParallaxBand
        bg="https://raw.githubusercontent.com/SRaikar-Bot/Car-Images/main/para2.jpg"
        title="Drive With Confidence"
        caption="Transparent pricing in INR. Nationwide assistance and delivery."
      />

      <Contact />
      <Footer />
    </main>
  );
}
