# AMEEN TYRE SHOP: Setup Guide (Roman Urdu)

Website English mein hai, lekin ye guide Roman Urdu mein hai taake aap asaani se setup kar saken.

**Technology:** Next.js + Supabase (database + image storage) + Vercel (hosting). Teeno ke free plan shuru ke liye kaafi hain.

## Ye project kya kya karta hai
- Public website: Home, Catalogue (search, filters, sorting), Product Details, Google Map, floating WhatsApp button, har product par WhatsApp Enquiry (product ka naam, naam aur reference ke saath).
- Admin panel (`/admin`): username/password login, dashboard, products add/edit/delete, multiple images, featured, inventory (stock +/-/exact), low-stock alert, stock history, settings.
- Koi cart, checkout, delivery ya online payment nahi hai. Har jagah likha hai: "Online Product Browsing Only – Visit Our Shop to Purchase."
- Admin jo bhi change kare, website par foran nazar aata hai (pages hamesha database se fresh data lete hain).

---

## STEP 1: Supabase project banayein
1. https://supabase.com par login karein, **New project** par click karein. Naam: `ameen-tyre-shop`. Database password koi mazboot password rakhein aur kahin likh lein.
2. Region: Singapore ya Mumbai (Pakistan ke sab se qareeb).
3. Project ban jaye to left menu mein **SQL Editor** kholein, **New query** par click karein.
4. Is project ki file `supabase/schema.sql` ka poora content copy karke paste karein aur **Run** dabayein. "Success" aana chahiye. (Isse tables, stock function, security aur image bucket ban jate hain.)
5. (Optional) Testing ke liye `supabase/demo-products.sql` bhi isi tarah Run kar sakte hain. Ye 4 DEMO products banata hai jo admin panel se ek click mein delete ho jate hain.

## STEP 2: Supabase keys nikalein
**Project Settings → API** mein ye teen cheezein milengi:
- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (**SECRET**: kisi ko na dikhayein, WhatsApp ya GitHub par na daalein)

