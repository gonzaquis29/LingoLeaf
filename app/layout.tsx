import type { Metadata, Viewport } from "next";
import { Figtree, Plus_Jakarta_Sans } from "next/font/google";
import { RegisterServiceWorker } from "@/components/RegisterServiceWorker";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { t, uiLangFromAcceptLanguage, uiLangFromNative } from "@/lib/i18n/t";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { getUserIdentity } from "@/lib/supabase/auth";
import { CloudSync } from "@/components/CloudSync";
import "./globals.css";

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  // Misma regla que el layout cuando no hay sesión: el idioma del navegador.
  const uiLang = uiLangFromAcceptLanguage((await headers()).get("accept-language"));
  return {
    title: "LingoLeaf",
    description: t("auth_register_sub", uiLang),
    manifest: "/manifest.json",
  };
}

export const viewport: Viewport = {
  themeColor: "#14181C",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const supabase = await createClient();
  const user = await getUserIdentity(supabase);
  const userId = user?.id;
  const userInitial = user?.email?.trim().charAt(0).toUpperCase() ?? '';
  // Sin sesión (login, registro) no hay perfil: se usa el idioma del navegador.
  let uiLang = uiLangFromAcceptLanguage((await headers()).get("accept-language"));
  if (userId) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('native_language, learning_languages')
      .eq('id', userId)
      .single();
    // El perfil nuevo trae native_language='es' por defecto aunque nadie lo haya elegido todavía;
    // solo cuenta como elegido cuando el onboarding ya guardó los idiomas (se guardan juntos).
    if (profile?.learning_languages?.length) uiLang = uiLangFromNative(profile.native_language);
  }

  return (
    <html
      lang={uiLang}
      className={`${figtree.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <I18nProvider uiLang={uiLang} userInitial={userInitial}>{children}</I18nProvider>
        {userId && <CloudSync />}
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
