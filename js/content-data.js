/* ==========================================================================
   KI-PFOTEN & PIXEL – ZENTRALE INHALTS-DATEN
   --------------------------------------------------------------------------
   Alle Projekte, Workflows, Videos/Reels und Lern-Module liegen hier zentral.
   NEUE EINTRÄGE IN SEKUNDEN:
   1. Projekt:   In SITE_DATA.projects ein Objekt wie unten einfügen.
      Pflichtfelder: id, status ("LIVE" | "DEMNÄCHST" | "GEPLANT"),
      tags (aus SITE_DATA.filters, ohne "Alle"), title, description,
      highlights (Array), links (Array aus {label, url}), icon.
   2. Workflow:  In SITE_DATA.workflows einfügen (tags, title, format,
      description, items, links).
   3. Video:     Social-Karte in SITE_DATA.videos.socials ergänzen.
      Das Hauptvideo steht unter SITE_DATA.videos.featured.
   4. Lernmodul: In SITE_DATA.learn einfügen (topic, title, tags, level,
      status, description, bullets).
   5. Filter:    Neue Filterkategorie in SITE_DATA.filters ergänzen und in
      den Einträgen unter "tags" verwenden.
   ========================================================================== */
window.KPP_DATA = {
  meta: {
    name: "KI-Pfoten & Pixel",
    shortName: "KPP",
    tagline: "KI-Infusion statt Kaffee – 100 % lokale KI, PC-Automatisierung & kreative Workflows",
    description: "KI-Pfoten & Pixel ist das IT- & KI-Portal von Exitus55: lokale KI-Assistenten, ComfyUI-Multi-GPU-Workflows, Automatisierung, Lernvideos und kreative Medienprojekte.",
    url: "https://exitus55.github.io",
    github: "https://github.com/Exitus55/JARVIS",
    release: "https://github.com/Exitus55/JARVIS/releases/tag/v1.0.0",
    year: 2026
  },

  /* Erlaubte Filter – Reihenfolge entspricht den Tabs auf der Website */
  filters: ["Alle", "KI-Assistenten", "ComfyUI & Medien", "IT & Automation", "In Planung"],

  /* ------------------------------------------------------------------------
     PROJEKTE (Aktiv & Roadmap)
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: "polylaunch",
      status: "LIVE",
      tags: ["KI-Assistenten", "IT & Automation"],
      icon: "launch",
      title: "PolyLaunch – Multi-App-Manager für KI-Tools",
      subtitle: "Mehrere KI-Desktops & CLIs parallel – jedes Profil mit eigenem Datenordner",
      year: "2026",
      description: "Warum PolyLaunch? KI-Tools sind heute ein Zoo aus Desktops, CLIs und lokalen Servern: Claude Desktop, Claude Code, Codex, OpenCode, OpenClaw, Qwen, Aider, Ollama, Orca, Strata, Bionic … jedes mit eigenem Login, eigenem Konfigordner, eigenem Terminal. Wer produktiv mit mehreren arbeitet, braucht mehrere Instanzen derselben App – zwei Claude-Accounts, drei Projekte in Codex, parallel einen Agenten und einen Reviewer. PolyLaunch macht daraus eine einzige Kommandozentrale: multifunktional, lokal, kostenlos, Open Source (MIT).",
      highlights: [
        "Ein Ort für alles: alle KI-Programme erkennen, starten, stoppen, überwachen – per Button, Hotkey, Tray oder Set",
        "Echte Multifunktionalität: Multi-Desktop (beliebig viele Instanzen je App, getrennte Datenordner/Logins), Multi-Assistenten, Multi-Profile, Multi-Terminals",
        "Weniger Reibung: QuickPrompt Strg+Alt+Q, Profil-Sets für Arbeits-Bundles, Sitzung wiederherstellen",
        "Lokal, sicher & Open Source (MIT): keine Cloud, keine Registrierung, keine Telemetrie – inkl. DPAPI-Schutz für sensible Einträge",
        "Mitwachsend: Auto-Erkennung von 16+ Tools inkl. Startmenü-Scan – neue KI-Tools sind sofort im Manager"
      ],
      screens: [
        { src: "assets/projects/polylaunch/01_main_dark.png", caption: "Hauptfenster dunkel – laufende Profile leuchten, 15 Tools erkannt" },
        { src: "assets/projects/polylaunch/02_main_light.png", caption: "Helles Design (Orange) – 4 Designs × Hell/Dunkel" },
        { src: "assets/projects/polylaunch/03_settings_themes.png", caption: "Einstellungen: Design-Karten, Sprache DE/EN, Hotkey-Status, Update-Check" },
        { src: "assets/projects/polylaunch/04_profile_dialog.png", caption: "Profil-Dialog: Befehl, Umgebung, Arbeitsordner, Startverzögerung" },
        { src: "assets/projects/polylaunch/05_help.png", caption: "Zweisprachige Hilfe (Deutsch / English)" },
        { src: "assets/projects/polylaunch/06_quickprompt.png", caption: "QuickPrompt mit Verlauf – Strg+Alt+Q" },
        { src: "assets/projects/polylaunch/07_profile_set.png", caption: "Profil-Set „Arbeit“ – startet mehrere Profile per Klick oder Autostart" }
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Exitus55/PolyLaunch", style: "primary", external: true },
        { label: "Windows Release 0.3.0", url: "https://github.com/Exitus55/PolyLaunch/releases/tag/v0.3.0", style: "orange", external: true }
      ]
    },
    {
      id: "carson",
      status: "LIVE",
      tags: ["KI-Assistenten", "IT & Automation"],
      icon: "jarvis",
      title: "C.A.R.S.O.N – Modularer KI-Assistent",
      subtitle: "J.A.R.V.I.S.-System für Windows",
      year: "2026",
      description: "Voll lokaler deutschsprachiger KI-Assistent mit 3D-Sci-Fi-HUD, Wake-Word, Sprachsteuerung, Langzeitgedächtnis, Multi-GPU-Trennung und Hybrid-Cloud-Modus. Läuft auf schwachen CPUs ebenso wie auf Dual-GPU-Setups.",
      highlights: [
        "100 % lokal mit Ollama & faster-whisper",
        "3D-HUD, Wake-Word & Sprachsteuerung",
        "ComfyUI-, Smart-Home- & Automationstools",
        "Open Source auf GitHub + 1-Klick-Windows-Release"
      ],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Exitus55/JARVIS", style: "primary", external: true },
        { label: "Windows Release v1.0.0", url: "https://github.com/Exitus55/JARVIS/releases/tag/v1.0.0", style: "orange", external: true }
      ]
    },
    {
      id: "video-pipeline",
      status: "DEMNÄCHST",
      tags: ["ComfyUI & Medien", "In Planung"],
      icon: "video",
      title: "Lokale Bild- & Video-Pipeline",
      subtitle: "ComfyUI trifft Automatisierung",
      year: "Roadmap",
      description: "Ein durchgängiger Workflow von der Idee über ComfyUI bis zum fertigen Kurzvideo – mit Vorlagen, Prompt-Bausteinen und automatischem Schnitt.",
      highlights: [
        "ComfyUI-Workflows als wiederverwendbare Templates",
        "Automatisierte Bild- und Videogenerierung",
        "9:16-Export für Shorts & Reels"
      ],
      links: []
    },
    {
      id: "home-lab",
      status: "DEMNÄCHST",
      tags: ["IT & Automation", "In Planung"],
      icon: "server",
      title: "Home-Lab & Smart-Automation Baukasten",
      subtitle: "Wenn der PC mitdenkt",
      year: "Roadmap",
      description: "Praxisnahe Automatisierungen für Windows, Heimnetz und lokale Dienste: Backup-Routinen, Geräte-Steuerung, Monitoring und self-hosted Tools.",
      highlights: [
        "Lokale Dienste & Heimnetz-Automation",
        "Skripte für wiederkehrende IT-Aufgaben",
        "Monitoring & Status-Dashboards"
      ],
      links: []
    },
    {
      id: "lernpfad",
      status: "GEPLANT",
      tags: ["KI-Assistenten", "In Planung"],
      icon: "learn",
      title: "KI-Lernpfad für Einsteiger",
      subtitle: "Von null auf lokal",
      year: "Roadmap",
      description: "Schritt-für-Schritt-Reihe: Lokale Modelle installieren, Prompts schreiben, erste Automatisierungen bauen und eigene Assistenten verstehen.",
      highlights: [
        "Verständliche Erklärvideos & Checklisten",
        "Praktische Mini-Projekte zum Mitmachen",
        "Fokus auf Datenschutz und lokale Kontrolle"
      ],
      links: []
    }
  ],

  /* ------------------------------------------------------------------------
     WORKFLOWS, SKRIPTE & PROMPTS
     ------------------------------------------------------------------------ */
  workflows: [
    {
      id: "multigpu-characterswap",
      tags: ["ComfyUI & Medien", "KI-Assistenten"],
      icon: "nodes",
      format: "ComfyUI JSON",
      status: "Archiv verfügbar",
      title: "ComfyUI Multi-GPU Charakter-Swap",
      description: "Workflow-Sammlung für Charakterwechsel, Motion-Transfer und Animal-Lipsync – mit getrennter GPU-Auslastung für Bild- und Videopipelines.",
      items: ["MiniMax H3 CharakterSwap", "WAN 2.2 I2V Dance", "WAN VACE Pose-Transfer", "SCAIL2 MultiGPU"],
      links: [{ label: "GitHub-Projekt ansehen", url: "https://github.com/Exitus55/JARVIS", style: "primary", external: true }]
    },
    {
      id: "qwen-aio",
      tags: ["ComfyUI & Medien"],
      icon: "image",
      format: "ComfyUI JSON",
      status: "Archiv verfügbar",
      title: "Qwen-AIO & Bild-Workflows",
      description: "Qwen-Image-Edit Multi-GPU, Character-Sheets, Flux-Klein-Referenzen und Bildanalyse – als versionierte Workflow-Reihe.",
      items: ["Qwen-Image-Edit Multi-GPU", "Character-Sheet-Generator", "Flux Klein Referenz", "Bildanalyse & Prompt-Bau"],
      links: [{ label: "GitHub-Projekt ansehen", url: "https://github.com/Exitus55/JARVIS", style: "primary", external: true }]
    },
    {
      id: "carson-scripts",
      tags: ["IT & Automation", "KI-Assistenten"],
      icon: "terminal",
      format: "Python & Batch",
      status: "Open Source",
      title: "C.A.R.S.O.N Automations-Skripte",
      description: "Installer-Wizard, Setup-Konfiguration, Start-Skripte und lokale Windows-Automatisierungen für den eigenen KI-Assistenten.",
      items: ["1-Klick-Installer (INSTALL.bat)", "Setup-Wizard & Cloud-Provider", "Start- & Backup-Skripte", "Lokale Konfigurations-Tools"],
      links: [
        { label: "GitHub Repository", url: "https://github.com/Exitus55/JARVIS", style: "primary", external: true },
        { label: "Release v1.0.0", url: "https://github.com/Exitus55/JARVIS/releases/tag/v1.0.0", style: "orange", external: true }
      ]
    },
    {
      id: "prompt-library",
      tags: ["ComfyUI & Medien", "KI-Assistenten"],
      icon: "prompt",
      format: "Markdown / JSON",
      status: "Im Aufbau",
      title: "Prompt-Sammlungen & Vorlagen",
      description: "System-Prompts, Video-Drehbücher, Prompt-Stile und Vorlagen für lokale LLMs, Bildgenerierung und kreative Workflows.",
      items: ["System- & Tool-Prompts", "YouTube-Drehbücher", "Prompt-Stile & Ideen-Bausteine", "Video- & Reel-Konzepte"],
      links: [{ label: "GitHub-Projekt ansehen", url: "https://github.com/Exitus55/JARVIS", style: "primary", external: true }]
    },
    {
      id: "video-pipeline-tools",
      tags: ["ComfyUI & Medien", "IT & Automation"],
      icon: "film",
      format: "FFmpeg / Python",
      status: "Praxis-Toolkit",
      title: "Master- & Reel-Produktionspipeline",
      description: "Vom Rohschnitt zum fertigen YouTube-Master und 9:16-Reel: FFmpeg-Filter, 2K-Sharp, Intro/Outro-Branding und Audio-Sync.",
      items: ["2K-Sharp Mastering", "9:16 Promo-Reel Layout", "Intro- & Outro-Automation", "Audio- & Schnitt-Audit"],
      links: [{ label: "Video-Vorstellung ansehen", url: "https://youtu.be/m6H4BUs7eBQ", style: "orange", external: true }]
    }
  ],

  /* ------------------------------------------------------------------------
     VIDEOS, SHORTS & REELS
     ------------------------------------------------------------------------ */
  videos: {
    featured: {
      title: "C.A.R.S.O.N – KI-Infusion 0 % Zucker",
      subtitle: "Die komplette Vorstellung: lokaler KI-Assistent, 3D-HUD, Sprachsteuerung & Live-Demo",
      embedUrl: "https://www.youtube.com/embed/m6H4BUs7eBQ",
      watchUrl: "https://youtu.be/m6H4BUs7eBQ",
      description: "Erlebe C.A.R.S.O.N im Einsatz: komplett lokal, mit Sprachsteuerung, Multi-GPU-Trennung, ComfyUI-Anbindung und Studio-Crew. Kein Datenabfluss, kein Cloud-Zwang – 100 % KI-Infusion ohne Zucker.",
      tags: ["KI-Assistenten", "ComfyUI & Medien"]
    },
    socials: [
      { platform: "YouTube", icon: "youtube", url: "https://youtu.be/m6H4BUs7eBQ", cta: "Hauptvideo ansehen", note: "Vorstellung & Tutorials", tags: ["KI-Assistenten"], color: "red" },
      { platform: "TikTok", icon: "tiktok", url: "https://www.tiktok.com/tiktokstudio", cta: "TikTok Studio öffnen", note: "Shorts, Reels & Behind-the-Scenes", tags: ["ComfyUI & Medien"], color: "pink" },
      { platform: "Instagram Reels", icon: "instagram", url: "https://www.instagram.com", cta: "Instagram öffnen", note: "Kreative Reels & Einblicke", tags: ["ComfyUI & Medien"], color: "violet" },
      { platform: "Facebook Reels", icon: "facebook", url: "https://www.facebook.com", cta: "Facebook / Meta Business", note: "Community & Video-Posts", tags: ["IT & Automation"], color: "blue" },
      { platform: "X (Twitter)", icon: "x", url: "https://x.com", cta: "X öffnen", note: "News, Releases & Tech-Talk", tags: ["IT & Automation"], color: "light" }
    ]
  },

  /* ------------------------------------------------------------------------
     LERN-HUB – Themenbereiche & Tutorials
     ------------------------------------------------------------------------ */
  learn: [
    {
      id: "llm-grundlagen",
      topic: "Lokale LLMs",
      tags: ["KI-Assistenten"],
      level: "Einsteiger",
      status: "Geplant",
      duration: "ca. 10 Min.",
      title: "Lokale LLMs verstehen & installieren",
      description: "Was ist ein lokales Sprachmodell, welche Modelle laufen auf CPU oder GPU und wie startest du Ollama in wenigen Minuten?",
      bullets: ["Ollama & Modellgrößen verstehen", "VRAM/RAM richtig einschätzen", "Datenschutz & Offline-Betrieb"]
    },
    {
      id: "llm-prompting",
      topic: "Lokale LLMs",
      tags: ["KI-Assistenten"],
      level: "Einsteiger",
      status: "Geplant",
      duration: "ca. 12 Min.",
      title: "Prompting & Persona für lokale Assistenten",
      description: "Wie du klare System-Prompts schreibst, Antworten zuverlässig steuerst und deinen Assistenten mit eigenem Wissen erweiterst.",
      bullets: ["System- & Tool-Prompts", "Kontext- und Gedächtnis-Bausteine", "Typische Prompt-Fehler vermeiden"]
    },
    {
      id: "comfy-grundlagen",
      topic: "ComfyUI-Praxis",
      tags: ["ComfyUI & Medien"],
      level: "Einsteiger",
      status: "Geplant",
      duration: "ca. 15 Min.",
      title: "ComfyUI-Grundlagen & Node-Workflows",
      description: "Der Einstieg in die nodebasierte KI-Pipeline: Modelle, Sampler, LoRAs und eigene Workflows verstehen und aufbauen.",
      bullets: ["Nodes & Verbindungen", "Text-to-Image & Image-to-Image", "Workflows sauber speichern"]
    },
    {
      id: "comfy-multigpu",
      topic: "ComfyUI-Praxis",
      tags: ["ComfyUI & Medien", "In Planung"],
      level: "Fortgeschritten",
      status: "In Planung",
      duration: "ca. 18 Min.",
      title: "Multi-GPU & Charakter-Workflows",
      description: "Zwei Grafikkarten sinnvoll aufteilen, Charakter-Swaps vorbereiten und Video-Pipelines mit mehreren Modellen kombinieren.",
      bullets: ["GPU-Trennung & Speicherlimits", "Charakter-Sheets & Referenzen", "Video- und Animations-Workflows"]
    },
    {
      id: "python-automation",
      topic: "Python & Automation",
      tags: ["IT & Automation"],
      level: "Einsteiger",
      status: "Geplant",
      duration: "ca. 14 Min.",
      title: "Python & Windows-Automation",
      description: "Wiederkehrende Aufgaben am PC automatisieren: Dateien sortieren, Programme starten, Web-APIs abfragen und Status überwachen.",
      bullets: ["Python-Grundlagen für die Praxis", "Windows-Aufgaben per Skript", "APIs & JSON verstehen"]
    },
    {
      id: "assistent-bauen",
      topic: "Python & Automation",
      tags: ["IT & Automation", "In Planung"],
      level: "Fortgeschritten",
      status: "In Planung",
      duration: "ca. 20 Min.",
      title: "Vom Skript zum eigenen KI-Assistenten",
      description: "Bausteine kombinieren: Webserver, lokale LLM-Anbindung, Spracheingabe und Tools – Schritt für Schritt zum eigenen Assistenten.",
      bullets: ["Architektur & Projektstruktur", "Lokale vs. Cloud-Anbindung", "Sicherheit & Datenschutz"]
    }
  ],

  /* ------------------------------------------------------------------------
     KONTAKT & IDEEN-FORMULAR
     - provider:            "web3forms" (aktiv) oder "formspree"
     - web3formsAccessKey:  öffentlicher Web3Forms-Formular-Key (kein Secret)
     - formspreeEndpoint:   Alternative, z. B. "https://formspree.io/f/DEINE_FORM_ID"
     - fallbackEmail:       Kontakt-E-Mail für den mailto-Fallback
     ------------------------------------------------------------------------ */
  contact: {
    provider: "web3forms",
    web3formsAccessKey: "6e5a6fdb-2684-4eb3-9a92-c7e16420ed72",
    formspreeEndpoint: "https://formspree.io/f/DEINE_FORM_ID",
    fallbackEmail: "DEINE_EMAIL@DOMAIN.DE",
    categories: ["Projekt-Idee einreichen", "IT-Frage", "Feedback", "Kooperation"],
    formNote: "Das Formular sendet direkt über Web3Forms. Alternativ kannst du uns per E-Mail-Fallback schreiben."
  }
};
