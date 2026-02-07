# Specification

## Summary
**Goal:** Fix the deployment domain/slug validation error and redeploy so a fresh Open/Preview link is generated.

**Planned changes:**
- Update deployment configuration to use a valid domain/slug (5–50 chars, letters/numbers/hyphens only, no spaces).
- Rerun the full build + deploy pipeline after the slug fix to produce a new successful deployment.

**User-visible outcome:** The app deploys successfully and provides a new Open/Preview link (ic0.app or icp0.io) that the user can open to access the live app.
