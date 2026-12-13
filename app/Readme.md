# תיקיית האפליקציה

## מה נכנס לכאן

- אפליקציית נוד עם אקספרס
- חיבור למסד הנתונים מונגו דרך הספרייה מונגוס
- קבצים של הגדרת החבילות ונעילת הגרסאות

## למה הפרויקט צריך את זה

- זה המוצר עצמו, כל שאר התיקיות קיימות כדי לבנות, לפרוס, ולהריץ את מה שיש כאן

## דברים שחשוב להבין

- תיקיית החבילות המותקנות לא נשמרת בגיט, היא נוצרת מחדש בכל התקנה
- כתובת החיבור למונגו והסיסמה נשמרות בקובץ משתני הסביבה, לא בקוד!
- לדאוג להתעלם מכל הסודות או נתונים שלא אמורים להיות גלויים (סיסמאות, טוקנים, ודברים שעלולים להכביד לפני העלאה)

## מבנה הקבצים

האפליקציה מחולקת לשני חלקים, וכל אחד נבנה לאימג' דוקר נפרד:

### `backend/` - שרת ה-API (נוד + אקספרס + מונגוס)

- `app.js` - נקודת הכניסה: טוען משתני סביבה, מתחבר למונגו ומגדיר את הנתיבים
- `db.js` - פונקציית החיבור למונגו דרך מונגוס (קוראת את `MONGO_URI`)
- `models/Item.js` - המודל של פריט במסד הנתונים
- `package.json`, `package-lock.json` - הגדרת החבילות ונעילת הגרסאות
- `Dockerfile`, `.dockerignore` - בניית האימג' של הבקאנד
- `.env.example` - דוגמה למשתני הסביבה הנדרשים (בלי סודות)

### `frontend/` - דף האינטרנט (nginx)

- `index.html`, `style.css`, `main.js` - הדף עצמו (בלי פריימוורק, רק HTML/CSS/JS)
- `nginx.conf.template` - הגדרות nginx: מגיש את הדף ומעביר את `/health` ו-`/items` לבקאנד
- `Dockerfile` - בניית האימג' של הפרונטאנד על בסיס `nginx:alpine`

## נתיבים

| נתיב | מי עונה | מה מחזיר |
|------|---------|----------|
| `GET /` | frontend | הדף: מציג את מצב הבריאות ורשימת הפריטים |
| `GET /health` | backend (דרך nginx) | מצב האפליקציה והחיבור למונגו (200 אם מחובר, 503 אם לא) |
| `GET /items` | backend (דרך nginx) | רשימת כל הפריטים מהמסד, בפורמט JSON |

הדפדפן מדבר רק עם הפרונטאנד. nginx מעביר את `/health` ו-`/items` לכתובת שב-`BACKEND_URL` (ברירת מחדל: `http://backend:3000`).

## הרצה מקומית (בקאנד)

```bash
cd app/backend
npm install
cp .env.example .env   # לעדכן את MONGO_URI
npm run dev            # עם nodemon, מתרענן בכל שינוי
npm start              # הרצה רגילה
```

## הרצה עם דוקר

```bash
cd app
docker network create final-dev
docker run -d --name mongo --network final-dev mongo:7

docker build -t final-dev-backend backend
docker run -d --name backend --network final-dev \
  -e MONGO_URI=mongodb://mongo:27017/final_dev final-dev-backend

docker build -t final-dev-frontend frontend
docker run -d --name frontend --network final-dev -p 8080:80 final-dev-frontend
# לפתוח http://localhost:8080
```

- הבקאנד מבוסס על `node:22-alpine`, מתקין רק תלויות פרודקשן (בלי nodemon) ורץ כמשתמש `node` ולא כ-root
- כתובת המונגו מועברת בזמן ההרצה (`-e MONGO_URI=...`), היא לא נשמרת בתוך האימג'
- הקובץ `.dockerignore` מונע העתקה של `node_modules` ושל קבצי `.env` לתוך האימג'
- הקונטיינר של הבקאנד חייב להיקרא `backend` (או שמעבירים לפרונטאנד `-e BACKEND_URL=http://<שם>:3000`)
