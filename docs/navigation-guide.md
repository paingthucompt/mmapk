# Navigation Blueprint for BillShin

Google AdSense favors sites with predictable navigation and quick access to trust pages. Use the structure below across desktop and mobile so visitors, reviewers, and clients can reach essential information in one tap.

---

## Top Navigation (Desktop)
1. **Home** – Landing page with product overview, testimonials, and most recent blog feature.  
2. **About Us** – Pulls content from `docs/about-us.md` and reinforces mission, story, and roadmap.  
3. **Guides** – Entry point to the knowledge center. Consider nested categories such as:  
   - *Automation Playbooks* (workflow runbooks)  
   - *Tool Reviews* (platform comparisons, integration breakdowns)  
   - *Beginner Guides* (glossary, payout fundamentals)  
4. **Blog** – Optional if you prefer a chronological feed separate from evergreen guides.  
5. **Privacy Policy** – Uses `docs/privacy-policy.md`; keep the link visible for AdSense checks.  
6. **Contact** – Leads to `docs/contact-us.md` or the live contact page/form.  
7. **CTA button** – “Get Started” or “Client Login” pointing to the portal (`/login`) with accent styling.

Add a search icon on the right side if your content directory exceeds 15 posts. Tie the icon to a modal or command palette so users can type keywords instantly.

---

## Mobile Navigation

- Implement a hamburger icon that slides out a stacked version of the same links above.  
- Keep the CTA visible as a sticky footer button labeled “Get Started” or “Client Login”.  
- Place the search icon inside the header; tapping it should reveal a full-width search input.

---

## Footer Quick Links

- Home  
- About Us  
- Privacy Policy  
- Contact  
- Blog / Guides  
- Support: [support@billshin.app](mailto:support@billshin.app)  
- Terms of Service (add when the policy is published)

Include secondary columns for a newsletter signup, social profiles, or latest resources if space allows.

---

## Implementation Tips

- Highlight the current page using bold text or an underline.  
- Ensure keyboard navigation (Tab/Enter) works for accessibility.  
- Add breadcrumbs on guides and articles for improved SEO signals.  
- Limit primary items to seven to prevent overwhelm.  
- Coordinate with the UI/theming developer so that header, mobile menu, and footer components surface the same structure and stay synchronized with future additions.
