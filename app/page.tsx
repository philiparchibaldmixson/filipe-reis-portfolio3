import { Plus_Jakarta_Sans, Inter } from "next/font/google";

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

export default function Home() {
  return (
    <main
      className={`${heading.variable} ${body.variable}`}
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#FAF9F6",
        padding: "2rem",
      }}
    >
      <p
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 400,
          fontSize: "clamp(1.1rem, 2.4vw, 1.6rem)",
          lineHeight: 1.6,
          color: "#3F3F46",
          maxWidth: "38rem",
          textAlign: "center",
          letterSpacing: "-0.01em",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            color: "#18181B",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontSize: "0.95em",
          }}
        >
          Filipe Reis
        </span>{" "}
        builds the systems that catch what off-the-shelf chatbots{" "}
        <span style={{ color: "#059669", fontWeight: 500 }}>
          quietly fail
        </span>{" "}
        to resolve.
      </p>
    </main>
  );
}
