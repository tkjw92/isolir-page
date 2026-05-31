import { Clock, ShieldAlert } from "lucide-react";
import aisLogo from "@/assets/ais-logo.png";
import { ParticlesBackground } from "./components/ParticlesBackground";

export default function App() {
  return (
    <main
      className="relative min-h-screen overflow-hidden"
      style={{ background: "var(--gradient-warm)" }}
    >
      {/* Soft grain / glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(600px 400px at 80% 10%, oklch(0.6 0.12 245 / 0.18), transparent 60%), radial-gradient(500px 400px at 10% 90%, oklch(0.45 0.1 230 / 0.15), transparent 60%)",
        }}
      />

      <ParticlesBackground />

      <div className="relative mx-auto flex min-h-screen max-w-3xl flex-col px-6 py-10">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={aisLogo}
              alt="AIS Logo"
              className="h-9 w-auto"
            />
          </div>
          <span className="rounded-full border border-border bg-card/40 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted-foreground backdrop-blur">
            Status: Isolir
          </span>
        </header>

        {/* Hero card */}
        <section className="my-auto flex flex-col items-center py-16 text-center">
          <div
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-primary" />
            Pemberitahuan Resmi
          </div>

          <h1 className="font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            Layanan internet Anda
            <br />
            <em
              className="not-italic"
              style={{
                background: "var(--gradient-ember)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              sementara dinonaktifkan
            </em>
            .
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tagihan periode berjalan belum kami terima. Untuk melanjutkan aktivitas
            internet Anda, mohon segera lakukan pembayaran.
          </p>

          {/* Info chip */}
          <div className="mt-10 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            Layanan aktif kembali maksimal 1×24 jam setelah pembayaran.
          </div>
        </section>

        <footer className="mt-10 text-center text-xs text-muted-foreground">
          Sudah melakukan pembayaran? Mohon abaikan pesan ini — koneksi akan
          aktif secara otomatis.
        </footer>
      </div>
    </main>
  );
}
