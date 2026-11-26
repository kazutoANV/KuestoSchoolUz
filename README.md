# KuestoSchool

KuestoSchool — maktablar uchun ta’lim, baholash, rivojlanish va musobaqa platformasi.

## Texnologiyalar
- Next.js 15 App Router + TypeScript
- Tailwind CSS v4
- Supabase Auth + PostgreSQL + Row Level Security
- Zod validatsiya
- Lucide SVG ikonlari

## Ishga tushirish (Arch Linux / Linux)
```bash
sudo pacman -S nodejs npm git
unzip kuestoschool.zip
cd kuestoschool
cp .env.example .env.local
npm install
npm run dev
```
Brauzerda `http://localhost:3000` ni oching.

## Supabase sozlash
1. Supabase loyihasi yarating.
2. Project URL va anon key qiymatlarini `.env.local` ga kiriting.
3. Supabase SQL Editor'da `supabase/migrations/0001_initial_schema.sql` faylini to‘liq ishga tushiring.
4. Auth → URL Configuration ichida local va production URL'larni sozlang.
5. Email confirmation siyosatini maktab talablariga moslang.

## Muhim xavfsizlik
- `SUPABASE_SERVICE_ROLE_KEY` va AI kalitini hech qachon `NEXT_PUBLIC_` bilan boshlamang.
- RLS siyosatlarini o‘chirmang.
- Developer huquqini brauzerda localStorage orqali bermang. Super admin roli faqat ishonchli server-side boshqaruv orqali tayinlanadi.
- Haqiqiy maktab ma’lumotlarini kiritishdan oldin maxfiylik, ota-ona roziligi va maktab siyosatini tekshiring.

## Hozirgi starter tarkibi
- Premium responsive landing page
- 7 tilli UI lug‘atlari (UZ/RU/EN/KK/KY/TJ/TR)
- Light/Dark/System tema
- Supabase SSR client va auth callback
- Login va ro‘yxatdan o‘tish oqimlari
- Himoyalangan kabinet va server-side profil o‘qish
- O‘quvchi dashboard UI
- Serverda tekshiriladigan rol modeli va RLS asosidagi boshlang‘ich DB sxemasi
- Testlar, savollar, urinishlar, XP, sinflar, fanlar, vazifalar, musobaqalar, resurslar, bildirishnomalar va audit uchun boshlang‘ich jadvallar

Bu birinchi ishlab chiqish bosqichi (foundation/V1 start), 44 bo‘limli texnik topshiriqdagi barcha modullar hali tugallangan deb hisoblanmaydi. Keyingi bosqichlarda o‘qituvchi, ota-ona, maktab, admin/developer panellari va qolgan modullar bosqichma-bosqich ulanadi.
