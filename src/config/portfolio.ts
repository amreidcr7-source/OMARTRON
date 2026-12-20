/**
 * CENTRALIZED BILINGUAL PORTFOLIO CONFIGURATION (EN / AR)
 * ---------------------------------------------------------------------------
 * Edit this single file to update Omar Eid Ibrahim Mohamed's personal photo,
 * bilingual copy, social links, contact endpoint, skills, services, and projects.
 */

export type Language = 'en' | 'ar';
export type ProjectCategory = 'All' | 'Automation' | 'Robotics' | 'Security' | 'IoT';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'All'>;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  technologies: string[];
  components: {
    en: string[];
    ar: string[];
  };
  /** Generated local image path, or null to display a precision SVG schematic */
  image: string | null;
  schematicVariant?: 'thermal' | 'robotics';
  /** Set true while entry serves as an editable template concept */
  isExample: boolean;
  /** Replace "" with real GitHub repository URL when ready */
  githubUrl: string;
}

export interface SkillItem {
  id: string;
  name: LocalizedText;
  group: LocalizedText;
  description: LocalizedText;
  /**
   * Optional configurable proficiency percentage (0-100).
   * Leave as `null` to avoid displaying fabricated percentages.
   */
  proficiency: number | null;
  iconKey:
    | 'cpu'
    | 'code'
    | 'circuit'
    | 'zap'
    | 'layers'
    | 'radar'
    | 'bot'
    | 'wifi'
    | 'microchip'
    | 'wrench';
}

export interface ServiceItem {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText;
  iconKey: 'cpu' | 'terminal' | 'circuit' | 'home' | 'bot' | 'radio';
}

export interface SocialLink {
  label: LocalizedText;
  handle: LocalizedText;
  /** Real destination URL (leave empty string "" if not configured yet) */
  url: string;
  platform: 'email' | 'whatsapp' | 'github' | 'linkedin' | 'facebook';
}

