import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // שליפת הטוקן מהעוגייה
  const token = req.cookies.get('dashboardToken')?.value;

  // שליפת הטוקן המורשה מהגדרות המערכת (או ברירת מחדל)
  const envToken = process.env.DASHBOARD_TOKEN || 'demo-token-123';

  // בדיקה: האם המשתמש מנסה להיכנס לדשבורד?
  if (req.nextUrl.pathname.startsWith('/dashboard')) {
    
    // אם הטוקן לא קיים או לא תואם לטוקן המוגדר
    if (token !== envToken) {
      // יצירת כתובת הפניה לדף הבית עם פרמטר שגיאה
      const url = new URL('/', req.url);
      url.searchParams.set('error', 'true');
      
      return NextResponse.redirect(url);
    }
  }

  // אם הכל תקין, המשך כרגיל
  return NextResponse.next();
}

export const config = {
  // החלה של המידלוור רק על נתיבי הדשבורד
  matcher: ['/dashboard/:path*'],
};