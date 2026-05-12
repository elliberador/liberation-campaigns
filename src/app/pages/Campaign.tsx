// Server component — no "use client"
import { I18nProvider } from "../components/I18nProvider";
import { Hero } from "../components/Hero";
import { ImpactStats } from "../components/ImpactStats";
import { WhySection } from "../components/WhySection";
import { InfoTabs } from "../components/InfoTabs";
import { VideoSection } from "../components/VideoSection";
import { MPEmailForm } from "../components/MPEmailForm";
import { ShareBar } from "../components/ShareBar";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";

interface CampaignData {
  slug: string;
  titleEn: string;
  titleFr?: string | null;
  emailSubject: string;
  emailBodyEn: string;
  emailBodyFr?: string | null;
  videoUrl?: string | null;
  ogImageUrl?: string | null;
  signatureCount: number;
}

interface Props {
  campaign: CampaignData;
  locale: string;
  appUrl: string;
}

export function CampaignPage({ campaign, locale, appUrl }: Props) {
  const title = locale === "fr" && campaign.titleFr ? campaign.titleFr : campaign.titleEn;
  const emailBody =
    locale === "fr" && campaign.emailBodyFr ? campaign.emailBodyFr : campaign.emailBodyEn;
  const campaignUrl = `${appUrl}/campaigns/${campaign.slug}`;
  const ogImage = campaign.ogImageUrl ?? `${appUrl}/og-default.png`;

  const ogLocale = locale === "fr" ? "fr_FR" : "en_GB";

  return (
    <>
      {/* React 19 hoists these into <head> automatically */}
      <title>{`${title} — Liberation Campaigns`}</title>
      <meta name="description" content={title} />
      <link rel="canonical" href={campaignUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={campaignUrl} />
      <meta property="og:title" content={`${title} — Liberation Campaigns`} />
      <meta property="og:description" content={title} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={ogLocale} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${title} — Liberation Campaigns`} />
      <meta name="twitter:description" content={title} />
      <meta name="twitter:image" content={ogImage} />

      <I18nProvider locale={locale}>
        <Nav />
        <main>
          <Hero signatureCount={campaign.signatureCount} />
          <ImpactStats />
          {campaign.videoUrl && (
            <VideoSection videoId={campaign.videoUrl} provider="youtube" />
          )}
          <WhySection />
          <InfoTabs />
          <MPEmailForm
            campaignSlug={campaign.slug}
            emailSubject={campaign.emailSubject}
            emailBodyTemplate={emailBody}
          />
          <ShareBar
            url={campaignUrl}
            title={title}
            signatureCount={campaign.signatureCount}
          />
        </main>
        <Footer />
      </I18nProvider>
    </>
  );
}
