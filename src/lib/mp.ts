export interface MPInfo {
  name: string;
  email: string;
  constituency: string;
  party: string;
  photoUrl?: string;
}

const API = "https://members-api.parliament.uk/api";

interface MemberValue {
  id: number;
  nameDisplayAs: string;
  latestParty: { name: string };
  latestHouseMembership: { membershipFrom: string };
  thumbnailUrl: string;
}

interface ContactEntry {
  type: string;
  isWebAddress: boolean;
  email?: string;
}

export async function lookupMPByPostcode(postcode: string): Promise<MPInfo | null> {
  const clean = postcode.replace(/\s+/g, " ").trim().toUpperCase();

  const searchRes = await fetch(
    `${API}/Members/Search?Location=${encodeURIComponent(clean)}&House=1&IsCurrentMember=true&take=1`
  );
  if (!searchRes.ok) return null;

  const searchData = await searchRes.json() as { items?: Array<{ value: MemberValue }> };
  const member = searchData.items?.[0]?.value;
  if (!member) return null;

  const constituency = member.latestHouseMembership.membershipFrom;

  // Fetch contact details
  const contactRes = await fetch(`${API}/Members/${member.id}/Contact`);
  let email = `${member.nameDisplayAs.toLowerCase().replace(/\s+/g, ".")}@parliament.uk`;

  if (contactRes.ok) {
    const contactData = await contactRes.json() as { value?: ContactEntry[] };
    const entries = contactData.value ?? [];

    // Prefer Parliamentary office email, fall back to Constituency
    const parliamentary = entries.find(
      (c) => c.type === "Parliamentary" && !c.isWebAddress && c.email
    );
    const constituency_ = entries.find(
      (c) => c.type === "Constituency" && !c.isWebAddress && c.email
    );
    email = parliamentary?.email ?? constituency_?.email ?? email;
  }

  return {
    name: member.nameDisplayAs,
    email,
    constituency,
    party: member.latestParty.name,
    photoUrl: member.thumbnailUrl,
  };
}
