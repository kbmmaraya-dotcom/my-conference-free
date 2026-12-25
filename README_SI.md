# My Conference – ආරක්ෂිත සංවර්ධන Upgrade (සිංහල)

මෙය පෙර Starter එකට වඩා වැඩි ආරක්ෂක සැකසුම් සහ server-side meeting/invite checks ඇතුළත් **development scaffold** එකකි. තවම production-ready system එකක් නොවේ.

## 1. GitHub වෙත upload කිරීම
1. ZIP එක download කර extract කරන්න.
2. GitHub > New repository > `my-conference-secure` සාදන්න.
3. Repository එකේ Add file > Upload files තෝරන්න.
4. ZIP එක extract කළ folder එකේ ඇතුළත ඇති සියලු files/folders upload කරන්න. ZIP file එකම upload නොකරන්න.
5. Commit changes කරන්න.

## 2. Supabase project
1. https://supabase.com වෙත GitHub මඟින් login වෙන්න.
2. New Project සාදන්න. Project name `my-conference-secure`.
3. ශක්තිමත් database password එකක් ඔබ ළඟ සුරකින්න. එය කිසිවෙකුට නොයවන්න.
4. Region එක ලෙස Singapore තිබේ නම් තෝරන්න.
5. SQL Editor > New query විවෘත කරන්න.
6. `supabase/schema.sql` ගොනුවේ සියලු SQL paste කර Run කරන්න.
7. Authentication > Providers තුළ Email provider enable බව පරීක්ෂා කරන්න.
8. Project Settings > API/Connect වෙතින් Project URL සහ publishable/anon key ගන්න.

## 3. Vercel deploy
1. https://vercel.com වෙත GitHub මඟින් login වෙන්න.
2. Add New > Project > ඔබේ repository Import කරන්න.
3. Environment Variables එකතු කරන්න:
   - `NEXT_PUBLIC_SUPABASE_URL` = Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = Supabase publishable/anon key
   - `NEXT_PUBLIC_JITSI_DOMAIN` = ඔබේ Jitsi domain (පසුව)
   - `SUPABASE_SERVICE_ROLE_KEY` = service role secret (server only; client code එකට කිසිවිටෙක නොදමන්න)
   - `JITSI_APP_ID` = Jitsi JWT app ID
   - `JITSI_APP_SECRET` = Jitsi JWT secret
   - `JITSI_DOMAIN` = ඔබේ Jitsi server domain
   - `APP_BASE_URL` = Vercel deploy URL
4. Deploy කරන්න.

## 4. පළමු Admin සකස් කිරීම
1. Website එකේ ඔබගේ account එක සාදා email එක confirm කරන්න.
2. Supabase Dashboard > Authentication > Users වෙත යන්න.
3. ඔබගේ user එකේ UUID එක copy කරන්න.
4. SQL Editor එකේ මෙය YOUR_AUTH_USER_UUID වෙනුවට ඔබගේ UUID යොදා Run කරන්න:
   `update public.profiles set role='admin' where id='YOUR_AUTH_USER_UUID';`
5. Website එකේ `/admin` විවෘත කරන්න. Admin role පරීක්ෂාව සිදු වේ.

## 5. Free public Jitsi Meet (no Jitsi JWT)
මෙම version එක `meet.jit.si` public service එක භාවිත කරයි. Home page එකේ meeting create කර host join link එක විවෘත කළ හැකි අතර invitee email එකක් ඇතුළත් කර invitation link එක සාදා copy කර යැවිය හැකිය. Vercel Environment Variables තුළ `JITSI_DOMAIN=meet.jit.si` දමන්න (නැතිනම් default එකද `meet.jit.si` වේ). Jitsi App ID/Secret අවශ්‍ය නැත; ඒවා සකස් නොකරන්න.

**ආරක්ෂක සීමාව:** My Conference app එක login සහ invitation පරීක්ෂා කරයි. නමුත් public Jitsi server එක ඔබගේ Supabase invitation rules දන්නේ නැත. වෙනත් අයෙකුට room name එක දැනගතහොත් app එකෙන් පිටතදී එම public room එකට උත්සාහ කළ හැකිය. ඒ නිසා මෙය confidential/private meetings සඳහා සුදුසු නොවේ. දිගු random room names භාවිත කරන්න; රහස්‍ය රැස්වීම් සඳහා JWT-enabled private Jitsi server එකක් අවශ්‍ය වේ.

## 6. 100 participants
100 දෙනෙකුට meeting එකක් ක්‍රියාත්මක වීම software code එකෙන් පමණක් සහතික කළ නොහැක. Free public Jitsi මඟින් 100 participants හෝ නිශ්චිත සේවා මට්ටමක් සහතික නොවේ. Server capacity, bandwidth සහ service policy මත රඳා පවතී.
## 6. 100 participants
100 දෙනෙකුට meeting එකක් ක්‍රියාත්මක වීම software code එකෙන් පමණක් සහතික කළ නොහැක. Jitsi server CPU/RAM, bandwidth, TURN, SFU/Octo topology, region, video resolution සහ concurrent usage මත රඳා පවතී. 100 participants සඳහා server sizing, monitoring සහ load testing අනිවාර්යය. Free public Jitsi හෝ Vercel/Supabase free tier මඟින් එය සහතික නොවේ.

## 7. ආරක්ෂක සටහන්
- `SUPABASE_SERVICE_ROLE_KEY` කිසිවිටෙක `NEXT_PUBLIC_` නමින් නොතබන්න.
- Database password, JWT secret, service-role key කිසිවෙකුට share නොකරන්න.
- Invite link එක email එකට සම්බන්ධයි; invitee එකම email එකෙන් login විය යුතුය.
- මෙම starter එකේ invite email යැවීම automatic නොවේ; API එක link එක return කරයි. Email provider integration එක පසුව එක් කළ යුතුය.
- Production දී rate limiting, audit logs, CSRF/origin controls, invite revocation UI, account recovery, admin audit, penetration testing සහ privacy/legal pages එකතු කළ යුතුය.

## 8. Browser-only
ඔබට GitHub website එකෙන් files upload කර Vercel හරහා deploy කළ හැක. Local computer software install කිරීම අවශ්‍ය නැත. Phone browser එකේ GitHub upload/manage කිරීම අපහසු නම් browser menu එකෙන් Desktop site තෝරන්න.
