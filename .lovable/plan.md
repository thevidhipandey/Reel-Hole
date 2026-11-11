# Reel Hole import

## Build
- Recreate the attached Reel Hole experience at the app’s first screen, preserving sign-in, reel saving and search, folders, favorites, notes, related resources, cover images, and data export.
- Move the app’s account and data features to Lovable Cloud, including the required schema and owner-only access. Existing records and user accounts are not included in the archive and will remain pending until exports are supplied.
- Use the uploaded circular mark as the app logo/favicon and the pastel branding board for Open Graph and social sharing metadata.

## Technical approach
- Adapt the source React/TypeScript screens to TanStack Start without changing the project’s pinned framework versions.
- Enable Lovable Cloud before using its generated auth and database clients. Create the schema and security policies in a migration; retain an import ledger for capabilities that cannot yet be verified.
- Prepare the share image at the expected social-preview dimensions, set unique route metadata, then verify the home screen and available app flows in preview.
