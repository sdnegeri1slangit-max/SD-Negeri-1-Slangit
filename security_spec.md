# Security Specification: SDN 1 Slangit Firestore Data Security

This document outlines the security invariants, unauthorized action threats, and verification suites designed for the Firestore database of SD Negeri 1 Slangit.

## 1. Data Invariants and Requirements

*   **Public Read-Access**: General users can read all school metadata elements (Hero, headmaster profile, stats, contact, vision/mission, portal URLs, news, events, and facilities) without authenticating.
*   **Restricted Write-Access**: No public or anonymous users are allowed to write, overwrite, or delete any data within the `school_data` collection.
*   **Operator/Administrator Authentication Only**: Modifying the school data (including modifying critical credentials like the accreditation level, NPSN, NIP, or Masa Bakti) requires being authenticated. Since this application has an admin feature, only authenticated users (or the verified administrator email `sdnegeri1slangit@gmail.com`) can write.

## 2. Threat Vector and "Dirty Dozen" Payload Cases

Here is how potential malicious operations are stopped:

1.  **Identity Spoofing**: Attempting to alter school settings while unauthenticated.
2.  **Privilege Escalation**: Attempting to declare oneself as an administrator within the client payload.
3.  **Invalid Schema (Accreditation Poisoning)**: Writing a non-string or 10MB jumbo payload into the accreditation field of the school document.
4.  **NPSN Injection**: Injecting malicious URLs or scripts inside the numeric NPSN field.
5.  **Invalid NIP representation**: Storing empty strings or massive binary files in the NIP value.
6.  **Masa Bakti Override**: Attempting to clear values or input fake operational spans when unauthenticated.
7.  **Deleting Public Infrastructure**: Attempting to delete `school_data/hero` or `school_data/headmaster` to break the public website renderers.
8.  **Empty Schema Submission**: Deleting required properties such as `title` or `subtitle` inside `school_data/hero`.
9.  **Bypassing Structure**: Creating custom fields inside the `school_data` collection that do not align with the blueprint.

## 3. Firestore rules structure

Our rules inside `firestore.rules` will enforce:
*   Standard rules version 2.
*   Global default-deny: `match /{document=**} { allow read, write: if false; }`
*   Allow reads publicly for `school_data` document paths: `allow read: if true;`
*   Allow writes ONLY for authenticated administrators: `allow write: if request.auth != null && request.auth.token.email == 'sdnegeri1slangit@gmail.com';` (or simple email-checks, with checking `request.auth.token.email_verified == true`).
