# Ada İş Akademi — API

NestJS tabanlı RESTful API. Supabase (PostgreSQL + pgvector + Storage + Auth) üzerinde çalışır.

## Teknoloji Stack

| | |
|---|---|
| Framework | NestJS (TypeScript) |
| ORM | Prisma 7 |
| Veritabanı | Supabase PostgreSQL + pgvector |
| Auth | Supabase Auth + NestJS RBAC |
| Storage | Supabase Storage |
| Push Bildirim | Firebase Cloud Messaging |
| AI | OpenAI GPT-4o + text-embedding-3-small |
| Queue | Bull |

## Kurulum

```bash
# Bağımlılıkları kur
npm install

# .env dosyasını oluştur
cp .env.example .env
# .env içine Supabase, OpenAI ve Firebase bilgilerini gir

# Prisma client oluştur
npx prisma generate

# Geliştirme sunucusunu başlat
npm run start:dev
```

## Modüller

| Modül | Açıklama |
|-------|----------|
| `auth` | Supabase Auth entegrasyonu, JWT guard |
| `users` | Kullanıcı yönetimi, multi-device session |
| `workers` | Worker profili, skill, müsaitlik, embedding |
| `employers` | Şirket profili, lokasyon, favori worker |
| `jobs` | Spot market vardiya ilanları |
| `job-listings` | Klasik iş ilanları (kredi bazlı) |
| `applications` | Spot market başvuruları |
| `assignments` | Vardiya atama state machine |
| `check-in` | QR + Lokasyon destekli check-in |
| `squads` | Grup başvuru sistemi |
| `commission` | Komisyon motoru + audit log |
| `payouts` | Worker ödeme takibi |
| `invoices` | Aylık fatura (CommissionReceivable) |
| `credits` | Kredi paketi ve transaction yönetimi |
| `ratings` | Çift yönlü değerlendirme |
| `badges` | Beceri rozeti ve test motoru |
| `matching` | pgvector semantic search |
| `notifications` | FCM multicast bildirimi |
| `reports` | Raporlama ve export |

## API Endpoint Prefix

```
/api/v1/<module>
```

## Roller

| Rol | Açıklama |
|-----|----------|
| `system_admin` | Platform yöneticisi (Azoxia) |
| `employer` | İşletme hesabı |
| `supervisor` | Saha sorumlusu |
| `worker` | Öğrenci/çalışan |

## Ortam Değişkenleri

`.env.example` dosyasına bakın.
