# Certificate images

Drop certificate images here, named after the certification id in
`src/data/certifications.ts` (for example `temenos-digital-development.png`),
then set `imageUrl: '/certificates/<id>.png'` on that entry.

Credential verification links go in the same entry's `credentialUrl` field.
A card shows a verification link only when a real URL is supplied — the UI
never displays a "verified" badge it cannot evidence.
