
import { GoogleGenAI } from "@google/genai";
import type { UserData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const imagePartsFromBase64 = (frames: string[]) => {
    return frames.map((frame, index) => ({
        inlineData: {
            mimeType: 'image/jpeg',
            data: frame.split(',')[1],
        },
    }));
}


export const checkCurseOfKnowledge = async (text: string): Promise<string> => {
  if (!text.trim()) {
    return "אנא הכנס טקסט לבדיקה.";
  }
  try {
    const prompt = `
      ניתוח "קללת הידע":
      הטקסט הבא מיועד להרצאה בפני קהל שאינו מומחה בתחום.
      אנא זהה מונחים מקצועיים, קיצורים, או קפיצות לוגיות שעלולות להיות לא ברורות.
      ספק רשימה של הנקודות הבעייתיות והצע חלופות פשוטות יותר או הסברים נדרשים.
      התייחס גם למבנה המשפטים והקשר ביניהם.
      הטקסט לבדיקה: "${text}"
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error checking curse of knowledge:", error);
    return "שגיאה בניתוח הטקסט. אנא נסה שוב מאוחר יותר.";
  }
};


export const getSpeechFeedback = async (transcription: string): Promise<string> => {
    if (!transcription.trim()) {
      return "אנא הכנס תמלול של הנאום לקבלת משוב.";
    }
    try {
      const prompt = `
        ניתוח תמלול נאום:
        התמלול הבא הוא מנאום שהוקלט. אנא ספק משוב מפורט על הנקודות הבאות, תוך התמקדות בתוכן ובמבנה ולא בהיבטים קוליים:
        1.  **בהירות המסר:** האם הרעיון המרכזי ברור וקל למעקב?
        2.  **חיבור רגשי:** האם ישנם חלקים שיוצרים חיבור עם הקהל? היכן ניתן לחזק את הפן האישי או הסיפורי?
        3.  **קצב וזרימה:** על פי מבנה המשפטים והפסקאות, היכן הדובר עשוי להישמע מהיר מדי? היכן חסרות הפסקות דרמטיות? הצע מקומות ספציפיים להוספת פאוזות.
        4.  **הצעות לשיפור:** ספק 3 הצעות קונקרטיות לשיפור קטע זה.

        התמלול: "${transcription}"
      `;
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text;
    } catch (error) {
      console.error("Error getting speech feedback:", error);
      return "שגיאה בקבלת משוב. אנא נסה שוב מאוחר יותר.";
    }
  };


export const generateAiSummary = async (userData: UserData): Promise<string> => {
    try {
        const prompt = `
            בהתבסס על הנתונים הבאים שנאספו מאפליקציית "ליבת המסר והשפעה", אנא צור מסמך מסכם מקיף עבור המשתמש.
            המסמך צריך להיות מחולק לשלושה חלקים ברורים:
            
            **חלק 1: סיכום ההרצאה**
            צור תקציר קוהרנטי של ההרצאה, שזור את הנרטיב, ניתוח הקהל, הסיפור, ההסבר, הטיעון והחזון לכדי טקסט רציף ומרתק.
            
            **חלק 2: מבנה מצגת מומלץ (בפורמט Markdown)**
            הצע מבנה של מצגת שקפים, שקף אחר שקף. עבור כל שקף, ציין כותרת והמלצות לתוכן (טקסט קצר, תמונה, גרף וכו').
            
            **חלק 3: הצעות לשיפור**
            ספק 3-5 הצעות ממוקדות וניתנות ליישום לשיפור כללי של ההרצאה, בהתבסס על כלל הנתונים. התמקד בחיזוק החיבור, הבהירות וההשפעה.
            
            ---
            **נתוני המשתמש:**
            ${JSON.stringify(userData, null, 2)}
            ---
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating AI summary:", error);
        return "שגיאה ביצירת הסיכום. אנא ודא שהזנת נתונים ברוב השדות ונסה שוב.";
    }
};

export const analyzeVideoConnection = async (frames: string[]): Promise<string> => {
    if (frames.length === 0) {
        return "לא זוהו פריימים לניתוח.";
    }
    try {
        const textPart = {
            text: `
                ניתוח שפת גוף לדיבור מול קהל:
                אתה מאמן מומחה לדיבור בפני קהל. לפניך סדרת תמונות מתוך הקלטת וידאו קצרה של משתמש המתאמן על חיבור אנושי.
                אנא ספק משוב מפורט ומעצים על הנקודות הבאות:
                1.  **קשר עין:** האם נראה שהדובר מביט ישר (לכיוון המצלמה/הקהל)? האם המבט יציב ובוטח?
                2.  **חיוך:** האם מופיע חיוך? אם כן, האם הוא נראה אותנטי ומזמין, או מאולץ?
                3.  **הבעת פנים כללית:** מה הבעת הפנים משדרת? (למשל: ביטחון, פתיחות, חוסר נוחות, ריכוז יתר).
                4.  **פגיעות מבוקרת והיעדר אגו:** האם שפת הגוף נראית נינוחה ופתוחה, או הגנתית וסגורה?
                5.  **הצעה אחת לשיפור:** ספק המלצה קונקרטית אחת שהמשתמש יכול ליישם מיד בתרגול הבא כדי לשפר את החיבור הלא-מילולי.
            `
        };

        const imageParts = imagePartsFromBase64(frames);

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [textPart, ...imageParts] },
        });
        return response.text;
    } catch (error) {
        console.error("Error analyzing video connection:", error);
        return "שגיאה בניתוח הווידאו. אנא נסה שוב מאוחר יותר.";
    }
}