## STEP 3: Apne computer par chalayein
Pehle Node.js 20 ya naya install karein (https://nodejs.org).

```bash
cd ameen-tyre-shop
npm install
cp .env.example .env.local
```
`.env.local` kholein aur keys bharein. `SESSION_SECRET` ke liye ye command chalayein aur result paste karein:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

## STEP 4: Admin account banayein (sirf aap ke liye)
```bash
npm run create-admin
```
Username mein space aur capital letters chal sakte hain (jaise `Mohammad Yaseen`; login ke waqt capital/small farq nahi karta). Ye username aur password poochega (password type karte waqt nazar nahi aata, ye theek hai). Password kam az kam 10 characters ka rakhein. Public admin registration page maujood hi nahi hai, isliye sirf aap ye account bana sakte hain.

## STEP 5: Website chalayein
```bash
npm run dev
```
- Website: http://localhost:3000
- Admin: http://localhost:3000/admin/login

## STEP 6: Internet par live karein (GitHub + Vercel)
1. GitHub par naya **private** repository banayein aur ye project upload karein (`.env.local` upload nahi hota, `.gitignore` usay rok deta hai).
2. https://vercel.com par GitHub se login karein → **Add New → Project** → apna repository chunein.
3. **Environment Variables** mein ye 5 cheezein daalein:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `SESSION_SECRET`
   - `NEXT_PUBLIC_SITE_URL` (jaise `https://ameen-tyre-shop.vercel.app`, baad mein apna domain lagayein to wo likhein)
4. **Deploy** dabayein. Admin account STEP 4 mein pehle hi ban chuka hai (same database), to dobara banane ki zaroorat nahi.
5. Live hone ke baad Vercel mein `NEXT_PUBLIC_SITE_URL` sahi address par set karein aur **Redeploy** karein (sitemap aur WhatsApp links ke liye zaroori).

---

## Admin login
Website ke header aur footer mein **Owner Login** ka button hai. Us par click karein, username aur password daalein, aur admin panel khul jayega.

## Roz ka istemal
- **Naya product:** Admin → Products → Add product. Type (Tyre/Rim), New/Used, size, specs, photos bharein. **Price website par kabhi nahi dikhti:** customer ko "Price on WhatsApp" nazar aata hai aur wo WhatsApp par price poochta hai. Admin mein "Internal price" ka khana sirf aap ke apne record ke liye hai (khali bhi chhod sakte hain). Jo specification khali chhodein gi wo website par nahi dikhegi.
- **Stock badalna:** Admin → Inventory. Quantity likh kar **+ Add**, **− Remove** ya **Set exact** dabayein. Stock zero se neeche nahi ja sakta. Zero hone par website khud "Out of Stock" dikhati hai. Har tabdeeli Stock History mein waqt ke saath save hoti hai.
- **WhatsApp number / address / homepage text:** Admin → Settings.
- **Demo products hatana:** Admin → Products → "Delete all demo products".

## Security ka khulasa
- Password bcrypt se hash hota hai, kabhi plain text mein save nahi hota.
- Login ke baad session httpOnly cookie mein rehta hai (8 ghante). Har `/admin` page aur har admin action server par dobara check hota hai.
- Database par Row Level Security on hai aur koi public policy nahi, yaani browser seedha database nahi chhoo sakta. Sirf server (service key) chhoo sakta hai.
- 5 ghalat login attempts ke baad 15 minute ka block (ye server-instance level par hai).
- Image upload sirf logged-in admin kar sakta hai, aur sirf JPG/PNG/WEBP (max 5 MB).

## Aham baatein / hadood
- Sab products ki list ek hi page par load hoti hai. Kuch sau products tak ye bilkul theek chalta hai. Agar hazaron products ho jayein to pagination add karni paregi.
- Admin ka password change karne par purani sessions 8 ghante tak chal sakti hain.
- Google Map address se dhoondta hai (GPS coordinates nahi banaye gaye). Agar map ghalat jagah dikhaye to Admin → Settings mein address Google Maps ki tarah likhein.

---

## ADMIN ACCOUNT: pehli baar banane ka tareeqa (2 raaste)

Admin ka koi default username/password nahi hai. Account aap ko khud banana hai, warna login par "Incorrect username or password" aata hai.

### Raasta A: Browser se (terminal ki zaroorat nahi)
1. `.env.local` (ya hosting ke Environment Variables) mein ek nayi line daalein: `SETUP_TOKEN=` aur 12 se zyada random huroof (ye aap ka "setup code" hai).
2. Server restart karein, phir browser mein `/admin/setup` kholein (login page par bhi "Create it here" ka link aata hai jab tak admin nahi bana).
3. Setup code, username (jaise `Mohammad Yaseen`), aur apna password (kam az kam 10 huroof) likhein.
4. Ye page **sirf tab chalta hai jab koi admin maujood na ho**. Account banne ke baad ye page khud band ho jata hai, aur `SETUP_TOKEN` hata dena behtar hai.

### Raasta B: Terminal se
```
npm run create-admin
```

### Password bhool jayein to
- Terminal se wahi username de kar `npm run create-admin` dobara chalayein, naya password set ho jayega.
- Ya Supabase → Table Editor → `admin_users` se wo row delete karein aur Raasta A dobara karein.
- Login ke baad password badalna ho to Admin → Settings → "Change admin password".

## Self-check: `npm run check`
Ye command batata hai ke kya theek hai aur kya nahi: `.env.local` ki values (URL mein ghalti se laga `/rest/v1` khud theek ho jata hai), Supabase connection, tables, stock function, image bucket, aur admin account maujood hai ya nahi. Secret keys kabhi print nahi hotin. Login ka masla ho to sab se pehle ye chalayein.

---

## HOSTINGER par publish karna

**Plan:** Hostinger ke documents ke mutabiq Next.js apps unke **Node.js Web Apps** hosting par chalti hain (Business ya Cloud plan, ya unka Next.js hosting page). Aam shared plan kaafi nahi hota. Kharidne se pehle plan ke page par "Node.js / Next.js web apps" likha check kar lein.

**Tareeqa (GitHub se):**
1. Project GitHub par (private repository) upload karein. `.env.local` upload nahi hoti.
2. hPanel → Websites → Add Website → Node.js web app → Import Git repository.
3. Node version **20 ya naya**. Build command `npm run build`, start command `npm start` (Hostinger aam taur par khud bhar deta hai).
4. Environment Variables mein ye daalein (deploy se **pehle**, kyunke `NEXT_PUBLIC_` wali values build ke waqt andar baithti hain):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Publishable key)
   - `SUPABASE_SERVICE_ROLE_KEY` (Secret key, **sirf yahan**, kisi chat ya GitHub mein nahi)
   - `SESSION_SECRET` (32+ random huroof)
   - `NEXT_PUBLIC_SITE_URL` (aap ka asli domain, jaise `https://yourdomain.com`)
   - `SETUP_TOKEN` (sirf pehli baar admin banane ke liye, phir hata dein)
5. Deploy karein. Supabase mein `supabase/schema.sql` pehle se Run honi chahiye (database local aur hosting dono mein wahi hota hai).
6. Live site par `/admin/setup` (ya pehle se bana hua admin ho to `/admin/login`) se admin kholein, phir ek test product aur photo upload karke dekhein.

**Zaroori:** jo keys kabhi chat ya screenshot mein dikha di hon, unhein Supabase mein badal kar nayi keys hosting mein daalein.
