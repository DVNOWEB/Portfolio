import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    debug: true,
    lng: 'en',
    resources: {
      sv: {
        translation: {
          headerSpan: 'Webbdesign och frontend av',
          headerSpan1: 'Frontendutvecklare',
          headerSpan2: 'Jag bygger tydliga, snabba och responsiva digitala upplevelser',
          headerP:
            'Jag hjälper företag att förverkliga sina idéer med moderna webbplatser och appar som är användarvänliga, professionellt utformade och fungerar på alla skärmar. Mitt fokus är tydlig design, välstrukturerad kod och lösningar som skapar värde för både kunden och användaren.',
          scrollDown: 'Skrolla ner',
          ctaDownload: 'Ladda ner CV',
          ctaTalk: 'Kontakta mig',
          // about
          aboutSpan: 'Om mig',
          aboutH2: 'Vem jag är',
          aboutH5: 'Bakgrund',
          aboutSmall: 'KYH Yrkeshögskola',
          aboutH6: 'Frontendutvecklare',
          aboutSmall1: 'DVNOWEB WEBBAGENTUR',
          aboutH6one: 'VD / grundare',
          aboutSmall2: 'sedan 2019',
          aboutH5one: 'Kunder',
          aboutSmall3: '20+ kunder i flera länder',
          aboutH5two: 'Projekt',
          aboutSmall4: '20+ färdiga webb- och appprojekt',
          aboutImageAlt: 'Porträtt av Dano Zaganjor',
          aboutP1:
            'Jag är frontendutvecklare och grundare av DVNOWEB. Jag skapar digitala lösningar som är enkla att förstå, lätta att använda och byggda med omsorg från första skiss till lansering.',
          aboutP2:
            'I varje projekt kombinerar jag designkänsla, teknisk förståelse och tydlig kommunikation. Målet är att bygga något som inte bara ser bra ut, utan också hjälper kunden att växa, spara tid och skapa förtroende online.',
          aboutBtn: 'Kontakta mig',
          // Skills
          skillsSpan: 'Tekniker och verktyg jag arbetar med',
          skillsH2: 'Mina färdigheter',
          skillsSmall: 'Erfaren',
          skillsSmall1: 'Mellannivå',
          skillsSmall2: 'Grundläggande',
          skillsAiAgents: 'AI-agenter',
          // Services
          servicesP1:
            'Jag hjälper företag med webbplatser, appar, design och teknisk rådgivning. Oavsett om du behöver bygga något nytt eller förbättra en befintlig lösning tar jag fram en tydlig plan som passar dina mål, din målgrupp och ditt varumärke.',
          servicesP2:
            'Målet är en genomarbetad, snabb och användarvänlig lösning som stödjer verksamhetens mål.',
          servicesH2: 'Tjänster',
          servicesH3: 'Frontendutveckling',
          listP:
            'Semantisk HTML och modern CSS för webbplatser som laddar snabbt, fungerar på alla skärmar och är enkla att vidareutveckla.',
          listP1:
            'JavaScript och Sass för interaktiva gränssnitt, smidiga användarflöden och genomarbetad design.',
          listP2:
            'React för skalbara webbappar och React Native för mobilappar till både iOS och Android.',
          listP3:
            'TypeScript och Next.js när projektet behöver bättre struktur, högre prestanda och stabilare kod.',
          listP4:
            'UI/UX-design i Figma med fokus på tydliga flöden, bra läsbarhet och gränssnitt som känns naturliga att använda.',
          listP5:
            'WordPress-lösningar anpassade efter kundens behov, från struktur och design till plugins, innehåll och lansering.',
          servicesH3one: 'Backendutveckling',
          listP6:
            'Node.js för effektiva serverlösningar och funktioner som kopplar ihop frontend med data och affärslogik.',
          listP7:
            'MongoDB och NoSQL för flexibel lagring av innehåll, användardata och applikationsinformation.',
          listP8:
            'Express och REST-API:er för tydliga integrationer mellan webbplats, app och externa tjänster.',
          servicesH3two: 'Arbetsmetodik',
          listP9:
            'Jag arbetar strukturerat med planering, prioritering och löpande kommunikation. Agila arbetssätt, Scrum, Kanban, versionshantering med Git och testning bidrar till tydliga processer och hög kvalitet.',
          servicesAiMethodology:
            'Jag använder AI-verktyg och AI-agenter som stöd för planering, kodutveckling och granskning. Jag granskar och testar resultatet innan det används i projektet.',
          servicesH3three: 'UI & UX-design',
          listP10:
            'Jag utgår från användarens behov och skapar flöden som är logiska, tillgängliga och enkla att följa.',
          listP11:
            'Jag bygger visuella system som känns professionella, konsekventa och lätta att utveckla vidare över tid.',
          // Portfolio
          portfolioSpan: 'Utvalda projekt',
          portfolioH2: 'Projekt',
          projectLiveDemo: 'Se projekt',
          projectGithub: 'GitHub',
          projectIos: 'App Store',
          projectWebsite: 'Webbplats',
          projectSoon: 'Kommer snart',
          projectAndroid: 'Google Play',
          projects: {
            fiffig: {
              title: 'FiffigAI',
              description: 'En datorapp för Mac och Windows som städar datorn och sorterar filer, kvitton och bilder utan att skicka dem till molnet.',
            },
            korkortsfokus: {
              title: 'Körkortsfokus',
              description: 'Körkortsteori i mobilen med övningsfrågor, slutprov och vägmärken för Sverige, Norge, Danmark och Finland.',
            },
            ludo: {
              title: 'Ludo & Yatzi',
              description: 'Tre familjespel i en app: Ludo, Yatzy och Amazing Race.',
            },
            classicon: {
              title: 'Classicon',
              description: 'Ett brädspel för hela familjen med städer, hus och tärningar.',
            },
            squishySlize: {
              title: 'Squishy Slize',
              description: 'Ett glatt pussel med färgglada, mjuka figurer.',
            },
            clurigo: {
              title: 'CluriGO',
              description: 'Elva sorters pussel i en app, nytt varje dag.',
            },
            jobaxs: {
              title: 'JobAXS',
              description: 'En modern rekryterings- och jobbplattform med tydliga flöden för kandidater och arbetsgivare.',
            },
            prisento: {
              title: 'Prisento',
              description: 'En mobilapp för iOS och Android med fokus på intuitiv navigering och en smidig användarupplevelse.',
            },
            eventBooking: {
              title: 'Fullstack-app för eventbokning',
              description: 'En bokningsplattform byggd med Next.js, TypeScript, Convex, Stripe, Clerk och Tailwind CSS.',
            },
            coworking: {
              title: 'Bokning för coworking',
              description: 'Ett fullstack-projekt för bokningar, byggt med Next.js, React, Tailwind CSS, Prisma, MongoDB och NextAuth.',
            },
            portfolio: {
              title: 'Min React-portfolio',
              description: 'En ren och personlig portfolio byggd med React, JavaScript och CSS.',
            },
            shoppingCart: {
              title: 'Kundvagn',
              description: 'En enkel och tydlig kundvagn byggd med React, TypeScript och Context API.',
            },
          },
          // Testimonials
          testimonialsSpan: 'Vad kunder säger',
          testimonialsH2: 'Recensioner',
          testimonials: [
            {
              id: 't1',
              avatar: 'AVT1',
              title: 'VD för VAconsulting',
              name: 'Vladan Andric',
              review:
                'DVNOWEB AB är lyhörda, kunniga och mycket professionella. De skapade en fantastisk webbplats för VAconsulting och gjorde hela processen trygg och smidig. För en småföretagare är den typen av stöd ovärderlig. De är dessutom kreativa och bra på att hitta lösningar som hjälper ett företag att sticka ut.',
            },
            {
              id: 't2',
              avatar: 'AVT2',
              title: 'VD för Hår3000',
              name: 'Gabriel Pulgu',
              review:
                'De är snabba, tydliga och mycket professionella. De har byggt vår webbplats två gånger, båda gångerna med ett resultat vi är väldigt nöjda med. Nu bygger de även vår nya webbshop, och hittills är jag mer än nöjd. Jag rekommenderar dem varmt.',
            },
            // More testimonials
          ],
          // Contact
          contactSpan: 'Har du ett projekt på gång?',
          contactH4: 'Telefon',
          contactH2: 'Kontakt',
          contactA1: 'Skicka SMS',
          contactA2: 'Ring mig',
          contactA3: 'Skriv på WhatsApp',
          contactInput1: 'Ditt fullständiga namn',
          contactInput2: 'Din e-postadress',
          contactInput3: 'Ditt meddelande',
          contactBtn: 'Skicka förfrågan',
          contactAlertSuccess: 'Tack! Ditt meddelande har skickats.',
          contactAlertError: 'Ett fel uppstod. Försök igen.',
          // Footer
          footerA1: 'Skrolla upp',
          footerA2: 'Upp',
          footerA3: 'Om mig',
          footerA4: 'Färdigheter',
          footerA5: 'Tjänster',
          footerA6: 'Projekt',
          footerA7: 'Recensioner',
          footerA8: 'Kontakt',
          footerCopy: 'Alla rättigheter förbehållna.',
        },
      },
      en: {
        translation: {
          headerSpan: 'Web design and frontend by',
          headerSpan1: 'Frontend Developer',
          headerSpan2: 'I build clear, fast, and responsive digital experiences',
          headerP:
            'I help businesses bring their ideas to life with modern websites and apps that are easy to use, professionally designed, and work across all screen sizes. My focus is clear design, well-structured code, and solutions that create value for both clients and users.',
          scrollDown: 'Scroll down',
          ctaDownload: 'Download CV',
          ctaTalk: "Let's talk",
          // about
          aboutSpan: 'About me',
          aboutH2: 'Who I am',
          aboutH5: 'Background',
          aboutSmall: 'KYH Higher Vocational Education',
          aboutH6: 'Frontend developer',
          aboutSmall1: 'DVNOWEB WEB AGENCY',
          aboutH6one: 'CEO / Founder',
          aboutSmall2: 'since 2019',
          aboutH5one: 'Clients',
          aboutSmall3: '20+ clients across several countries',
          aboutH5two: 'Projects',
          aboutSmall4: '20+ completed web and app projects',
          aboutImageAlt: 'Portrait of Dano Zaganjor',
          aboutP1:
            'I am a frontend developer and the founder of DVNOWEB. I create digital products that are simple to understand, easy to use, and built with care from the first idea to launch.',
          aboutP2:
            'In every project, I combine design thinking, technical skill, and clear communication. The goal is to build something that not only looks good, but also helps the client grow, save time, and build trust online.',
          aboutBtn: 'Contact me',
          // Skills
          skillsSpan: 'Technologies and tools I work with',
          skillsH2: 'My skills',
          skillsSmall: 'Experienced',
          skillsSmall1: 'Intermediate',
          skillsSmall2: 'Basic',
          skillsAiAgents: 'AI agents',
          // Services
          servicesP1:
            'I help businesses with websites, apps, design, and technical guidance. Whether you need something new or want to improve an existing product, I create a clear plan around your goals, your audience, and your brand.',
          servicesP2:
            'The goal is a thoughtfully designed, fast, and user-friendly solution that supports your business goals.',
          servicesH2: 'Services',
          servicesH3: 'Frontend Development',
          listP:
            'Semantic HTML and modern CSS for websites that load fast, work on every screen, and are easy to maintain.',
          listP1:
            'JavaScript and Sass for interactive interfaces, smooth user flows, and polished visual details.',
          listP2:
            'React for scalable web applications and React Native for mobile apps on both iOS and Android.',
          listP3:
            'TypeScript and Next.js when a project needs stronger structure, better performance, and more reliable code.',
          listP4:
            'UI/UX design in Figma with a focus on clear flows, strong readability, and interfaces that feel natural to use.',
          listP5:
            'Custom WordPress solutions shaped around the client’s needs, from structure and design to plugins, content, and launch.',
          servicesH3one: 'Backend Development',
          listP6:
            'Node.js for efficient server-side features that connect the frontend with data and business logic.',
          listP7:
            'MongoDB and NoSQL for flexible storage of content, user data, and application information.',
          listP8:
            'Express and REST APIs for clear integrations between websites, apps, and external services.',
          servicesH3two: 'Working Methodology',
          listP9:
            'I work with structured planning, clear priorities, and regular communication. Agile practices, Scrum, Kanban, version control with Git, and testing support clear processes and high-quality delivery.',
          servicesAiMethodology:
            'I use AI tools and AI agents to support planning, coding, and code review. I review and test the results before using them in the project.',
          servicesH3three: 'UI & UX Design',
          listP10:
            'I start from the user’s needs and create flows that are logical, accessible, and easy to follow.',
          listP11:
            'I build visual systems that feel professional, consistent, and easy to develop further over time.',
          // Portfolio
          portfolioSpan: 'Selected work',
          portfolioH2: 'Projects',
          projectLiveDemo: 'View project',
          projectGithub: 'GitHub',
          projectIos: 'App Store',
          projectWebsite: 'Website',
          projectSoon: 'Coming soon',
          projectAndroid: 'Google Play',
          projects: {
            fiffig: {
              title: 'FiffigAI',
              description: 'A desktop app for Mac and Windows that tidies your computer and sorts files, receipts and photos without sending them to the cloud.',
            },
            korkortsfokus: {
              title: 'Körkortsfokus',
              description: 'Driving theory on your phone with practice questions, mock tests and road signs for Sweden, Norway, Denmark and Finland.',
            },
            ludo: {
              title: 'Ludo & Yatzi',
              description: 'Three family games in one app: Ludo, Yatzy and Amazing Race.',
            },
            classicon: {
              title: 'Classicon',
              description: 'A board game for the whole family with cities, houses and dice.',
            },
            squishySlize: {
              title: 'Squishy Slize',
              description: 'A cheerful puzzle with colourful, squishy figures.',
            },
            clurigo: {
              title: 'CluriGO',
              description: 'Eleven kinds of puzzle in one app, new every day.',
            },
            jobaxs: {
              title: 'JobAXS',
              description: 'A modern recruitment and job platform with clear flows for candidates and employers.',
            },
            prisento: {
              title: 'Prisento',
              description: 'A mobile app for iOS and Android with intuitive navigation and a smooth user experience.',
            },
            eventBooking: {
              title: 'Full-stack event booking app',
              description: 'A booking platform built with Next.js, TypeScript, Convex, Stripe, Clerk, and Tailwind CSS.',
            },
            coworking: {
              title: 'Coworking booking platform',
              description: 'A full-stack booking project built with Next.js, React, Tailwind CSS, Prisma, MongoDB, and NextAuth.',
            },
            portfolio: {
              title: 'My React portfolio',
              description: 'A clean and personal portfolio built with React, JavaScript, and CSS.',
            },
            shoppingCart: {
              title: 'Shopping cart',
              description: 'A simple and clear shopping cart built with React, TypeScript, and the Context API.',
            },
          },
          // Testimonials
          testimonialsSpan: 'What clients say',
          testimonialsH2: 'Reviews',
          testimonials: [
            {
              id: 't1',
              avatar: 'AVT1',
              title: 'CEO of VAconsulting',
              name: 'Vladan Andric',
              review:
                'DVNOWEB AB is responsive, knowledgeable, and highly professional. They created an excellent website for VAconsulting and made the whole process smooth and reliable. For a small business owner, that kind of support is invaluable. They are also creative and good at finding solutions that help a business stand out.',
            },
            {
              id: 't2',
              avatar: 'AVT2',
              title: 'CEO of Hår3000',
              name: 'Gabriel Pulgu',
              review:
                'They are fast, clear, and highly professional. They have built our website twice, both times with a result we are very happy with. They are now also building our new webshop, and so far I am more than satisfied. I highly recommend them.',
            },
            // More testimonials
          ],
          // Contact
          contactSpan: 'Have a project in mind?',
          contactH4: 'Phone',
          contactH2: 'Contact',
          contactA1: 'Send SMS',
          contactA2: 'Call me',
          contactA3: 'Message me on WhatsApp',
          contactInput1: 'Your full name',
          contactInput2: 'Your email address',
          contactInput3: 'Your message',
          contactBtn: 'Send request',
          contactAlertSuccess: 'Thanks! Your message has been sent.',
          contactAlertError: 'An error occurred. Please try again.',
          // Footer
          footerA1: 'Scroll up',
          footerA2: 'Top',
          footerA3: 'About me',
          footerA4: 'Skills',
          footerA5: 'Services',
          footerA6: 'Projects',
          footerA7: 'Reviews',
          footerA8: 'Contact',
          footerCopy: 'All rights reserved.',
        },
      },
    },
  })