export const simulateAudienceReaction = async (transcription: string, frames: string[]): Promise<string> => {
     if (!transcription.trim()) {
      return "אנא הכנס תמלול של הנאום לקבלת משוב.";
    }
     if (frames.length === 0) {
        return "לא זוהו פריימים לניתוח.";
    }

    try {
        const textPart = {
            text: `
                אתה סימולטור קהל וירטואלי. משימתך היא לספק משוב על נאום שהועבר, בהתבסס על התמלול שלו ועל סדרת תמונות המציגה את הדובר.
                המשוב צריך לדמות את מחשבותיו ותגובותיו של קהל היפותטי.

                **הנחיות למשוב:**
                1.  **דוח תגובות קהל:** כתוב דוח מפורט המתאר את תגובת הקהל לאורך הנאום. השתמש בפורמט של ציר זמן או פסקאות המתארות התחלה, אמצע וסוף.
                2.  **זהה נקודות מפתח:** ציין נקודות ספציפיות בנאום (על פי התמלול) שבהן הקהל הרגיש:
                    *   **מחובר ומעורב:** מתי הם הנהנו בהסכמה? מתי סיפור אישי תפס אותם?
                    *   **מבולבל או משועמם:** מתי הסבר טכני מדי גרם להם לאבד ריכוז? האם היו קפיצות לוגיות?
                    *   **מופתע או מסוקרן:** מתי שאלה רטורית או נתון מפתיע גרמו להם לחשוב?
                3.  **חבר בין התוכן להגשה:** קשר בין תגובות הקהל לבין שפת הגוף של הדובר כפי שהיא נראית בתמונות. לדוגמה: "כאשר הדובר חייך באופן פתוח תוך כדי הסיפור האישי, הקהל הרגיש חיבור מיידי. לעומת זאת, בזמן ההסבר המורכב, הבעת הפנים הרצינית שלו, יחד עם המורכבות של התוכן, גרמה לחלק מהקהל להרגיש מאותגר."
                4.  **סיום מסכם:** סכם את החוויה הכללית של הקהל וספק המלצה מרכזית אחת לדובר.

                **תמלול הנאום:**
                ---
                ${transcription}
                ---
            `
        };

        const imageParts = imagePartsFromBase64(frames);

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [textPart, ...imageParts] },
        });

        return response.text;

    } catch (error) {
        console.error("Error simulating audience reaction:", error);
        return "שגיאה ביצירת סימולציית הקהל. אנא נסה שוב מאוחר יותר.";
    }
}