export const portfolioConfig = {
  owner: {
    /**
     * PERSONAL PHOTO
     * Currently points to your attached photo in /public/assets/aistudio/...
     * To replace it later, place your image in /public/images/omar-profile.png
     * and update this path to "/images/omar-profile.png" (or "" to show placeholder).
     */
    profileImage:
      '/assets/aistudio/WhatsApp_Image_2026-12-20_at_3.13.31_PM_21d7f8d0.jpeg',
    /** Secondary hardware board render (kept available for easy swaps) */
    hardwareShowcaseImage: '/src/assets/images/hero_arduino_board_1797771960408.jpg',
    aboutWorkstationImage: '/src/assets/images/about_circuit_visual_1797771961456.jpg',
  },

  locales: {
    en: {
      metaTitle: 'Omar Eid Ibrahim Mohamed — Arduino & Embedded Systems',
      shortName: 'OMAR EID',
      fullName: 'OMAR EID IBRAHIM MOHAMED',
      introInitText: 'INITIALIZING SYSTEM',
      introSubtitle: 'ENGINEERING THE FUTURE',
      skipIntro: 'SKIP INTRO',
      introAriaLabel: 'Opening animation',
      nav: {
        home: 'Home',
        about: 'About',
        projects: 'Projects',
        skills: 'Skills',
        services: 'Services',
        contact: 'Contact',
        contactMobile: 'Contact Me',
        openMenu: 'Open navigation menu',
        closeMenu: 'Close navigation menu',
      },
      hero: {
        headlineLines: ['ENGINEERING', 'THE FUTURE.'],
        summary:
          'Turning ideas into intelligent electronic systems through Arduino, embedded programming, and innovative engineering.',
        disciplines: ['Arduino Developer', 'Embedded Systems', 'Electronics & Robotics'],
        exploreProjectsBtn: 'Explore My Projects',
        contactBtn: 'Contact Me',
        location: 'Available for Hardware & Embedded Collaboration',
        scroll: 'Scroll',
        frameCaption: 'Omar Eid · Embedded Systems',
      },
      profilePhoto: {
        alt: 'Omar Eid Ibrahim Mohamed working on embedded systems development',
        placeholderTitle: 'ADD YOUR PERSONAL PHOTO',
        placeholderHint:
          'Place your image at /public/images/omar-profile.png and update profileImage in src/config/portfolio.ts.',
      },
      about: {
        kicker: 'About',
        title: 'BEHIND THE CIRCUITS',
        marquee: ['Embedded Engineering', 'Circuit Architecture', 'Robotics & IoT'],
        lead: 'I am Omar Eid Ibrahim Mohamed, a technology enthusiast passionate about Arduino, electronics, embedded systems, and innovative engineering. I enjoy transforming creative ideas into practical intelligent solutions through hardware development and programming.',
        biography:
          'From bare breadboard prototypes to integrated microcontroller systems, I focus on clean hardware architecture, deterministic C/C++ firmware, and thoughtful sensor integration. Every circuit begins with understanding the real-world constraint and engineering the simplest, most reliable path from signal to action.',
        badgeLine: 'Hardware · Firmware · Integration',
        pillars: [
          {
            index: '01',
            title: 'Technical Interests',
            body: 'Microcontroller architecture, sensor fusion, smart automation, power-efficient electronics, robotics control loops, and connected IoT nodes.',
          },
          {
            index: '02',
            title: 'Engineering Mindset',
            body: 'Build modularly, verify each electrical stage early, document wiring cleanly, and write readable firmware that remains easy to extend and debug.',
          },
          {
            index: '03',
            title: 'Problem-Solving Philosophy',
            body: 'Decompose complex hardware challenges into testable subsystems — isolating signal noise, timing requirements, and real-world user ergonomics.',
          },
        ],
      },
      projects: {
        kicker: 'Portfolio',
        title: 'SELECTED PROJECTS',
        subtitle:
          'Editable example hardware concepts showcasing system architecture, sensor interfacing, and embedded control patterns.',
        configNotePrefix: 'Update any entry inside',
        categories: {
          All: 'All',
          Automation: 'Automation',
          Robotics: 'Robotics',
          Security: 'Security',
          IoT: 'IoT',
        } satisfies Record<ProjectCategory, string>,
        exampleLabel: 'Example Concept',
        editableExampleLabel: 'Editable Example Project',
        viewProject: 'View Project',
        github: 'GitHub',
        openRepo: 'Open Repository',
        closeModal: 'Close project details',
        hardwareModules: 'Key Hardware Modules',
        technologiesLabel: 'Technologies',
        repoMissingPrefix: 'Repository link not yet added. Set',
        repoMissingMiddle: 'in',
        repoMissingSuffix: 'to connect this project.',
        schematicThermalLabel: 'SCHEMATIC VIEW',
        schematicRoboticsLabel: 'KINEMATICS MAP',
        schematicRoboticsSub: 'MULTI-AXIS SERVO LOOP',
      },
      skills: {
        kicker: 'Capabilities',
        title: 'MY TECH STACK',
        subtitlePrefix:
          'Core disciplines across microcontroller hardware, embedded firmware, and system integration. Proficiency values stay omitted until configured in',
        configured: 'Configured',
        coreStack: 'Core Stack',
      },
      services: {
        kicker: 'Services',
        title: 'WHAT I CAN BUILD',
        subtitle:
          'Focused embedded engineering services designed to move ideas from schematic sketch to dependable working hardware.',
        cta: 'Start a Project',
        inquiryPrefix: 'Inquiry',
      },
      contact: {
        kicker: 'Contact',
        titleLines: ["LET'S BUILD SOMETHING", 'EXTRAORDINARY.'],
        subtitle:
          'Have an idea, a project, or a technical challenge? Let’s turn it into reality.',
        editableBadge: 'Editable',
        form: {
          nameLabel: 'Name',
          namePlaceholder: 'Your full name',
          emailLabel: 'Email',
          emailPlaceholder: 'you@example.com',
          subjectLabel: 'Subject',
          subjectPlaceholder: 'Arduino prototype, robotics project, or collaboration',
          messageLabel: 'Message',
          messagePlaceholder:
            'Describe your idea, hardware goals, sensors, or timeline...',
          submitBtn: 'Send Message',
          submittingBtn: 'Sending...',
          validationNote: 'All fields validated locally before submission.',
          errors: {
            name: 'Please enter your name (at least 2 characters).',
            email: 'Please enter a valid email address.',
            subject: 'Please add a short subject.',
            message: 'Please share a bit more detail (at least 15 characters).',
          },
          unconfiguredTitle:
            'Form validated — delivery endpoint not configured yet.',
          unconfiguredBodyPrefix:
            'To enable live message delivery, add your backend or Formspree URL to',
          unconfiguredBodyMiddle: 'in',
          unconfiguredBodySuffix:
            'In the meantime, you can copy your formatted inquiry below.',
          copyBtn: 'Copy Message',
          copiedBtn: 'Message Copied',
          openEmailBtn: 'Open Email Client',
          sentMessage: 'Your message has been submitted successfully.',
          errorMessage:
            'Message delivery failed. Please verify the configured endpoint or use a direct contact channel.',
        },
      },
      footer: {
        tagline: 'ENGINEERING THE FUTURE.',
        copyrightHolder: 'Omar Eid Ibrahim Mohamed',
        rights: 'All rights reserved.',
        replayIntro: 'Replay Intro',
      },
    },

    ar: {
      metaTitle: 'عمر عيد إبراهيم محمد — مطور أردوينو وأنظمة مدمجة',
      shortName: 'عمر عيد',
      fullName: 'عمر عيد إبراهيم محمد',
      introInitText: 'جاري تهيئة النظام',
      introSubtitle: 'نصنع المستقبل',
      skipIntro: 'تخطي المقدمة',
      introAriaLabel: 'المقدمة السينمائية',
      nav: {
        home: 'الرئيسية',
        about: 'عني',
        projects: 'مشاريعي',
        skills: 'مهاراتي',
        services: 'خدماتي',
        contact: 'تواصل معي',
        contactMobile: 'تواصل معي',
        openMenu: 'فتح القائمة',
        closeMenu: 'إغلاق القائمة',
      },
      hero: {
        headlineLines: ['نصنع', 'المستقبل.'],
        summary:
          'مطور أردوينو وأنظمة مدمجة، شغوف بالإلكترونيات والروبوتات وتحويل الأفكار إلى حلول ذكية.',
        disciplines: ['مطور أردوينو', 'أنظمة مدمجة', 'إلكترونيات وروبوتات'],
        exploreProjectsBtn: 'استكشف مشاريعي',
        contactBtn: 'تواصل معي',
        location: 'متاح للتعاون في مشاريع الهاردوير والأنظمة المدمجة',
        scroll: 'تصفح',
        frameCaption: 'عمر عيد · الأنظمة المدمجة',
      },
      profilePhoto: {
        alt: 'عمر عيد إبراهيم محمد أثناء العمل على تطوير الأنظمة المدمجة',
        placeholderTitle: 'أضف صورتك الشخصية',
        placeholderHint:
          'ضع صورتك في المسار /public/images/omar-profile.png ثم حدّث profileImage في ملف src/config/portfolio.ts.',
      },
      about: {
        kicker: 'نبذة عني',
        title: 'خلف الدوائر الإلكترونية',
        marquee: ['الأنظمة المدمجة', 'تصميم الدوائر', 'الروبوتات وإنترنت الأشياء'],
        lead: 'أنا عمر عيد إبراهيم محمد، مهتم بتطوير مشاريع الأردوينو والإلكترونيات والأنظمة المدمجة. أسعى إلى تحويل الأفكار المبتكرة إلى تطبيقات عملية باستخدام البرمجة والتكنولوجيا.',
        biography:
          'من النماذج الأولية على لوحات التجارب إلى أنظمة المتحكمات الدقيقة المتكاملة، أركز على التصميم النظيف للدوائر، وكتابة برمجيات C/C++ مستقرة وموثوقة، ودمج الحساسات بدقة. كل مشروع يبدأ بفهم المتطلبات الواقعية لبناء أبسط وأكثر الحلول كفاءة.',
        badgeLine: 'هاردوير · برمجيات مدمجة · تكامل',
        pillars: [
          {
            index: '01',
            title: 'الاهتمامات التقنية',
            body: 'معمارية المتحكمات الدقيقة، دمج الحساسات، الأتمتة الذكية، كفاءة الطاقة، حلقات التحكم في الروبوتات، وتطبيقات إنترنت الأشياء.',
          },
          {
            index: '02',
            title: 'العقلية الهندسية',
            body: 'البناء بشكل معياري، اختبار كل مرحلة كهربائية مبكرًا، توثيق التوصيلات بوضوح، وكتابة كود برمجي قابل للتطوير والصيانة.',
          },
          {
            index: '03',
            title: 'منهجية حل المشكلات',
            body: 'تقسيم التحديات الهندسية المعقدة إلى أجزاء قابلة للاختبار، مع عزل مشاكل الإشارة والتوقيت لضمان أعلى موثوقية.',
          },
        ],
      },
      projects: {
        kicker: 'أعمالي',
        title: 'مشاريعي',
        subtitle:
          'مشاريع نموذجية قابلة للتعديل تستعرض معمارية الأنظمة ودمج الحساسات وأنماط التحكم المدمج.',
        configNotePrefix: 'يمكنك تعديل أي مشروع من ملف',
        categories: {
          All: 'الكل',
          Automation: 'الأتمتة',
          Robotics: 'الروبوتات',
          Security: 'الأمان',
          IoT: 'إنترنت الأشياء',
        } satisfies Record<ProjectCategory, string>,
        exampleLabel: 'مشروع نموذجي',
        editableExampleLabel: 'مشروع نموذجي قابل للتعديل',
        viewProject: 'عرض المشروع',
        github: 'GitHub',
        openRepo: 'فتح المستودع',
        closeModal: 'إغلاق تفاصيل المشروع',
        hardwareModules: 'المكونات الإلكترونية الرئيسية',
        technologiesLabel: 'التقنيات المستخدمة',
        repoMissingPrefix: 'لم تتم إضافة رابط المستودع بعد. حدّث',
        repoMissingMiddle: 'في ملف',
        repoMissingSuffix: 'لربط المشروع.',
        schematicThermalLabel: 'مخطط حراري',
        schematicRoboticsLabel: 'خريطة حركة',
        schematicRoboticsSub: 'حلقة تحكم بمحركات سيرفو',
      },
      skills: {
        kicker: 'القدرات',
        title: 'مهاراتي التقنية',
        subtitlePrefix:
          'التخصصات الأساسية في عتاد المتحكمات الدقيقة والبرمجيات المدمجة وتكامل الأنظمة. يتم إخفاء النسب المئوية تلقائيًا حتى تحددها يدويًا في ملف',
        configured: 'محدد',
        coreStack: 'تخصص أساسي',
      },
      services: {
        kicker: 'الخدمات',
        title: 'الخدمات التي أقدمها',
        subtitle:
          'خدمات هندسية متخصصة لنقل الأفكار من مجرد مخطط مبدئي إلى نموذج عملي موثوق.',
        cta: 'ابدأ مشروعك',
        inquiryPrefix: 'استفسار حول',
      },
      contact: {
        kicker: 'تواصل',
        titleLines: ['دعنا نصنع شيئًا', 'استثنائيًا.'],
        subtitle:
          'هل لديك فكرة أو مشروع أو تحدٍ تقني؟ دعنا نحوله معًا إلى واقع ملموس.',
        editableBadge: 'قابل للتعديل',
        form: {
          nameLabel: 'الاسم',
          namePlaceholder: 'اكتب اسمك الكامل',
          emailLabel: 'البريد الإلكتروني',
          emailPlaceholder: 'you@example.com',
          subjectLabel: 'الموضوع',
          subjectPlaceholder: 'مشروع أردوينو، روبوتات، أو تعاون تقني',
          messageLabel: 'الرسالة',
          messagePlaceholder:
            'اشرح فكرتك، المكونات المطلوبة، أو الجدول الزمني المقترح...',
          submitBtn: 'إرسال الرسالة',
          submittingBtn: 'جاري الإرسال...',
          validationNote: 'يتم التحقق من جميع الحقول محليًا قبل الإرسال.',
          errors: {
            name: 'يرجى إدخال اسمك (حرفان على الأقل).',
            email: 'يرجى إدخال بريد إلكتروني صحيح.',
            subject: 'يرجى إضافة موضوع مختصر للرسالة.',
            message: 'يرجى كتابة تفاصيل أكثر (15 حرفًا على الأقل).',
          },
          unconfiguredTitle:
            'تم التحقق من البيانات — لم يتم ربط خادم الإرسال بعد.',
          unconfiguredBodyPrefix:
            'لتفعيل الإرسال المباشر، أضف رابط الخدمة أو الخادم في الحقل',
          unconfiguredBodyMiddle: 'داخل',
          unconfiguredBodySuffix:
            'ويمكنك حاليًا نسخ رسالتك المنسقة مباشرة بالأسفل.',
          copyBtn: 'نسخ الرسالة',
          copiedBtn: 'تم النسخ',
          openEmailBtn: 'فتح تطبيق البريد',
          sentMessage: 'تم إرسال رسالتك بنجاح.',
          errorMessage:
            'تعذر إرسال الرسالة. يرجى التحقق من رابط الخادم أو استخدام إحدى وسائل التواصل المباشرة.',
        },
      },
      footer: {
        tagline: 'نصنع المستقبل.',
        copyrightHolder: 'عمر عيد إبراهيم محمد',
        rights: 'جميع الحقوق محفوظة.',
        replayIntro: 'إعادة المقدمة',
      },
    },
  },

  projects: [
    {
      id: 'smart-home-automation',
      category: 'Automation',
      title: {
        en: 'Arduino Smart Home Automation',
        ar: 'نظام أتمتة المنزل الذكي بالأردوينو',
      },
      shortDescription: {
        en: 'Centralized relay control concept enabling lighting, appliance, and environmental scheduling from a single microcontroller hub.',
        ar: 'تصميم مركزي للتحكم في الإضاءة والأجهزة وجدولة التشغيل باستخدام وحدات الريلاي ومتحكم دقيق واحد.',
      },
      fullDescription: {
        en: 'An example smart home automation architecture built around Arduino-class hardware and isolated relay modules. Designed to manage room lighting, fan control, and threshold-driven safety shutoffs with clean local override switches and expandable serial/wireless control.',
        ar: 'معمارية نموذجية لأتمتة المنازل الذكية مبنية على الأردوينو ووحدات ريلاي معزولة كهربائيًا. مصممة لإدارة الإضاءة والمراوح وفصل الأمان التلقائي مع مفاتيح تحكم يدوي محلية وقابلية للتوسع اللاسلكي.',
      },
      technologies: ['Arduino', 'Relay Modules', 'C / C++', 'Automation'],
      components: {
        en: ['Arduino Mega / Uno', '4-Channel Opto-Isolated Relay', 'Current Sensor', 'RTC Module'],
        ar: ['أردوينو أونو / ميجا', 'وحدة ريلاي معزولة 4 قنوات', 'حساس تيار', 'وحدة توقيت RTC'],
      },
      image: '/src/assets/images/project_smart_home_1797771962146.jpg',
      isExample: true,
      githubUrl: '',
    },
    {
      id: 'ultrasonic-obstacle-detection',
      category: 'Robotics',
      title: {
        en: 'Ultrasonic Obstacle Detection System',
        ar: 'نظام كشف العوائق بالموجات فوق الصوتية',
      },
      shortDescription: {
        en: 'Real-time distance measurement and collision avoidance concept using paired ultrasonic echo sensors and servo-driven routing.',
        ar: 'نظام لقياس المسافات لحظيًا وتفادي الاصطدام باستخدام حساسات الموجات فوق الصوتية والتوجيه الآلي.',
      },
      fullDescription: {
        en: 'An example autonomous rover navigation module utilizing time-of-flight ultrasonic sensing to detect nearby obstacles, filter spurious echo spikes, and steer smoothly through constrained environments using PWM motor control.',
        ar: 'وحدة ملاحة نموذجية لروبوت ذاتي الحركة تعتمد على حساسات المسافة لرصد العوائق القريبة، وتنقية القراءات من الضوضاء، وتوجيه المحركات بسلاسة عبر تقنية PWM.',
      },
      technologies: ['Ultrasonic Sensor', 'PWM Control', 'C / C++', 'Robotics'],
      components: {
        en: ['HC-SR04 Ultrasonic Array', 'L298N Motor Driver', 'DC Geared Motors', 'Servo Gimbal'],
        ar: ['حساسات HC-SR04', 'دائرة قيادة محركات L298N', 'محركات DC', 'حامل سيرفو متحرك'],
      },
      image: '/src/assets/images/project_ultrasonic_rover_1797771962315.jpg',
      isExample: true,
      githubUrl: '',
    },
    {
      id: 'rfid-security-system',
      category: 'Security',
      title: {
        en: 'RFID Security System',
        ar: 'نظام الأمان والتحكم بالدخول عبر RFID',
      },
      shortDescription: {
        en: 'Contactless access control prototype pairing 13.56 MHz RFID card verification with visual feedback and electronic latch control.',
        ar: 'نموذج تحكم بالدخول بدون تلامس يجمع بين التحقق من البطاقات بتردد 13.56 ميجاهرتز وإشارات التنبيه والقفل الإلكتروني.',
      },
      fullDescription: {
        en: 'An example embedded security terminal engineered for rapid badge verification, UID whitelist management in non-volatile memory, buzzer/LED state feedback, and tamper-aware lock actuation.',
        ar: 'وحدة أمان مدمجة نموذجية للتحقق السريع من البطاقات، وإدارة القائمة المصرح بها في الذاكرة الدائمة، وإصدار تنبيهات ضوئية وصوتية مع التحكم الآمن في القفل الإلكتروني.',
      },
      technologies: ['RFID RC522', 'SPI Bus', 'EEPROM', 'Security'],
      components: {
        en: ['MFRC522 Reader', 'Solenoid Lock Driver', 'MOSFET Switch', 'Status Indicator Ring'],
        ar: ['قارئ MFRC522', 'وحدة قفل كهربائي', 'ترانزستور MOSFET', 'حلقة إضاءة للحالة'],
      },
      image: '/src/assets/images/project_rfid_security_1797771963070.jpg',
      isExample: true,
      githubUrl: '',
    },
    {
      id: 'iot-monitoring-system',
      category: 'IoT',
      title: {
        en: 'IoT-Based Monitoring System',
        ar: 'نظام مراقبة ذكي عبر إنترنت الأشياء',
      },
      shortDescription: {
        en: 'Connected telemetry enclosure concept capturing ambient sensor readings and transmitting structured payloads to cloud endpoints.',
        ar: 'وحدة قياس متصلة بالإنترنت لجمع قراءات البيئة وإرسال البيانات المنظمة إلى الخوادم السحابية.',
      },
      fullDescription: {
        en: 'An example connected monitoring node combining ruggedized thermal enclosure thinking, low-power sleep cycles, calibrated environmental sensing, and resilient packet transmission over Wi-Fi or MQTT gateways.',
        ar: 'عقدة مراقبة ذكية نموذجية تجمع بين أوضاع توفير الطاقة، والحساسات البيئية الدقيقة، والإرسال الموثوق للبيانات عبر شبكات Wi-Fi أو بروتوكول MQTT.',
      },
      technologies: ['ESP32 / IoT', 'MQTT', 'Sensors', 'Embedded C++'],
      components: {
        en: ['Microcontroller Module', 'Digital Sensor Probe', 'Voltage Regulator', 'Shielded Enclosure'],
        ar: ['وحدة متحكم دقيقة', 'مجس استشعار رقمي', 'منظم جهد', 'هيكل حماية معدني'],
      },
      image: '/src/assets/images/project_iot_monitor_1797771962138.jpg',
      isExample: true,
      githubUrl: '',
    },
    {
      id: 'smart-temperature-monitoring',
      category: 'IoT',
      title: {
        en: 'Smart Temperature Monitoring',
        ar: 'نظام المراقبة الذكية لدرجة الحرارة',
      },
      shortDescription: {
        en: 'Precision thermal sensing and threshold alerting schematic with moving-average noise filtering and cooling fan trigger logic.',
        ar: 'مخطط قياس حراري دقيق مع تنقية القراءات وتنبيهات الحدود القصوى وتشغيل مراوح التبريد تلقائيًا.',
      },
      fullDescription: {
        en: 'An example closed-loop temperature monitoring architecture engineered to sample multi-point thermistors or digital probes, smooth jitter via rolling averages, log peak thresholds, and drive PWM cooling fans when operating limits approach.',
        ar: 'معمارية نموذجية لمراقبة الحرارة بنظام الحلقة المغلقة، تقوم بقراءة عدة مجسات رقمية وتنعيم الإشارة وتشغيل مراوح التبريد بسرعة متغيرة عند الاقتراب من الحدود الحرجة.',
      },
      technologies: ['DS18B20 / DHT', 'Thermal Logic', 'OLED UI', 'C / C++'],
      components: {
        en: ['Digital Thermal Probes', 'Pull-Up Resistor Network', 'PWM Fan Driver', 'I2C Display'],
        ar: ['مجسات حرارة رقمية', 'مقاومات رفع الإشارة', 'وحدة تحكم مروحة PWM', 'شاشة عرض I2C'],
      },
      image: null,
      schematicVariant: 'thermal',
      isExample: true,
      githubUrl: '',
    },
    {
      id: 'robotics-control-projects',
      category: 'Robotics',
      title: {
        en: 'Robotics Control Systems',
        ar: 'أنظمة التحكم في الروبوتات',
      },
      shortDescription: {
        en: 'Modular actuator coordination framework exploring inverse kinematics basics, multi-servo sweeps, and closed-loop sensor feedback.',
        ar: 'إطار معياري لتنسيق المحركات واستكشاف أساسيات الحركة الميكانيكية والتحكم المتزامن في محركات السيرفو.',
      },
      fullDescription: {
        en: 'An example collection of robotic prototyping studies covering articulated servo arms, line-tracking logic, smooth acceleration ramps to reduce mechanical shock, and power-rail isolation between logic and high-current motors.',
        ar: 'مجموعة نماذج هندسية في الروبوتات تشمل الأذرع الآلية، وتتبع المسار، والتسارع التدريجي لحماية التروس، وعزل تغذية الطاقة بين دوائر التحكم والمحركات.',
      },
      technologies: ['Servo Control', 'Kinematics', 'Power Design', 'Robotics'],
      components: {
        en: ['Multi-Axis Servo Bank', 'PCA9685 PWM Driver', 'Buck Converter', 'Encoder Feedback'],
        ar: ['محركات سيرفو متعددة المحاور', 'وحدة PCA9685', 'محول جهد Buck', 'حساسات سرعة وموضع'],
      },
      image: null,
      schematicVariant: 'robotics',
      isExample: true,
      githubUrl: '',
    },
  ] satisfies ProjectItem[],

  /**
   * Skills list.
   * No proficiency percentages are invented by default (`proficiency: null`).
   * Enter a number between 0 and 100 on any skill to render an animated bar.
   */
  skills: [
    {
      id: 'arduino',
      name: {en: 'Arduino', ar: 'أردوينو'},
      group: {en: 'Platform', ar: 'المنصة'},
      description: {
        en: 'Uno, Nano, Mega & custom shield integration.',
        ar: 'Uno وNano وMega وتكامل اللوحات التوسعية.',
      },
      proficiency: null,
      iconKey: 'cpu',
    },
    {
      id: 'cpp',
      name: {en: 'C / C++', ar: 'C / C++'},
      group: {en: 'Language', ar: 'البرمجة'},
      description: {
        en: 'Structured firmware, pointers, timing & state machines.',
        ar: 'برمجة منظمة، توقيت دقيق، وآلات الحالة للأنظمة المدمجة.',
      },
      proficiency: null,
      iconKey: 'code',
    },
    {
      id: 'embedded',
      name: {en: 'Embedded Systems', ar: 'الأنظمة المدمجة'},
      group: {en: 'Architecture', ar: 'المعمارية'},
      description: {
        en: 'Interrupts, timers, PWM, UART, I2C & SPI buses.',
        ar: 'المقاطعات، المؤقتات، PWM، وبروتوكولات UART وI2C وSPI.',
      },
      proficiency: null,
      iconKey: 'microchip',
    },
    {
      id: 'electronics',
      name: {en: 'Electronics', ar: 'الإلكترونيات'},
      group: {en: 'Hardware', ar: 'الهاردوير'},
      description: {
        en: 'Analog/digital components, voltage regulation & protection.',
        ar: 'العناصر التناظرية والرقمية وتنظيم الجهد والحماية.',
      },
      proficiency: null,
      iconKey: 'zap',
    },
    {
      id: 'circuit-design',
      name: {en: 'Circuit Design', ar: 'تصميم الدوائر'},
      group: {en: 'Hardware', ar: 'الهاردوير'},
      description: {
        en: 'Schematics, breadboard validation & clean signal routing.',
        ar: 'رسم المخططات، الاختبار المعملي، وتنظيم مسارات الإشارة.',
      },
      proficiency: null,
      iconKey: 'circuit',
    },
    {
      id: 'sensors',
      name: {en: 'Sensors & Modules', ar: 'الحساسات والوحدات'},
      group: {en: 'Integration', ar: 'التكامل'},
      description: {
        en: 'Ultrasonic, RFID, thermal, motion & relay interfacing.',
        ar: 'حساسات المسافة، RFID، الحرارة، الحركة، ووحدات الريلاي.',
      },
      proficiency: null,
      iconKey: 'radar',
    },
    {
      id: 'robotics',
      name: {en: 'Robotics', ar: 'الروبوتات'},
      group: {en: 'Systems', ar: 'الأنظمة'},
      description: {
        en: 'Motor drivers, servo control & autonomous obstacle logic.',
        ar: 'قيادة المحركات، التحكم بالسيرفو، ومنطق تفادي العوائق.',
      },
      proficiency: null,
      iconKey: 'bot',
    },
    {
      id: 'iot',
      name: {en: 'IoT', ar: 'إنترنت الأشياء'},
      group: {en: 'Connectivity', ar: 'الاتصال'},
      description: {
        en: 'Connected telemetry nodes, Wi-Fi modules & remote alerts.',
        ar: 'عقد القياس المتصلة، وحدات Wi-Fi، والتنبيهات عن بُعد.',
      },
      proficiency: null,
      iconKey: 'wifi',
    },
    {
      id: 'microcontrollers',
      name: {en: 'Microcontrollers', ar: 'المتحكمات الدقيقة'},
      group: {en: 'Architecture', ar: 'المعمارية'},
      description: {
        en: 'GPIO mapping, ADC sampling & low-power operating modes.',
        ar: 'توزيع المنافذ، التحويل التناظري الرقمي، وتوفير الطاقة.',
      },
      proficiency: null,
      iconKey: 'layers',
    },
    {
      id: 'problem-solving',
      name: {en: 'Problem Solving', ar: 'حل المشكلات'},
      group: {en: 'Engineering', ar: 'الهندسة'},
      description: {
        en: 'Systematic debugging across hardware wiring and firmware.',
        ar: 'تحليل الأعطال بشكل منهجي بين التوصيلات والكود البرمجي.',
      },
      proficiency: null,
      iconKey: 'wrench',
    },
  ] satisfies SkillItem[],

  services: [
    {
      index: '01',
      title: {
        en: 'Arduino Project Development',
        ar: 'تطوير مشاريع الأردوينو',
      },
      description: {
        en: 'End-to-end prototyping from initial concept and wiring diagram to reliable, well-commented Arduino sketches.',
        ar: 'تنفيذ النماذج الأولية بالكامل من الفكرة ومخطط التوصيل حتى كتابة كود مستقر وموثق بوضوح.',
      },
      deliverables: {
        en: 'Schematics · Firmware · Testing Notes',
        ar: 'المخططات · البرمجيات · نتائج الاختبار',
      },
      iconKey: 'cpu',
    },
    {
      index: '02',
      title: {
        en: 'Embedded Systems Programming',
        ar: 'برمجة الأنظمة المدمجة',
      },
      description: {
        en: 'Clean C/C++ firmware engineered for responsive non-blocking execution, sensor reliability, and hardware longevity.',
        ar: 'برمجة نظيفة بلغة C/C++ تضمن سرعة الاستجابة وثبات قراءة الحساسات وكفاءة الأداء.',
      },
      deliverables: {
        en: 'State Machines · Drivers · Optimization',
        ar: 'آلات الحالة · تعريفات الحساسات · تحسين الأداء',
      },
      iconKey: 'terminal',
    },
    {
      index: '03',
      title: {
        en: 'Electronics Prototyping',
        ar: 'النماذج الإلكترونية الأولية',
      },
      description: {
        en: 'Practical component selection, power-rail planning, and iterative bench validation to prove hardware feasibility.',
        ar: 'اختيار المكونات المناسبة وتخطيط مصادر الطاقة واختبار الدوائر عمليًا للتحقق من جدوى المشروع.',
      },
      deliverables: {
        en: 'BOM Selection · Breadboard · Diagnostics',
        ar: 'قائمة المكونات · التجارب المعملية · الفحص',
      },
      iconKey: 'circuit',
    },
    {
      index: '04',
      title: {
        en: 'Smart Automation Systems',
        ar: 'أنظمة الأتمتة الذكية',
      },
      description: {
        en: 'Intelligent relay switching, environmental triggers, and scheduled controls built for everyday reliability.',
        ar: 'دوائر تحكم ذكية وجدولة للأجهزة وتنبيهات تلقائية مصممة للاستخدام اليومي الموثوق.',
      },
      deliverables: {
        en: 'Relay Logic · Safety Cutoffs · Overrides',
        ar: 'منطق الريلاي · الحماية التلقائية · التحكم اليدوي',
      },
      iconKey: 'home',
    },
    {
      index: '05',
      title: {
        en: 'Robotics Solutions',
        ar: 'حلول الروبوتات',
      },
      description: {
        en: 'Sensor-guided autonomous rovers, motor control calibration, and multi-axis actuator coordination.',
        ar: 'تطوير الروبوتات الموجهة بالحساسات ومعايرة المحركات وتنسيق الحركة متعددة المحاور.',
      },
      deliverables: {
        en: 'Obstacle Avoidance · PWM Drive · Control Loops',
        ar: 'تفادي العوائق · قيادة المحركات · حلقات التحكم',
      },
      iconKey: 'bot',
    },
    {
      index: '06',
      title: {
        en: 'IoT Applications',
        ar: 'تطبيقات إنترنت الأشياء',
      },
      description: {
        en: 'Connected microcontroller nodes designed to monitor conditions and communicate structured data clearly.',
        ar: 'تصميم وحدات متصلة بالإنترنت لمراقبة القراءات وإرسال البيانات بوضوح وفي الوقت المناسب.',
      },
      deliverables: {
        en: 'Wireless Nodes · Alerts · Telemetry',
        ar: 'الاتصال اللاسلكي · التنبيهات · إرسال البيانات',
      },
      iconKey: 'radio',
    },
  ] satisfies ServiceItem[],

  contact: {
    /**
     * Optional real backend or form service endpoint (e.g., Formspree URL or custom API route).
     * When empty, the form validates inputs and transparently provides direct Email / Copy options
     * instead of faking a successful delivery.
     */
    formEndpoint: '',
    /** Optional email address used when opening a pre-filled mailto draft */
    recipientEmail: '',
    socialLinks: [
      {
        label: {en: 'Email', ar: 'البريد الإلكتروني'},
        handle: {en: 'Add your email in config', ar: 'أضف بريدك الإلكتروني من الإعدادات'},
        url: '',
        platform: 'email',
      },
      {
        label: {en: 'WhatsApp', ar: 'واتساب'},
        handle: {en: 'Add WhatsApp link in config', ar: 'أضف رابط واتساب من الإعدادات'},
        url: '',
        platform: 'whatsapp',
      },
      {
        label: {en: 'GitHub', ar: 'GitHub'},
        handle: {en: 'Add GitHub profile in config', ar: 'أضف حساب GitHub من الإعدادات'},
        url: '',
        platform: 'github',
      },
      {
        label: {en: 'LinkedIn', ar: 'LinkedIn'},
        handle: {en: 'Add LinkedIn profile in config', ar: 'أضف حساب LinkedIn من الإعدادات'},
        url: '',
        platform: 'linkedin',
      },
      {
        label: {en: 'Facebook', ar: 'Facebook'},
        handle: {en: 'Add Facebook profile in config', ar: 'أضف حساب Facebook من الإعدادات'},
        url: '',
        platform: 'facebook',
      },
    ] satisfies SocialLink[],
  },
};
