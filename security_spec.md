# Security Specification — VoltMaster F432-005-2

## 1. Data Invariants
1. **Live Selfie & Registration Immutability**: `selfieDataUrl`, `selfieVerified`, `uid`, and `createdAt` on `/players/{uid}` are set strictly at registration (`create`) and can never be replaced or forged later. `selfieDataUrl` must match `^data:image/(jpeg|webp);base64,[A-Za-z0-9+/=]+$` and stay `<= 60000` bytes.
2. **Owner-Only Mutations**: Only the authenticated, email-verified user (`request.auth.uid == uid && request.auth.token.email_verified == true`) can create or update their own `/players/{uid}` profile, `/players/{uid}/private/{docId}`, and `/players/{uid}/topicProgress/{topicId}`.
3. **PII Isolation**: `email` is stored exclusively in `/players/{uid}/private/account` where `read` is restricted strictly to `isOwner(uid)` and `list` is forbidden. `/players/{uid}` contains zero PII.
4. **Master Gate on Subcollections**: Writes to `/players/{uid}/topicProgress/{topicId}` verify parent `/players/{uid}` exists via `exists()` / `get()` (or `existsAfter()` during atomic registration/first play if needed).
5. **Bounded Arrays & Anti-Inflation Bounds**: `completedTopics` (`size() <= 13`), `completedCUs` (`size() <= 4`), `completedTopicsCount` (`0..13`), `completedCUsCount` (`0..4`), `totalScore` (`0..100000`), `finalScore` (`0..10000`), `bestStreak` (`0..100`).
6. **Temporal Integrity**: `createdAt == request.time` on create; `updatedAt == request.time` on create and update; `createdAt` is immutable.
7. **Secure List Queries**: `allow list` on `/players` explicitly evaluates `isSignedIn() && resource.data.selfieVerified == true && resource.data.totalScore is int`.

## 2. Dirty Dozen Adversarial Payloads
1. **Identity Spoofing (Create)**: User A attempts to create `/players/userB` with `uid: "userB"`. -> `PERMISSION_DENIED`.
2. **Ghost Field Injection (Shadow Update)**: User A attempts to create `/players/userA` with extra field `isAdmin: true`. -> `PERMISSION_DENIED`.
3. **Selfie Tampering (Update)**: User A attempts to update `selfieDataUrl` or `selfieVerified` after initial registration. -> `PERMISSION_DENIED`.
4. **Fake Image URL / Upload Bypass (Create)**: User A sets `selfieDataUrl` to `"https://evil.com/img.jpg"` or `"data:image/png;base64,..."` or `> 60000` chars. -> `PERMISSION_DENIED`.
5. **Unverified Email Write**: Authenticated user with `email_verified: false` tries to create `/players/{uid}`. -> `PERMISSION_DENIED`.
6. **Score Overflow (Value Poisoning)**: User A attempts to set `totalScore: 999999999` or negative `-50`. -> `PERMISSION_DENIED`.
7. **PII Leak (Read)**: User B attempts to `get` `/players/userA/private/account`. -> `PERMISSION_DENIED`.
8. **PII Enumeration (List)**: User B attempts to `list` `/players/userA/private`. -> `PERMISSION_DENIED`.
9. **Array Bomb (Resource Poisoning)**: User A passes 500 elements in `completedTopics`. -> `PERMISSION_DENIED`.
10. **Terminal Lock Bypass / Regression**: User A attempts to unset `finalCompleted` from `true` to `false` or mutate `createdAt`. -> `PERMISSION_DENIED`.
11. **Path ID Poisoning**: User A writes to `/players/userA/topicProgress/invalid$id!with*badchars`. -> `PERMISSION_DENIED`.
12. **Client Timestamp Forgery**: User A writes `updatedAt: "2020-01-01T00:00:00Z"` instead of `request.time`. -> `PERMISSION_DENIED`.
