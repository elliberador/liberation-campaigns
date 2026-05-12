-- Migration: relabel the campaign from non-stun ban → mandatory labelling
UPDATE campaigns SET
  slug = 'label-halal-kosher-meat',
  title_en = 'Label all halal & kosher meat — it''s your right to know',
  title_fr = 'Étiqueter toute la viande halal et casher — c''est votre droit de savoir',
  description_en = 'Most halal and kosher meat in the UK is sold with no label. Millions of people are buying and eating it without their knowledge or consent. Write to your MP to support the Food Labelling (Halal and Kosher Meat) Bill at second reading on 10 July 2026.',
  description_fr = 'La plupart de la viande halal et casher vendue au Royaume-Uni n''est pas étiquetée. Des millions de personnes en consomment sans le savoir ni y consentir. Écrivez à votre député·e pour soutenir le Food Labelling (Halal and Kosher Meat) Bill à sa deuxième lecture le 10 juillet 2026.',
  email_subject = 'Please support the Food Labelling (Halal and Kosher Meat) Bill — second reading 10 July 2026',
  email_body_en =
'Dear {{MP_NAME}},

I am writing as one of your constituents ({{POSTCODE}}) to ask you to attend the second reading of the Food Labelling (Halal and Kosher Meat) Bill on 10 July 2026 and to vote in support of it.

This is a pro-consumer choice issue, not a religious one. Today, most halal and kosher meat is sold in UK supermarkets, restaurants, schools and hospitals with no indication of how the animal was slaughtered. Specifically:

• 72% of all sheep slaughtered in England & Wales are killed by halal method.
• 20–30% of all chickens in England & Wales are slaughtered under halal method.
• Yet Muslims account for 6.5% of the UK population (2021 census) and Jews for around 0.5%. The volume of religiously-slaughtered meat vastly exceeds plausible community demand — and the surplus is sold to the wider public unlabelled.

Clear labelling would respect every community equally. Muslims and Jews already require it to identify halal and kosher products. Sikhs are religiously forbidden from consuming them. Many Christians, atheists and animal-welfare advocates also want to know. We already label food as vegan, vegetarian, gluten-free, organic and free-range — slaughter method is simply one more honest line on the packet.

I would specifically ask you to support:
• Mandatory labelling of slaughter method on all meat sold in the UK
• Coverage of retail, restaurants, schools, hospitals and prisons — not just supermarkets
• Independent FSA monitoring and public reporting of label accuracy
• Plain-English wording with no euphemisms or hidden codes

Please attend the second reading on 10 July 2026 and vote for the bill. I would be grateful for a brief response indicating your position.

Yours sincerely,
{{FIRST_NAME}} {{LAST_NAME}}
{{POSTCODE}}',
  email_body_fr =
'Cher/Chère {{MP_NAME}},

Je vous écris en tant qu''électeur·trice ({{POSTCODE}}) pour vous demander d''assister à la deuxième lecture du Food Labelling (Halal and Kosher Meat) Bill le 10 juillet 2026 et de voter en sa faveur.

Il s''agit d''une question de choix du consommateur, et non d''une question religieuse. Aujourd''hui, la majorité de la viande halal et casher est vendue dans les supermarchés, restaurants, écoles et hôpitaux britanniques sans aucune indication sur la méthode d''abattage. Plus précisément :

• 72 % des moutons abattus en Angleterre et au Pays de Galles le sont par méthode halal.
• 20 à 30 % des poulets en Angleterre et au Pays de Galles sont abattus selon la méthode halal.
• Pourtant les musulmans représentent 6,5 % de la population britannique (recensement 2021) et les juifs environ 0,5 %. Le volume de viande issue de l''abattage religieux dépasse largement la demande communautaire plausible — et l''excédent est revendu au reste de la population sans étiquette.

Un étiquetage clair respecterait chaque communauté de façon égale. Les musulmans et les juifs en ont déjà besoin pour identifier les produits halal et casher. Les sikhs ont l''interdiction religieuse d''en consommer. Beaucoup de chrétiens, d''athées et de défenseurs du bien-être animal souhaitent également savoir. On étiquette déjà les aliments comme végans, végétariens, sans gluten, biologiques ou élevés en plein air — la méthode d''abattage n''est qu''une mention honnête supplémentaire.

Je vous demande de soutenir :
• L''étiquetage obligatoire de la méthode d''abattage sur toute viande vendue au Royaume-Uni
• Une application aux commerces, restaurants, écoles, hôpitaux et prisons — pas seulement aux supermarchés
• Une surveillance indépendante par la FSA et des rapports publics sur l''exactitude des étiquettes
• Un langage clair, sans euphémismes ni codes cachés

Je vous remercie d''assister à la deuxième lecture du 10 juillet 2026 et de voter pour le projet. Je vous serais reconnaissant·e d''une brève réponse indiquant votre position.

Bien à vous,
{{FIRST_NAME}} {{LAST_NAME}}
{{POSTCODE}}'
WHERE id = 'camp_nonstun_001';
