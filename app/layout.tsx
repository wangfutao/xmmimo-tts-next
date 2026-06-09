import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "xmmimo-tts语音合成",
    description: "xmmimo-tts语音合成",
};

export default function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (
        <html lang="en">
        <body>{children}</body>
        </html>
    );
}
