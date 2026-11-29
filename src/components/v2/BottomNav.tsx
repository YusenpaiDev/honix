"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, BookOpen, BookA, BarChart3, Menu, Settings, CreditCard, X } from "lucide-react";
import { IkonBankSoal } from "./IkonBankSoal";
import { TombolKeluar } from "./TombolKeluar";
import { ItemPasang } from "@/components/pwa/PasangAplikasi";
import { navAktif } from "@/lib/nav-aktif";

/* Nav HP: 4 menu + "Lainnya". Materi di tengah jadi tombol bulat yang naik —
   pintu utama belajar. Versi 5-menu tanpa "Lainnya" (HANDOFF-alur-belajar §6)
   bikin Pengaturan/Langganan/Keluar cuma ada di avatar dan orang gak nemu,
   jadi "Lainnya" dibalikin (29 Nov 2026). `tur` = target tur Honix. */
const BOTTOM_ITEMS = [
  { href: "/",              label: "Beranda",  Icon: Home,          tur: "beranda" },
  { href: "/latihan/set",   label: "Latihan",  Icon: IkonBankSoal,  tur: "latihan" },
  { href: "/materi",        label: "Materi",   Icon: BookOpen,      tur: "materi" },
  { href: "/kamus",         label: "Kamus",    Icon: BookA,         tur: "kamus" },
] as const;

const MORE_ITEMS = [
  { href: "/progres",       label: "Progres",     Icon: BarChart3 },
  { href: "/pengaturan",    label: "Pengaturan",  Icon: Settings },
  { href: "/langganan",     label: "Langganan",   Icon: CreditCard },
] as const;

/** Ganti halaman = sheet ketutup & kunci scroll dilepas (komponen di-reset lewat key). */
export function BottomNav() {
  const pathname = usePathname() ?? "";
  return <MobileNav key={pathname} pathname={pathname} />;
}

function MobileNav({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const titleId = useId();
  const moreActive = MORE_ITEMS.some(({ href }) => navAktif(href, pathname)) || navAktif("/premium", pathname);

  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) dialog.close(); };
    const body = document.body;
    const root = document.documentElement;
    const scrollY = window.scrollY;
    const previous = {
      position: body.style.position, top: body.style.top, width: body.style.width,
      overflow: body.style.overflow, rootOverflow: root.style.overflow,
    };

    // Body fixed juga nahan scroll latar di iOS Safari.
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    root.style.overflow = "hidden";
    dialog.showModal();
    dialog.focus();
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    const trigger = triggerRef.current;

    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      dialog.close();
      Object.assign(body.style, {
        position: previous.position, top: previous.top, width: previous.width, overflow: previous.overflow,
      });
      root.style.overflow = previous.rootOverflow;
      window.scrollTo({ top: scrollY, behavior: "instant" });
      if (trigger?.isConnected && !desktop.matches) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <nav className="bottom-nav" aria-label="Navigasi bawah">
        <div className="bottom-nav-inner">
          {BOTTOM_ITEMS.map(({ href, label, Icon, tur }) => {
            const active = navAktif(href, pathname);
            if (href === "/materi") {
              return (
                <Link key={href} href={href} className={`bn-item bn-prio${active ? " active" : ""}`}
                  aria-current={active ? "page" : undefined} data-tur={tur}>
                  <span className="bn-prio-bulat"><Icon strokeWidth={2} aria-hidden="true" /></span>
                  <span className="bn-item-label">{label}</span>
                </Link>
              );
            }
            return (
              <Link key={href} href={href} className={`bn-item${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined} data-tur={tur}>
                <Icon strokeWidth={active ? 2 : 1.6} aria-hidden="true" />
                <span className="bn-item-label">{label}</span>
              </Link>
            );
          })}
          {/* data-tur="progres": langkah tur "cek di Progres" nunjuk ke sini di HP. */}
          <button
            ref={triggerRef}
            type="button"
            className={`bn-item${moreActive || open ? " active" : ""}`}
            aria-current={moreActive ? "page" : undefined}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls={dialogId}
            data-tur="progres"
            onClick={() => setOpen(true)}
          >
            <Menu strokeWidth={moreActive || open ? 2 : 1.6} aria-hidden="true" />
            <span className="bn-item-label">Lainnya</span>
          </button>
        </div>
      </nav>

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="bn-sheet glass-card"
        aria-labelledby={titleId}
        tabIndex={-1}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const targets = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button");
          const first = targets[0];
          const last = targets[targets.length - 1];
          if (event.shiftKey && (document.activeElement === first || document.activeElement === event.currentTarget)) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const b = event.currentTarget.getBoundingClientRect();
          if (event.clientY < b.top || event.clientY > b.bottom || event.clientX < b.left || event.clientX > b.right) {
            setOpen(false);
          }
        }}
      >
        <div className="bn-sheet-handle" aria-hidden="true" />
        <div className="bn-sheet-header">
          <h2 id={titleId}>Lainnya</h2>
          <button type="button" className="bn-sheet-close" aria-label="Tutup menu Lainnya" onClick={() => setOpen(false)}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Navigasi lainnya">
          {MORE_ITEMS.map(({ href, label, Icon }) => {
            const active = navAktif(href, pathname);
            return (
              <Link key={href} href={href} className={`nav-item${active ? " active" : ""}`}
                aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
                <Icon className="nav-item-icon" size={20} strokeWidth={active ? 1.8 : 1.6} aria-hidden="true" />
                <span className="nav-item-label">{label}</span>
              </Link>
            );
          })}
          <ItemPasang sebelum={() => setOpen(false)} />
          <TombolKeluar />
        </nav>
      </dialog>
    </>
  );
}
