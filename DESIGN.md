# Design decisions

The site uses site-owned typography, an original KawEduh mark and an opaque palette based on the dossier. The dark surface and green action accent carry the Ore UI influence through rectangular controls, solid lower borders and common focus states. The light theme mirrors the information hierarchy. Barlow is used for headlines and Source Sans 3 for text, with a system monospace for technical metadata. Both typefaces are self-hosted under the SIL Open Font License.

## Composition comparison

| Direction | Use | Decision |
| --- | --- | --- |
| Asymmetric editorial | Product headline on the left, real Windows screenshot on the right, followed by a release strip and selected work | Home. It makes both the software and the creator's work visible within the first scroll. |
| Product and documentation | Evidence, compatibility and download status first, article navigation alongside the guide | Product, release and docs routes. It makes the next action specific to each task. |
| Project catalog | Search and low-density rows with source imagery | Projects. Media proportions reflect the project; filters stay separate from the row contents. |

The reference captures are local QA material. They are neither embedded nor republished as site assets. Project thumbnails are genuine published screenshots. The app gallery was captured locally from the private beta with a synthetic sample pack. The visible website does not publish its binaries, project internals or logs.

## Interactions

Dark and light themes, minimum 44px primary controls, a flow-based mobile menu with Escape and focus restoration, route-preserving locale switching, and a named native gallery dialog. The homepage matches browser language preferences unless overridden from the language selector. Homepage sections slide in from alternating sides once as they enter view. Reduced motion leaves them static. Voluntary support links appear in the homepage hero and on the contact page. Ads are absent from normal production until enabled and approved. Eligible placements use one reserved slot at the end of selected guides and case studies. Download pages and utility controls have no ad placement.
