// Server component — no "use client"
import { I18nProvider } from "../components/I18nProvider";
import { AuthForm } from "../components/AuthForm";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";

export function AuthPage({ locale }: { locale: string }) {
  return (
    <>
      <title>Sign in — Liberation Campaigns</title>
      <I18nProvider locale={locale}>
        <Nav theme="dark" />
        <main style={{ minHeight: "80vh", display: "flex", alignItems: "center" }}>
          <div className="container" style={{ maxWidth: 440 }}>
            <AuthForm />
          </div>
        </main>
        <Footer />
      </I18nProvider>
    </>
  );
}
