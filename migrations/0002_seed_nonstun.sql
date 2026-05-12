-- Seed: non-stun slaughter campaign
INSERT OR IGNORE INTO campaigns (
  id, slug, title_en, title_fr,
  description_en, description_fr,
  email_subject,
  email_body_en,
  email_body_fr,
  video_url,
  target_ministry,
  active,
  signature_count,
  created_at
) VALUES (
  'camp_nonstun_001',
  'end-non-stun-slaughter',
  'End non-stun slaughter for farm animals',
  'Mettre fin à l''abattage sans étourdissement',

  'Millions of animals are slaughtered without pre-stunning every year in the UK. Write to your MP and demand action now.',
  'Des millions d''animaux sont abattus sans étourdissement préalable chaque année au Royaume-Uni. Écrivez à votre député·e et exigez des mesures maintenant.',

  'Please support ending non-stun slaughter in the UK',

  'Dear {{MP_NAME}},

I am writing to you as one of your constituents ({{POSTCODE}}) to urge you to support a ban on non-stun slaughter for farm animals in the United Kingdom.

Current law requires pre-stunning before slaughter to minimise animal suffering. However, religious exemptions mean that in 2024 alone, 26.7 million chickens, 3.1 million sheep and 35,000 cattle were slaughtered fully conscious. This causes unnecessary and prolonged suffering that modern, humane stunning methods can prevent.

I am not asking you to restrict religious freedom. Pre-stunned Halal slaughter is already the method used for 88% of Halal-certified animals in the UK. The small number of religious authorities that require non-stunned slaughter can continue to operate under a tightly regulated permit system, while the default for all commercial slaughter becomes pre-stunning.

I am asking you to support measures including:
• Closing the blanket religious exemption and replacing it with a strict, time-limited permit system
• Mandatory labelling of all meat products so consumers can make informed choices
• A ban on exports of non-stunned slaughter products
• Regular government reporting on slaughter welfare standards

Animal welfare is not a partisan issue. It is a matter of basic decency. I urge you to raise this with the Minister for Food and Agriculture and to support any legislative effort to end this unnecessary suffering.

Thank you for your time and service to our constituency.

Yours sincerely,
{{FIRST_NAME}} {{LAST_NAME}}
{{POSTCODE}}',

  'Cher/Chère {{MP_NAME}},

Je vous écris en tant que l''un·e de vos électeurs·trices ({{POSTCODE}}) pour vous demander instamment de soutenir l''interdiction de l''abattage sans étourdissement pour les animaux d''élevage au Royaume-Uni.

La loi actuelle exige un étourdissement préalable avant l''abattage pour minimiser la souffrance animale. Cependant, des exemptions religieuses ont permis qu''en 2024 seulement, 26,7 millions de poulets, 3,1 millions de moutons et 35 000 bovins soient abattus en pleine conscience.

Je vous demande de soutenir les mesures suivantes :
• Supprimer l''exemption religieuse générale au profit d''un système de permis strict
• Rendre obligatoire l''étiquetage de tous les produits carnés
• Interdire les exportations de produits issus de l''abattage sans étourdissement
• Imposer des rapports gouvernementaux réguliers sur le bien-être à l''abattoir

Je vous remercie de votre engagement auprès de nos concitoyens.

Bien à vous,
{{FIRST_NAME}} {{LAST_NAME}}
{{POSTCODE}}',

  'dQw4w9WgXcQ',
  'DEFRA',
  1,
  0,
  strftime('%s', 'now')
);
