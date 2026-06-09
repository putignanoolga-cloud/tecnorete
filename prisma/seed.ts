import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Admin user
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || "Admin123!",
    12
  );
  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || "admin@tecnorete.com" },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || "admin@tecnorete.com",
      name: "Super Admin",
      password: hashedPassword,
      role: "SUPER_ADMIN",
    },
  });
  console.log("✅ Admin user created:", admin.email);

  // Site settings
  const siteSettings = [
    {
      key: "general",
      value: {
        name: "TecnoRete CMS",
        tagline: "Il tuo sito web professionale",
        logo: "",
        favicon: "",
      },
    },
    {
      key: "theme",
      value: {
        primaryColor: "#6366f1",
        secondaryColor: "#8b5cf6",
        accentColor: "#f59e0b",
        fontHeading: "Inter",
        fontBody: "Inter",
        buttonStyle: "rounded",
        headerStyle: "solid",
        darkMode: false,
      },
    },
    {
      key: "contact",
      value: {
        email: "info@example.com",
        phone: "+39 000 000 0000",
        address: "Via Roma 1, 00100 Roma RM",
        hours: "Lun-Ven 9:00-18:00",
        mapsEmbed: "",
      },
    },
    {
      key: "social",
      value: [
        { platform: "Facebook", url: "", icon: "facebook" },
        { platform: "Instagram", url: "", icon: "instagram" },
        { platform: "Twitter", url: "", icon: "twitter" },
        { platform: "LinkedIn", url: "", icon: "linkedin" },
      ],
    },
    {
      key: "footer",
      value: {
        description: "La tua descrizione aziendale qui.",
        copyright: `© ${new Date().getFullYear()} TecnoRete CMS. Tutti i diritti riservati.`,
        columns: [
          {
            title: "Navigazione",
            links: [
              { label: "Home", url: "/" },
              { label: "Prodotti", url: "/products" },
              { label: "Chi siamo", url: "/about" },
              { label: "Contatti", url: "/contact" },
            ],
          },
          {
            title: "Supporto",
            links: [
              { label: "FAQ", url: "#" },
              { label: "Privacy Policy", url: "#" },
              { label: "Termini di servizio", url: "#" },
            ],
          },
        ],
      },
    },
  ];

  for (const setting of siteSettings) {
    await prisma.site.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log("✅ Site settings created");

  // Homepage
  const homepage = await prisma.page.upsert({
    where: { slug: "/" },
    update: {},
    create: {
      title: "Home",
      slug: "/",
      description: "Pagina principale del sito",
      published: true,
      isSystem: true,
      metaTitle: "TecnoRete CMS - Home",
      metaDesc: "Benvenuto nel nostro sito web professionale",
    },
  });

  const heroSection = await prisma.section.findFirst({
    where: { pageId: homepage.id, type: "hero" },
  });
  if (!heroSection) {
    await prisma.section.createMany({
      data: [
        {
          pageId: homepage.id,
          type: "hero",
          title: "Hero",
          order: 0,
          content: {
            backgroundType: "gradient",
            backgroundUrl: "",
            overlay: false,
            overlayOpacity: 0.5,
            title: "Benvenuto nel tuo nuovo sito",
            subtitle: "Un CMS potente e flessibile per qualsiasi tipo di attività. Personalizza ogni elemento senza scrivere codice.",
            ctaText: "Scopri di più",
            ctaUrl: "/products",
            ctaSecondaryText: "Contattaci",
            ctaSecondaryUrl: "/contact",
            align: "center",
          },
        },
        {
          pageId: homepage.id,
          type: "features",
          title: "Caratteristiche",
          order: 1,
          content: {
            title: "Perché sceglierci",
            subtitle: "Offriamo soluzioni complete per il tuo business",
            columns: 3,
            items: [
              { icon: "Zap", title: "Veloce", description: "Prestazioni ottimizzate per un'esperienza utente eccellente.", color: "#6366f1" },
              { icon: "Shield", title: "Sicuro", description: "Protezione avanzata dei dati con autenticazione robusta.", color: "#8b5cf6" },
              { icon: "Palette", title: "Personalizzabile", description: "Modifica ogni aspetto del sito dal pannello di controllo.", color: "#f59e0b" },
              { icon: "Smartphone", title: "Responsive", description: "Design ottimizzato per tutti i dispositivi e schermi.", color: "#10b981" },
              { icon: "BarChart", title: "Analytics", description: "Tieni traccia delle performance del tuo sito.", color: "#ef4444" },
              { icon: "Globe", title: "SEO Ready", description: "Ottimizzato per i motori di ricerca fin dal primo giorno.", color: "#3b82f6" },
            ],
          },
        },
        {
          pageId: homepage.id,
          type: "about",
          title: "Chi siamo",
          order: 2,
          content: {
            title: "La nostra storia",
            subtitle: "Chi siamo",
            text: "Siamo un team appassionato di professionisti dedicati a creare soluzioni digitali di alta qualità. Con anni di esperienza nel settore, aiutiamo le aziende a crescere online.",
            image: "",
            imageAlt: "Il nostro team",
            imagePosition: "right",
            ctaText: "Scopri di più",
            ctaUrl: "/about",
            stats: [
              { value: "500+", label: "Clienti soddisfatti" },
              { value: "10+", label: "Anni di esperienza" },
              { value: "50+", label: "Progetti completati" },
            ],
          },
        },
        {
          pageId: homepage.id,
          type: "products",
          title: "Prodotti in evidenza",
          order: 3,
          content: {
            title: "I nostri prodotti",
            subtitle: "Scopri la nostra selezione",
            limit: 6,
            showPrice: true,
            showButton: true,
            buttonText: "Acquista ora",
            featured: true,
          },
        },
        {
          pageId: homepage.id,
          type: "testimonials",
          title: "Testimonianze",
          order: 4,
          content: {
            title: "Cosa dicono di noi",
            subtitle: "Le opinioni dei nostri clienti",
            items: [
              { name: "Marco Rossi", role: "CEO", company: "Azienda XYZ", text: "Servizio eccellente! Il team è stato professionale e il risultato ha superato le nostre aspettative.", image: "", rating: 5 },
              { name: "Laura Bianchi", role: "Marketing Manager", company: "Startup ABC", text: "Finalmente un CMS intuitivo che posso gestire da sola. Consigliatissimo!", image: "", rating: 5 },
              { name: "Giuseppe Verdi", role: "Titolare", company: "Ristorante Da Mario", text: "Il sito ha aumentato le prenotazioni del 40%. Sono molto soddisfatto.", image: "", rating: 4 },
            ],
          },
        },
        {
          pageId: homepage.id,
          type: "gallery",
          title: "Galleria",
          order: 5,
          content: {
            title: "La nostra galleria",
            subtitle: "Sfoglia i nostri lavori",
            columns: 3,
            lightbox: true,
            items: [],
          },
        },
        {
          pageId: homepage.id,
          type: "contact_cta",
          title: "Contattaci",
          order: 6,
          content: {
            title: "Pronto a iniziare?",
            subtitle: "Contattaci oggi per una consulenza gratuita",
            ctaText: "Contattaci ora",
            ctaUrl: "/contact",
            backgroundType: "gradient",
            backgroundColor: "#6366f1",
            backgroundImage: "",
          },
        },
      ],
    });
  }
  console.log("✅ Homepage sections created");

  // Products page
  await prisma.page.upsert({
    where: { slug: "/products" },
    update: {},
    create: {
      title: "Prodotti",
      slug: "/products",
      published: true,
      isSystem: true,
      metaTitle: "I nostri prodotti",
      metaDesc: "Sfoglia il nostro catalogo prodotti",
    },
  });

  // About page
  await prisma.page.upsert({
    where: { slug: "/about" },
    update: {},
    create: {
      title: "Chi siamo",
      slug: "/about",
      published: true,
      isSystem: true,
      metaTitle: "Chi siamo",
      metaDesc: "Scopri la nostra storia e i nostri valori",
    },
  });

  // Contact page
  await prisma.page.upsert({
    where: { slug: "/contact" },
    update: {},
    create: {
      title: "Contatti",
      slug: "/contact",
      published: true,
      isSystem: true,
      metaTitle: "Contattaci",
      metaDesc: "Mettiti in contatto con noi",
    },
  });

  // Sample products
  const products = [
    {
      name: "Prodotto Premium A",
      slug: "prodotto-premium-a",
      description: "Descrizione dettagliata del prodotto premium A con tutte le sue caratteristiche.",
      price: 99.99,
      comparePrice: 129.99,
      images: [] as string[],
      videos: [] as string[],
      category: "Premium",
      tags: ["premium", "bestseller"] as string[],
      variants: [{ name: "Taglia", options: ["S", "M", "L", "XL"] }],
      specs: [{ label: "Materiale", value: "Alta qualità" }, { label: "Garanzia", value: "2 anni" }],
      featured: true,
      published: true,
    },
    {
      name: "Prodotto Standard B",
      slug: "prodotto-standard-b",
      description: "Il prodotto standard B offre un ottimo rapporto qualità-prezzo.",
      price: 49.99,
      images: [] as string[],
      videos: [] as string[],
      category: "Standard",
      tags: ["standard"] as string[],
      variants: [] as any[],
      specs: [] as any[],
      featured: true,
      published: true,
    },
    {
      name: "Prodotto Eco C",
      slug: "prodotto-eco-c",
      description: "Prodotto ecosostenibile realizzato con materiali riciclati.",
      price: 69.99,
      images: [] as string[],
      videos: [] as string[],
      category: "Eco",
      tags: ["eco", "sostenibile"] as string[],
      variants: [] as any[],
      specs: [] as any[],
      featured: false,
      published: true,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }
  console.log("✅ Sample products created");

  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
