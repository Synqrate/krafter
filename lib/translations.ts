export interface Translations {
  header: {
    about: string;
    games: string;
    skills: string;
    contact: string;
  };
  hero: {
    greeting: string;
    role: string;
    description: string;
    gamesBtn: string;
    contactBtn: string;
  };
  about: {
    title: string;
    description1: string;
    description2: string;
    experience: string;
    gamesCreated: string;
    playersCount: string;
  };
  projects: {
    title: string;
    subtitle: string;
    viewGame: string;
    items: {
      [key: string]: {
        title: string;
        description: string;
      };
    };
  };
  skills: {
    title: string;
    subtitle: string;
    categories: {
      engines: string;
      design: string;
      art: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    name: string;
    email: string;
    message: string;
    send: string;
    sending: string;
    success: string;
  };
  footer: {
    rights: string;
    privacy: string;
    contact: string;
  };
  privacy: {
    title: string;
    lastUpdated: string;
    backToHome: string;
    sections: {
      intro: { title: string; content: string };
      dataCollect: { title: string; content: string; list: string[] };
      dataUse: { title: string; content: string; list: string[] };
      thirdParty: { title: string; content: string; list: string[] };
      ads: { title: string; content: string };
      children: { title: string; content: string };
      storage: { title: string; content: string };
      security: { title: string; content: string };
      rights: { title: string; content: string; list: string[] };
      changes: { title: string; content: string };
      contact: { title: string; content: string; address: string };
    };
  };
}

export const translations: Translations = {
    header: {
      about: 'About',
      games: 'Games',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      role: 'Game Developer',
      description: 'Creating games that captivate and deliver unforgettable experiences. Specializing in Unity, Unreal Engine, and mobile games with unique gameplay and atmosphere.',
      gamesBtn: 'My Games',
      contactBtn: 'Contact Me',
    },
    about: {
      title: 'About Me',
      description1: 'I am a passionate game developer with over 5 years of experience in creating interactive experiences. My goal is to push the boundaries of what is possible in gaming.',
      description2: 'I focus on creating polished, engaging gameplay and stunning visuals that keep players coming back for more.',
      experience: 'Years of Exp.',
      gamesCreated: 'Games Created',
      playersCount: 'Total Players',
    },
    projects: {
      title: 'My Games',
      subtitle: 'A selection of my best work and latest releases',
      viewGame: 'View Game',
      items: {
        blockBlast: {
          title: "Block Blast",
          description: "An addictive puzzle game with classic gameplay. Place blocks, clear lines, and set new high scores!",
        },
        neonRacer: {
          title: "Neon Racer",
          description: "Futuristic racing in a neon city with multiplayer mode and car customization system.",
        },
        shadowRealm: {
          title: "Shadow Realm",
          description: "Atmospheric metroidvania with unique shadow mechanics and procedural dungeon generation.",
        },
        puzzleQuest: {
          title: "Puzzle Quest",
          description: "Casual puzzle game with match-3 mechanics, hundreds of levels, and daily challenges.",
        },
        spaceColony: {
          title: "Space Colony",
          description: "Real-time strategy about space colonization with a deep economic system.",
        },
        pixelDungeon: {
          title: "Pixel Dungeon",
          description: "Retro roguelike with pixel graphics, random events, and class system.",
        },
        rhythmMaster: {
          title: "Rhythm Master",
          description: "Music rhythm game with level editor, online leaderboards, and custom track support.",
        }
      }
    },
    skills: {
      title: 'Skills & Tools',
      subtitle: 'The technologies and tools I use to bring ideas to life',
      categories: {
        engines: "Game Engines",
        design: "Game Design",
        art: "Art & Audio"
      }
    },
    contact: {
      title: 'Get in Touch',
      subtitle: "Have a project in mind or just want to say hi? I'm always open to new opportunities.",
      name: 'Your Name',
      email: 'Your Email',
      message: 'Your Message',
      send: 'Send Message',
      sending: 'Sending...',
      success: 'Message sent successfully!',
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      contact: 'Contact',
    },
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'Last Updated',
      backToHome: 'Back to Home',
      sections: {
        intro: {
          title: '1. Introduction',
          content: 'PlayCrafter ("we", "us", or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, and protect information when you use our games, including Block Blast and other mobile applications.',
        },
        dataCollect: {
          title: '2. Information We Collect',
          content: 'We may collect the following types of information:',
          list: [
            'Game data: game progress, scores, achievements, settings, and game statistics',
            'Technical information: device type, operating system, unique device identifier, IP address, system language',
            'Analytical data: interaction with the game, session duration, frequency of feature use',
            'Advertising identifiers: for showing personalized ads (with your consent)',
          ],
        },
        dataUse: {
          title: '3. How We Use Information',
          content: 'The collected information is used for:',
          list: [
            'Providing and improving the gaming experience',
            'Saving your progress and achievements',
            'Functioning of leaderboards and multiplayer',
            'Analyzing and improving our games',
            'Displaying ads (where applicable)',
            'Technical support and troubleshooting',
          ],
        },
        thirdParty: {
          title: '4. Third-Party Services',
          content: 'Our games may use third-party services that have their own privacy policies:',
          list: [
            'Google Play Services / Apple Game Center - for saving progress and achievements',
            'Google Analytics / Firebase Analytics - for analytics',
            'AdMob / Unity Ads - for displaying ads',
            'Crashlytics / Sentry - for error tracking',
          ],
        },
        ads: {
          title: '5. Advertising',
          content: 'Our free games may contain advertisements. Advertising partners may collect information to show relevant ads. You can disable personalized ads in your device settings.',
        },
        children: {
          title: '6. Children (COPPA & GDPR-K Compliance)',
          content: 'Our games are designed to be safe for all ages, including children under 13. We strictly comply with the Children\'s Online Privacy Protection Act (COPPA) and GDPR-K. We do not knowingly collect personal information from children under 13. For child-directed games, we disable behavioral advertising and tracking. Only essential data required for game functionality (like progress saving) is processed locally or through secure, compliant services.',
        },
        storage: {
          title: '7. Data Storage',
          content: 'We store your information as long as necessary to provide our services or as required by law. You can delete your game data by removing the game from your device or by contacting us.',
        },
        security: {
          title: '8. Security',
          content: 'We apply appropriate technical and organizational measures to protect your information from unauthorized access, loss, or alteration. However, no method of data transmission over the Internet is 100% secure.',
        },
        rights: {
          title: '9. Your Rights',
          content: 'Depending on your location, you may have the right to:',
          list: [
            'Access your personal data',
            'Correct inaccurate information',
            'Delete your data',
            'Object to data processing',
            'Withdraw consent for processing',
          ],
        },
        changes: {
          title: '10. Changes to Policy',
          content: 'We may update this Privacy Policy from time to time. We will notify you of significant changes through game updates or on this page. We recommend reviewing this policy periodically.',
        },
        contact: {
          title: '11. Contact',
          content: 'If you have questions regarding this Privacy Policy or the processing of your data, please contact us:',
          address: 'Ukraine',
        },
      },
    },
};
