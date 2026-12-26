# Security Specification — Rintik Lab Master Landing Page Firestore

## 1. Data Invariants
1. **Default Deny**: No read or write is permitted outside explicitly declared paths (`/portal_apps/{appId}`, `/portal_config/{configId}`, `/admins/{adminUid}`, `/settings/{settingId}`, `/users/{userId}`, `/users/{userId}/devices/{deviceId}`, `/users/{userId}/children/{childId}`).
2. **Admin-Only Link Management**: Only verified administrators (`miqbalsyachjaya@gmail.com` with `email_verified == true` or a document in `/admins/{uid}`) may create, update, or delete `/portal_apps/{appId}` and create/update `/portal_config/main`.
3. **Safe Public Reads**:
   - `/portal_apps/{appId}` `list` enforces `resource.data.isPublic == true || isAdmin()` so hidden/draft apps stay private while public apps render on the landing page without login.
   - `/portal_config/{configId}` only permits `get` on `configId == 'main'` (`list` disabled).
4. **URL Safety (No XSS Schemes)**: All URL fields (`targetUrl`, `customImageUrl`, `heroCtaUrl`, `whatsappUrl`, `instagramUrl`) validate against strict regex patterns rejecting `javascript:` or `data:` schemes and bounding length to 500 characters.
5. **Strict Blueprint & Shadow Field Rejection**: Both `create` and `update` on every collection wrap logic inside `isValid[Entity](incoming())` enforcing `hasAll`/`hasOnly` and `diff(existing()).affectedKeys().hasOnly(...)`.
6. **Temporal & Identity Integrity**: `updatedAt` must equal `request.time`; `updatedBy` must equal `request.auth.uid`; `id` is immutable on update and matches the document ID.
7. **Preserved Existing Collections**: Existing rules for `/admins`, `/settings`, `/users`, `/users/{userId}/devices`, and `/users/{userId}/children` remain intact and hardened.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Non-Admin Link Hijack**: Regular verified user updates `/portal_apps/app-1` with `{ targetUrl: "https://evil.example" }`.
2. **Unauthenticated App Creation**: Anonymous visitor creates `/portal_apps/fake-app`.
3. **Unverified Admin Email Spoof**: Caller with `email: "miqbalsyachjaya@gmail.com"` and `email_verified: false` attempts to update `/portal_apps/app-1`.
4. **XSS JavaScript URL Injection**: Admin attempts to save `{ targetUrl: "javascript:alert(1)" }` on `/portal_apps/app-1`.
5. **Shadow/Ghost Field Injection**: Admin updates `/portal_apps/app-1` with extra key `{ injected: true }`.
6. **Hidden Draft Scraping**: Public visitor runs `list /portal_apps` without filtering `isPublic == true`.
7. **Backdated Timestamp**: Admin writes `/portal_config/main` with `updatedAt: "2020-01-01T00:00:00Z"`.
8. **Spoofed updatedBy UID**: Admin writes `/portal_apps/app-1` with `updatedBy: "other-uid"`.
9. **ID Poisoning**: Admin creates `/portal_apps/../../evil` or 300-character document ID.
10. **Oversized Description / Payload**: Admin writes `description` with 5,000 characters on `/portal_apps/app-1`.
11. **Invalid Portal Config Doc**: Anyone writes to `/portal_config/arbitrary`.
12. **Self-Assigned Admin**: User updates `/users/u1` with `{ role: "admin" }`.
