
import type { ModuleContent } from './types';
import { BookOpenIcon, PuzzlePieceIcon, MegaphoneIcon, RocketLaunchIcon, VideoCameraIcon, UsersIcon } from './components/Icons';

export const MODULES: ModuleContent[] = [
  {
    id: 'module1',
    title: 'מודול 1: ליבת המסר והכנה',
    subtitle: 'הגדרת ה"למה" של הנאום ובניית "התמה המרכזית"',
    icon: RocketLaunchIcon,
    sections: [
      {
        id: 'valueNarrative',
        title: 'גילוי הערך והנרטיב',
        description: 'ענו על השאלות הבאות כדי לזקק רעיון מרכזי אחד בעל ערך. מה באמת מרגש, מכעיס או גורם לכם גאווה בנושא שבחרתם? התשובה תוביל למשפט המפתח שלכם.',
        component: 'TextArea',
        props: {
          placeholder: 'כתבו כאן את משפט המפתח (הנרטיב) שלכם...'
        }
      },
      {
        id: 'audienceAnalysis',
        title: 'ניתוח קהל',
        description: 'חשבו על קהל היעד שלכם. מה הם כבר יודעים? מה הציפיות שלהם? מה הם צריכים לשמוע כדי להתחבר למסר שלכם?',
        component: 'TextArea',
        props: {
          placeholder: 'תארו את קהל היעד, הידע המקדים והציפיות שלו...'
        }
      },
      {
        id: 'focusChecklist',
        title: 'צ\'קליסט: דיוק וצמצום',
        description: 'ודאו שהמסר שלכם ממוקד וברור. "פחות זה יותר" כשמדובר בהרצאה משפיעה.',
        component: 'Checklist',
        props: {
          items: [
            { id: 'c1-1', text: 'האם יש לי רעיון מרכזי אחד וברור?' },
            { id: 'c1-2', text: 'האם אני מנסה לכסות יותר מדי נושאים? (אם כן, קצצו!)' },
            { id: 'c1-3', text: 'האם הנושא מעורר סקרנות אמיתית (אצלי ואצל הקהל)?' },
          ]
        }
      }
    ]
  },
  {
    id: 'module2',
    title: 'מודול 2: ארגז הכלים',
    subtitle: '4 אבני היסוד של התוכן',
    icon: PuzzlePieceIcon,
    sections: [
      {
        id: 'connection',
        title: 'חיבור (Connection) 🤝',
        description: 'חיבור אנושי הוא הבסיס. הימנעו מהומור מביך (עוקצנות, פוליטיקה, דת). תרגלו יצירת קשר עין, חיוך, פגיעות בריאה וספרו סיפור אישי ואמיתי.',
        component: 'Checklist',
        props: {
            items: [
                { id: 'c2-1', text: 'האם התוכן שלי כולל סיפור אישי ואמיתי?' },
                { id: 'c2-2', text: 'האם המסר שלי מועבר בפגיעות, בלי אגו?' },
                { id: 'c2-3', text: 'האם נמנעתי מהומור שעלול ליצור חיכוך?' },
              ]
        }
      },
      {
        id: 'story',
        title: 'סיפור (Story) 📖',
        description: 'בנו סיפור עם המרכיבים הבאים כדי לרתק את הקהל.',
        component: 'StoryBuilder',
      },
      {
        id: 'explanation',
        title: 'הסבר מדויק (Explanation) 💬',
        description: 'הנחיה לבניית הסבר באמצעות 5 שלבים: התחילו עם הקהל, הציתו סקרנות, הציגו מושגים חדשים אחד-אחד, השתמשו במטאפורות ודוגמאות.',
        component: 'TextArea',
        props: {
            placeholder: 'כתבו כאן את ההסבר המרכזי שלכם...'
        }
      },
      {
        id: 'knowledgeTrap',
        title: 'כלי: מלכודת הידע',
        description: 'הדביקו את טקסט ההסבר שלכם ובדקו האם אתם סובלים מ"קללת הידע". ה-AI יזהה חוסר קשר בין משפטים או מילים שאינן מובנות לקהל הרחב.',
        component: 'KnowledgeTrapTool',
      },
      {
        id: 'persuasion',
        title: 'שכנוע (Persuasion) 📢',
        description: 'פרקו את הטיעון המרכזי שלכם לשלבים קטנים כדי להוביל את הקהל בעדינות לשינוי תפיסה. שלבו הומור, אנקדוטות, ואישור מסמכות חיצונית.',
        component: 'TextArea',
        props: {
            placeholder: 'כתבו את שלבי הטיעון שלכם כאן...'
        }
      },
      {
        id: 'vision',
        title: 'חשיפה וחזון (Exposure & Vision) ✨',
        description: 'תארו את החזון שלכם. איך ייראה העולם אם הרעיון שלכם יתממש? השתמשו בתיאורים חיים ובהדגמות.',
        component: 'TextArea',
        props: {
            placeholder: 'ציירו תמונה של עתיד רצוי...'
        }
      },
    ]
  },
  {
    id: 'module3',
    title: 'מודול 3: פתיחה וסיום אפקטיביים',
    subtitle: 'המסגור שיוצר זיכרון חזק',
    icon: BookOpenIcon,
    sections: [
        {
            id: 'opening',
            title: 'פתיחה (הדרמה)',
            description: 'איך תתפסו את תשומת הלב של הקהל מהשנייה הראשונה? תכננו "מנת דרמה", הציתו סקרנות עם שאלה, סיפור קצר או רמז מסקרן.',
            component: 'TextArea',
            props: {
                placeholder: 'כתבו את משפטי הפתיחה שלכם כאן...'
            }
        },
        {
            id: 'closing',
            title: 'סיום (החוויה האחרונה)',
            description: 'הסוף הוא מה שהקהל יזכור. בחרו אחת מהאפשרויות: קריאה לפעולה, התחייבות אישית, חזון, קישור לפתיחה (סימטריה) או ניסוח אלגנטי.',
            component: 'TextArea',
            props: {
                placeholder: 'כתבו את משפטי הסיום שלכם כאן...'
            }
        },
    ]
  },
  {
    id: 'module4',
    title: 'מודול 4: תרגול ומשוב',
    subtitle: 'סימולטור אינטראקטיבי וקבלת משוב AI',
    icon: MegaphoneIcon,
    sections: [
        {
            id: 'recorder',
            title: 'הקלטה ומשוב AI',
            description: 'הקליטו קטע מההרצאה שלכם. לאחר מכן, תמללו את דבריכם ותקבלו מה-AI משוב על בהירות המסר, פוטנציאל לחיבור רגשי והצעות לשיפור הקצב והעוצמה.',
            component: 'Recorder',
        },
    ]
  },
  {
    id: 'module5',
    title: 'מודול 5: אימון וסימולציה',
    subtitle: 'תרגול מעשי מול מצלמה וסימולטור קהל וירטואלי',
    icon: VideoCameraIcon,
    sections: [
        {
            id: 'humanConnectionPractice',
            title: 'תרגול חיבור אנושי',
            description: 'הקליטו וידאו קצר שלכם מתרגלים קשר עין, חיוך ופגיעות. ה-AI ינתח את שפת הגוף שלכם ויספק משוב ויזואלי.',
            component: 'HumanConnectionPractice',
        },
        {
            id: 'audienceSimulator',
            title: 'סימולטור קהל וירטואלי',
            description: 'הקליטו את הנאום שלכם מול "קהל וירטואלי". קבלו משוב מפורט על תגובות הקהל (עניין, שעמום, בלבול) בהתאם לתוכן וסגנון הנאום שלכם.',
            component: 'AudienceSimulator',
        }
    ]
  }
];