# Security rules

- Generate new visitor identifiers with Web Crypto randomness, never timestamps or Math.random, because predictable identifiers must not carry access.
- Treat visitor identifiers and request headers as unverified context, not account identity; ownership must ultimately use verified authentication.
- Artwork-cache maintenance is server-only; client roles must not receive update or delete permissions through storage policies.