import "@/styles/globals.css";
import type { AppProps } from "next/app";
import localFont from "next/font/local";

// Poppins is self-hosted rather than pulled from next/font/google: this version
// of Next can no longer fetch it from Google Fonts at build time, which breaks
// the production build. Same files Google serves, latin subset.
const poppins = localFont({
  src: [
    { path: "../fonts/poppins-100.woff2", weight: "100", style: "normal" },
    { path: "../fonts/poppins-200.woff2", weight: "200", style: "normal" },
    { path: "../fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "../fonts/poppins-900.woff2", weight: "900", style: "normal" },
  ],
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div id="root" className={poppins.className}>
      <Component {...pageProps} />
    </div>
  );
}
