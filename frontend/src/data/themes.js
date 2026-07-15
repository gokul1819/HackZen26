const themes = [
  {
    icon: "👩‍🦰",
    title: "Women Safety & Security",
    description: "Develop technology-driven solutions to enhance safety in public spaces, workplaces, and digital environments through real-time tracking, alerts, and anomaly detection.",
    problems: [
      {
        id: "1.5",
        statement:
          "Online harassment, cyber-stalking, and digital abuse against women have increased dramatically with rising social media usage. Existing platforms lack real-time, proactive, and user-friendly tools to detect, prevent, and report such incidents effectively.",
        objective:
          "To develop an AI-powered web/mobile platform that detects signs of online harassment and cyber-stalking in real-time, provides automated safety warnings and protective measures, enables anonymous reporting with evidence preservation, and integrates with law enforcement and support organizations for faster response.",
      },
      {
        id: "1.6",
        statement:
          "Women working in gig economy roles (delivery, ride-hailing, home services) face unique safety risks due to isolated work environments, unpredictable locations, and lack of institutional support. Existing safety tools are not designed for gig workers.",
        objective:
          "To create a gig-worker safety web/mobile application that enables real-time location sharing with trusted contacts, provides automated safety checks during deliveries/rides, offers emergency SOS with direct alerts to platforms and authorities, and includes a community-based risk mapping system for high-danger zones.",
      },
    ],
  },
  {
    icon: "🔒",
    title: "Cybersecurity & Digital Trust",
    description: "Address critical threats in online services, financial transactions, deepfakes, and user privacy, establishing tools that foster confidence and security online.",
    problems: [
      {
        id: "2.5",
        statement:
          "Deepfake content and AI-generated fraudulent media are becoming sophisticated tools for financial fraud, identity theft, and misinformation. Current detection systems are not accessible to regular users or small organizations.",
        objective:
          "To build a user-friendly deepfake detection web/mobile platform that allows users to upload media files for authenticity verification, provides AI-based analysis of visual and audio anomalies, offers real-time warnings for suspicious content, and educates users on recognizing and preventing deepfake-related fraud.",
      },
      {
        id: "2.6",
        statement:
          "With increasing digital transactions, UPI and mobile payment frauds have surged in India. Most users lack awareness about detecting fraudulent links, fake payment alerts, and scammer tactics.",
        objective:
          "To develop an AI-powered payment fraud prevention web/mobile application that analyzes transaction messages and links for authenticity, provides real-time fraud risk scores, educates users through interactive scenarios, and enables instant reporting and blocking of suspicious transactions.",
      },
    ],
  },
  {
    icon: "🌍",
    title: "Disaster Management & Emergency Response",
    description: "Optimize emergency communication, real-time crisis tracking, hyper-local climate warning systems, and post-disaster care platforms to protect vulnerable lives.",
    problems: [
      {
        id: "3.5",
        statement:
          "Urban India faces increasing risks from heatwaves, extreme weather, and sudden climate events. Existing warning systems are not localized, timely, or actionable for vulnerable populations.",
        objective:
          "To create a hyper-local climate disaster alert web/mobile platform that uses real-time weather data and AI to predict localized risks, delivers personalized alerts to vulnerable communities (elderly, children, low-income), provides actionable guidance on protective measures, and integrates with local authorities for coordinated response.",
      },
      {
        id: "3.6",
        statement:
          "Mental health support during and after disasters is often overlooked, leading to long-term psychological trauma among affected populations. Existing mental health services are not accessible or disaster-specific.",
        objective:
          "To build a disaster-focused mental health web/mobile platform that provides immediate psychological support through chat and voice-based counselors, offers trauma-specific resources and coping strategies, connects users with local mental health professionals, and enables anonymous peer support groups for disaster survivors.",
      },
    ],
  },
  {
    icon: "🏙️",
    title: "Smart Cities & Urban Mobility",
    description: "Build greener, efficient, and better-connected urban infrastructure by solving air pollution tracking, traffic optimization, and last-mile transit issues.",
    problems: [
      {
        id: "4.5",
        statement:
          "Air pollution in Indian cities has reached critical levels, causing severe health impacts. Existing monitoring systems are sparse, not real-time, and lack personalized health guidance for citizens.",
        objective:
          "To develop an AI-powered air quality web/mobile platform that integrates real-time pollution data from multiple sources, provides hyper-local air quality predictions, offers personalized health recommendations based on vulnerability levels, and enables community-driven pollution reporting and mitigation actions.",
      },
      {
        id: "4.6",
        statement:
          "Last-mile connectivity for public transport in Indian cities remains inadequate, forcing reliance on private vehicles and increasing congestion. Existing solutions lack integration with informal transport and real-time demand data.",
        objective:
          "To create an integrated last-mile connectivity web/mobile platform that maps informal transport options (auto-rickshaws, e-rickshaws, bikes), uses AI to predict demand patterns and optimize routes, enables real-time booking and payment, and integrates with public transport schedules for seamless journeys.",
      },
    ],
  },
  {
    icon: "🤖",
    title: "AI for Social Impact",
    description: "Apply AI tools to address essential societal challenges, including regional language mental health support systems and smart agriculture intelligence.",
    problems: [
      {
        id: "5.5",
        statement:
          "Mental health awareness and access to counseling remain limited in rural and semi-urban India due to stigma, cost, and lack of professionals. Existing platforms are not tailored for Indian cultural contexts or vernacular languages.",
        objective:
          "To build an AI-powered mental health web/mobile platform that provides vernacular language support for counseling and self-help resources, uses conversational AI for initial screening and support, connects users with verified counselors through telemedicine, and offers anonymous peer support communities trained for Indian cultural sensitivity.",
      },
      {
        id: "5.6",
        statement:
          "Small and marginal farmers lack access to real-time market intelligence, price trends, and demand forecasting, leading to poor income decisions and exploitation by middlemen. Existing solutions are not localized or farmer-friendly.",
        objective:
          "To develop an AI-driven market intelligence web/mobile platform for farmers that provides real-time crop price data across markets, uses AI to predict demand trends, offers direct buyer-seller connection features, and delivers insights in regional languages with voice-based assistance for low-literacy users.",
      },
    ],
  },
  {
    icon: "♿",
    title: "Accessibility & Inclusive Technology",
    description: "Empower neurodivergent users and individuals with disabilities through creative assistive interfaces, adaptive organizers, and training platforms.",
    problems: [
      {
        id: "6.5",
        statement:
          "Neurodivergent individuals (autism, ADHD, learning disabilities) face significant barriers in accessing education, employment, and public services due to lack of inclusive digital interfaces and support tools.",
        objective:
          "To create an inclusive digital accessibility web/mobile platform that offers customizable interfaces for neurodivergent users, provides AI-based assistance for task organization and focus management, integrates with educational and employment platforms for inclusive design, and offers training resources for families and caregivers.",
      },
      {
        id: "6.6",
        statement:
          "Rural women with disabilities face compounded barriers in accessing education, healthcare, and livelihood opportunities due to infrastructure gaps, social stigma, and lack of accessible digital tools.",
        objective:
          "To develop a rural women with disabilities empowerment web/mobile platform that provides accessible educational content with voice and visual support, connects users with telehealth services and disability resources, offers skill training and livelihood opportunities with adapted interfaces, and builds community support networks for peer empowerment.",
      },
    ],
  },
];

export default themes;
