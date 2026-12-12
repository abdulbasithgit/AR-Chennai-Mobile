// Brand marks: WhatsApp / Instagram / Facebook from simple-icons (CC0), and the
// phone-brand logos already used on the previous site (src/content/brands.js).
import {siFacebook, siInstagram, siWhatsapp} from 'simple-icons';

const fromSimpleIcon = (icon) => {
  const Glyph = (props) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path d={icon.path} />
    </svg>
  );
  Glyph.displayName = icon.title;
  return Glyph;
};

export const WhatsAppIcon = fromSimpleIcon(siWhatsapp);
export const InstagramIcon = fromSimpleIcon(siInstagram);
export const FacebookIcon = fromSimpleIcon(siFacebook);

/** A phone brand's logo: its single-colour mark, or its name set as a wordmark. */
export function BrandMark({brand}) {
  if (brand.path) {
    return (
      <svg className="brand-mark" viewBox={brand.viewBox} aria-hidden="true" focusable="false">
        <path d={brand.path} />
      </svg>
    );
  }
  return (
    <svg className="brand-mark brand-mark-word" viewBox={brand.viewBox} aria-hidden="true" focusable="false">
      <text x="100" y="34" textAnchor="middle">
        {brand.wordmark}
      </text>
    </svg>
  );
}
