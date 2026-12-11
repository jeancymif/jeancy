import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  fr: {
    translation: {
      nav: {
        home: 'Accueil',
        architecture: 'Architecture',
        dev: 'Dév Web',
        stylisme: 'Stylisme',
        graphisme: 'Graphisme',
        about: 'À Propos',
        contact: 'Contact',
        badge: 'Studio Créatif',
        selectLang: 'Choisir la langue',
        short: {
          home: 'Accueil',
          archi: 'Archi',
          dev: 'Dév',
          style: 'Style',
          graph: 'Graph',
          about: 'Profil'
        }
      },
      home: {
        title: 'JEANCY',
        subtitle: 'MIFUNDU',
        badge: 'Créateur Multi-Disciplinaire',
        desc: 'Combler le fossé entre l\'espace physique et l\'architecture numérique. Une symbiose de stylisme, code, et géométrie.',
        cta: 'Découvrir mon univers',
        vision: 'La Vision',
        quote: '"La simplicité est la sophistication suprême."',
        stats: {
          projects: 'Projets Terminés',
          roles: 'Rôles Créatifs',
          years: 'Années d’Expérience',
          clients: 'Clients Globaux'
        }
      },
      architecture: {
        quote: '"L\'architecture est une musique figée."'
      },
      dev: {
        quote: '"Le code est l\'architecture d\'une pensée invisible."'
      },
      stylisme: {
        quote: '"La mode se démode, le style jamais."'
      },
      graphisme: {
        quote: '"Le design est l\'intelligence rendue visible."'
      },
      about: {
        quote: '"Innover, c\'est savoir abandonner ses certitudes."'
      },
      contact: {
        quote: '"Chaque grande œuvre commence par une simple conversation."'
      },
      services: {
        quote: '"L\'expertise réside dans la maîtrise du détail."'
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        architecture: 'Architecture',
        dev: 'Web Dev',
        stylisme: 'Stylism',
        graphisme: 'Graphics',
        about: 'About',
        contact: 'Contact',
        badge: 'Creative Studio',
        selectLang: 'Select Language',
        short: {
          home: 'Home',
          archi: 'Archi',
          dev: 'Dev',
          style: 'Style',
          graph: 'Graph',
          about: 'About'
        }
      },
      home: {
        title: 'JEANCY',
        subtitle: 'MIFUNDU',
        badge: 'Multi-Disciplinary Creator',
        desc: 'Bridging the gap between physical space and digital architecture. A symbiosis of stylism, code, and geometry.',
        cta: 'Discover my universe',
        vision: 'The Vision',
        quote: '"Simplicity is the ultimate sophistication."',
        stats: {
          projects: 'Completed Projects',
          roles: 'Creative Roles',
          years: 'Years of Experience',
          clients: 'Global Clients'
        }
      },
      architecture: {
        quote: '"Architecture is frozen music."'
      },
      dev: {
        quote: '"Code is the architecture of an invisible thought."'
      },
      stylisme: {
        quote: '"Fashion fades, only style remains the same."'
      },
      graphisme: {
        quote: '"Design is intelligence made visible."'
      },
      about: {
        quote: '"Innovation means knowing how to abandon your certainties."'
      },
      contact: {
        quote: '"Every great work starts with a simple conversation."'
      },
      services: {
        quote: '"Expertise lies in the mastery of detail."'
      }
    }
  },
  pt: {
    translation: {
      nav: {
        home: 'Início',
        architecture: 'Arquitetura',
        dev: 'Dev Web',
        stylisme: 'Estilismo',
        graphisme: 'Grafismo',
        about: 'Sobre',
        contact: 'Contato',
        badge: 'Estúdio Criativo',
        selectLang: 'Selecionar Idioma',
        short: {
          home: 'Início',
          archi: 'Archi',
          dev: 'Dev',
          style: 'Estilo',
          graph: 'Graf',
          about: 'Sobre'
        }
      },
      home: {
        title: 'JEANCY',
        subtitle: 'MIFUNDU',
        badge: 'Criador Multidisciplinar',
        desc: 'Preenchendo a lacuna entre o espaço físico e a arquitetura digital. Uma simbiose de estilismo, código e geometria.',
        cta: 'Descubra meu universo',
        vision: 'A Visão',
        quote: '"A simplicidade é o último grau de sofisticação."',
        stats: {
          projects: 'Projetos Concluídos',
          roles: 'Papéis Criativos',
          years: 'Anos de Experiência',
          clients: 'Clientes Globais'
        }
      },
      architecture: {
        quote: '"A arquitetura é música congelada."'
      },
      dev: {
        quote: '"O código é a arquitetura de um pensamento invisível."'
      },
      stylisme: {
        quote: '"A moda passa, o estilo permanece."'
      },
      graphisme: {
        quote: '"Design é inteligência tornada visível."'
      },
      about: {
        quote: '"Inovação é saber abandonar as certezas."'
      },
      contact: {
        quote: '"Toda grande obra começa com uma simples conversa."'
      },
      services: {
        quote: '"A perícia reside no domínio do detalhe."'
      }
    }
  },
  es: {
    translation: {
      nav: {
        home: 'Inicio',
        architecture: 'Arquitectura',
        dev: 'Dev Web',
        stylisme: 'Estilismo',
        graphisme: 'Grafismo',
        about: 'Sobre',
        contact: 'Contacto',
        badge: 'Estudio Creativo',
        selectLang: 'Seleccionar Idioma',
        short: {
          home: 'Inicio',
          archi: 'Archi',
          dev: 'Dev',
          style: 'Estilo',
          graph: 'Graf',
          about: 'Sobre'
        }
      },
      home: {
        title: 'JEANCY',
        subtitle: 'MIFUNDU',
        badge: 'Creador Multidisciplinario',
        desc: 'Cerrando la brecha entre el espacio físico y la arquitectura digital. Una simbiosis de estilismo, código y geometría.',
        cta: 'Descubre mi universo',
        vision: 'La Visión',
        quote: '"La simplicidad es la máxima sofisticación."',
        stats: {
          projects: 'Proyectos Terminados',
          roles: 'Roles Creativos',
          years: 'Años de Experiencia',
          clients: 'Clientes Globales'
        }
      },
      architecture: {
        quote: '"La arquitectura es música congelada."'
      },
      dev: {
        quote: '"El código es la arquitectura de un pensamiento invisible."'
      },
      stylisme: {
        quote: '"La moda se desvanece, solo el estilo permanece."'
      },
      graphisme: {
        quote: '"El diseño es la inteligencia hecha visible."'
      },
      about: {
        quote: '"Innovar es saber abandonar tus certezas."'
      },
      contact: {
        quote: '"Toda gran obra comienza con una simple conversación."'
      },
      services: {
        quote: '"La maestría reside en el dominio del detalle."'
      }
    }
  },
  zh: {
    translation: {
      nav: {
        home: '首页',
        architecture: '建筑',
        dev: '网络开发',
        stylisme: '造型',
        graphisme: '图形',
        about: '关于',
        contact: '联系',
        badge: '创意工作室',
        selectLang: '选择语言',
        short: {
          home: '首页',
          archi: '建筑',
          dev: '开发',
          style: '造型',
          graph: '图形',
          about: '关于'
        }
      },
      home: {
        title: 'JEANCY',
        subtitle: 'MIFUNDU',
        badge: '多学科创作者',
        desc: '桥接物理空间与数字建筑之间的鸿沟。造型、代码与几何的共生。',
        cta: '发现我的世界',
        vision: '愿景',
        quote: '"至简即至繁。"',
        stats: {
          projects: '已完成项目',
          roles: '创意角色',
          years: '从业年限',
          clients: '全球客户'
        }
      },
      architecture: {
        quote: '"建筑是凝固的音乐。"'
      },
      dev: {
        quote: '"代码是无形思想的架构。"'
      },
      stylisme: {
        quote: '"流行易逝，风格永存。"'
      },
      graphisme: {
        quote: '"设计是智能的可视化。"'
      },
      about: {
        quote: '"创新意味着懂得如何放弃你的定见。"'
      },
      contact: {
        quote: '"伟大的作品始于简单的对话。"'
      },
      services: {
        quote: '"专业在于对细节的掌握。"'
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
