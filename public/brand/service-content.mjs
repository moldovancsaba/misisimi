export const business = {
  brand: 'misisimi',
  operator: 'Moldován Csaba Kft.',
  email: 'hello@misisimi.com',
};

export const pricing = { diagnostic: 750, buildFrom: 2900, supportFrom: 390 };
export const calculator = {
  weeks: 52,
  hours: { min: 0, max: 400, initial: 20 },
  cost: { min: 0, max: 200, initial: 30 },
  share: { min: 0, max: 100, initial: 40 },
};

const trackValues = ['General Diagnostic', 'Support Triage', 'Ops Automation', 'Commercial Forecasting'];
export const formatNumber = (language, value) =>
  new Intl.NumberFormat(language === 'hu' ? 'hu-HU' : 'en-GB', { maximumFractionDigits: 1 }).format(value);

export function formatPrice(language, amount) {
  const number = formatNumber(language, amount);
  return language === 'hu' ? `${number} €` : `€${number}`;
}

export function estimate(hours, hourlyCost, percent) {
  const annualHours = hours * calculator.weeks * (percent / 100);
  return { annualHours, annualValue: annualHours * hourlyCost };
}

export function serviceContent(language) {
  const hu = language === 'hu';
  const price = amount => formatPrice(language, amount);
  const copy = hu ? {
    request: 'Kérj 48 órás diagnosztikát',
    timing: 'A 48 óra akkor indul, amikor megállapodtunk a feladat terjedelméről, és megkaptuk a szükséges anyagokat.',
    draft: `A gomb megnyit egy e-mail-piszkozatot a ${business.email} címre. A megkeresés elküldéséhez küldd el a levelet a levelezőprogramodból.`,
    prepare: 'E-mail-piszkozat előkészítése',
    track: 'Diagnosztikai terület', name: 'Név', email: 'Munkahelyi e-mail',
    problem: 'Mi lassítja a csapatod munkáját?',
    subject: '48 órás diagnosztikai megkeresés', hourUnit: 'óra', faq: 'Egyenes válaszok',
    privacy: 'Adatkezelés',
    privacyPath: '/privacy/hu',
    noScript: 'A megkeresést közvetlenül e-mailben is elküldheted.',
    trackLabels: ['Általános diagnosztika','Ügyfélszolgálati osztályozás','Működési automatizálás','Üzleti előrejelzés'],
    questions: [
      ['Valóban fix a terjedelem?', 'Igen. A diagnosztika és az ezt követő megvalósítás terjedelmét és átvételi feltételeit előre rögzítjük.'],
      ['Mit kapok 48 óra után?', 'Egy döntési tervet kapsz arról, hogy érdemes-e megvalósítani az első, legnagyobb hatású munkafolyamatot. A felmérés és a specifikáció akkor is a tiéd, ha mással valósítod meg.'],
      ['Kell havidíjat fizetnem?', 'A diagnosztika egyszeri, fix díj. A megvalósításra a felmérés után adunk fix árajánlatot. A folyamatos támogatás külön szolgáltatás.'],
      ['Mi van, ha nem kell AI?', 'Megmondjuk. Ha egy egyszerűbb szabály vagy automatizálás jobban megoldja a problémát, azt javasoljuk.'],
      ['Mennyibe kerül?', `A diagnosztika fix díja ${price(pricing.diagnostic)}, amely levonódik a megvalósítás árából. A megvalósítás ${price(pricing.buildFrom)}-tól, az üzemeltetés havi ${price(pricing.supportFrom)}-tól indul.`],
    ],
  } : {
    request: 'Request a 48-hour diagnostic',
    timing: 'The 48 hours start once we agree on the scope and receive the materials we need.',
    draft: `This opens an email draft to ${business.email}. Send it from your email app to submit the request.`,
    prepare: 'Prepare email draft', track: 'Diagnostic track', name: 'Name', email: 'Work email',
    problem: 'What is slowing your team down?',
    subject: '48-hour diagnostic enquiry', hourUnit: 'h', faq: 'Straight answers',
    privacy: 'Privacy',
    privacyPath: '/privacy',
    noScript: 'You can send your enquiry by email.',
    trackLabels: trackValues,
    questions: [
      ['Is the scope fixed?', 'Yes. We agree on the scope and acceptance criteria for the diagnostic and any subsequent build before work starts.'],
      ['What do I receive after 48 hours?', 'You receive a plan and a recommendation on whether to build your first high-impact workflow. You keep the assessment and specification even if you choose another partner.'],
      ['Do I need a monthly subscription?', 'The diagnostic is a one-off fixed fee. We quote the build after the assessment. Ongoing support is available separately.'],
      ['What if we don’t need AI?', 'We’ll tell you. If a simpler rule or automation solves the problem better, we’ll recommend it.'],
      ['What does it cost?', `The diagnostic is ${price(pricing.diagnostic)}, credited toward your build. Builds start at ${price(pricing.buildFrom)} and ongoing support starts at ${price(pricing.supportFrom)} per month.`],
    ],
  };

  return {
    ...copy,
    tracks: trackValues.map((value, i) => ({ value, label: copy.trackLabels[i] })),
  };
}

export function enquiryUrl(language, fields) {
  const copy = serviceContent(language);
  const track = copy.tracks.find(({ value }) => value === fields.track);
  const lines = [
    `${copy.track}: ${track?.label ?? copy.tracks[0].label}`,
    `${copy.name}: ${fields.name}`,
    `${copy.email}: ${fields.email}`,
    '',
    copy.problem,
    fields.bottleneck,
  ];
  return `mailto:${business.email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
