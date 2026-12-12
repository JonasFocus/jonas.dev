import {
  Caveat,
  Geist_Mono,
  Instrument_Serif,
  Poppins,
  Archivo,
  Host_Grotesk,
} from "next/font/google";

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400"],
});

export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

export const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-host-grotesk",
});
