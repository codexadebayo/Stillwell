"use client";
import { useEffect } from "react";
import { createIcons, icons } from "lucide";
import LandingMarkup from "./landing-markup";

export default function HomePage() {
  useEffect(() => {
    const root = document.documentElement;
    const theme = document.querySelector<HTMLButtonElement>("#theme-toggle")!;
    const dialog = document.querySelector<HTMLDialogElement>("#inquiry")!;
    const close = document.querySelector<HTMLButtonElement>("#close-modal")!;
    const inquiryForm =
      document.querySelector<HTMLFormElement>("#inquiry-form")!;
    const inquiryResult =
      document.querySelector<HTMLElement>("#inquiry-result")!;
    const estimateForm =
      document.querySelector<HTMLFormElement>("#estimate-form")!;
    const checkin = document.querySelector<HTMLInputElement>("#checkin")!;
    const checkout = document.querySelector<HTMLInputElement>("#checkout")!;
    const room = document.querySelector<HTMLSelectElement>("#room")!;
    const result = document.querySelector<HTMLElement>("#estimate-result")!;
    const glow = document.querySelector<HTMLElement>(".cursor-glow")!;
    const abort = new AbortController();
    const options = { signal: abort.signal };
    let opener: HTMLElement | null = null;
    const renderIcons = () =>
      createIcons({ icons, attrs: { "stroke-width": 1.5 } });
    const syncTheme = () => {
      const dark = root.classList.contains("dark");
      theme.setAttribute("aria-pressed", String(dark));
      theme.setAttribute(
        "aria-label",
        dark ? "Switch to light theme" : "Switch to dark theme",
      );
      theme.innerHTML = dark
        ? '<i data-lucide="sun" class="w-5 h-5"></i>'
        : '<i data-lucide="moon" class="w-5 h-5"></i>';
      renderIcons();
    };
    try {
      root.classList.toggle(
        "dark",
        localStorage.getItem("stillwell-theme") === "dark",
      );
    } catch {
      /* Storage is optional. */
    }
    syncTheme();
    theme.addEventListener(
      "click",
      () => {
        root.classList.toggle("dark");
        try {
          localStorage.setItem(
            "stillwell-theme",
            root.classList.contains("dark") ? "dark" : "light",
          );
        } catch {
          /* Storage is optional. */
        }
        syncTheme();
      },
      options,
    );
    document
      .querySelectorAll<HTMLButtonElement>("[data-open-modal]")
      .forEach((button) => {
        button.addEventListener(
          "click",
          () => {
            opener = button;
            inquiryResult.classList.add("hidden");
            inquiryForm.reset();
            dialog.showModal();
            close.focus();
          },
          options,
        );
      });
    close.addEventListener("click", () => dialog.close(), options);
    dialog.addEventListener(
      "click",
      (event) => {
        if (event.target === dialog) dialog.close();
      },
      options,
    );
    dialog.addEventListener("close", () => opener?.focus(), options);
    inquiryForm.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        if (!inquiryForm.reportValidity()) return;
        inquiryResult.classList.remove("hidden");
        inquiryForm.reset();
      },
      options,
    );
    const localDate = (date: Date) =>
      `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    checkin.min = localDate(new Date());
    checkin.addEventListener(
      "change",
      () => {
        if (!checkin.value) return;
        const next = new Date(`${checkin.value}T12:00:00`);
        next.setDate(next.getDate() + 1);
        checkout.min = localDate(next);
      },
      options,
    );
    estimateForm.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        if (!checkin.value || !checkout.value) {
          result.textContent = "Please choose both dates.";
          return;
        }
        const nights =
          (Date.parse(`${checkout.value}T00:00:00Z`) -
            Date.parse(`${checkin.value}T00:00:00Z`)) /
          86400000;
        if (
          checkin.value < checkin.min ||
          !Number.isInteger(nights) ||
          nights < 1
        ) {
          result.textContent =
            "Choose a future check-in and a later check-out.";
          return;
        }
        const total = nights * Number(room.value);
        result.textContent = `${nights} ${nights === 1 ? "night" : "nights"} · Estimated $${total.toLocaleString("en-US")} before taxes and fees.`;
      },
      options,
    );
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
    window.addEventListener(
      "pointermove",
      (event) => {
        glow.style.left = `${event.clientX}px`;
        glow.style.top = `${event.clientY}px`;
      },
      options,
    );
    return () => {
      abort.abort();
      observer.disconnect();
    };
  }, []);
  return <LandingMarkup />;
}
