// AR Chennai Mobiles — single page, built with Astryx components.
// Prerendered to static HTML at build time (scripts/build.mjs), then hydrated.
import {useEffect, useRef, useState} from 'react';
import {AppShell} from '@astryxdesign/core/AppShell';
import {TopNav, TopNavHeading, TopNavItem} from '@astryxdesign/core/TopNav';
import {SegmentedControl, SegmentedControlItem} from '@astryxdesign/core/SegmentedControl';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Grid} from '@astryxdesign/core/Grid';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {ClickableCard} from '@astryxdesign/core/ClickableCard';
import {Card} from '@astryxdesign/core/Card';
import {Icon} from '@astryxdesign/core/Icon';
import {Link} from '@astryxdesign/core/Link';
import {Divider} from '@astryxdesign/core/Divider';
import {AspectRatio} from '@astryxdesign/core/AspectRatio';
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {
  ArrowRight, Award, BadgeCheck, CircleCheck, Clock, CreditCard, Ellipsis, Headset, Heart,
  Mail, MapPin, Navigation, Phone, RefreshCw, Rocket, Smartphone, Store, Tags, Trophy, Wrench,
} from 'lucide-react';
import {useLang} from './i18n.jsx';
import {SITE, telUrl, waUrl} from './content/site.js';
import {brands} from './content/brands.js';
import {BrandMark, FacebookIcon, InstagramIcon, WhatsAppIcon} from './components/BrandIcons.jsx';

const IMG = '/assets/images/';

/** Trusted HTML from translations.js (a few strings carry <span>/<strong>/<a>). */
const Html = ({html}) => <span dangerouslySetInnerHTML={{__html: html}} />;

/** One page section: eyebrow, h2, optional lead, then content. */
function PageSection({id, eyebrow, title, lead, children, tone}) {
  const {t} = useLang();
  return (
    <VStack
      as="section"
      id={id}
      aria-labelledby={`${id}-title`}
      gap={8}
      className={`page-section${tone === 'muted' ? ' page-section-muted' : ''}`}>
      <VStack gap={3} hAlign="center" className="section-head">
        {eyebrow && (
          <Text type="label" color="accent" weight="semibold" className="eyebrow">
            {t(eyebrow)}
          </Text>
        )}
        <Heading level={2} id={`${id}-title`} justify="center" textWrap="balance">
          {t(title)}
        </Heading>
        {lead && (
          <Text as="p" display="block" type="large" color="secondary" justify="center" textWrap="balance">
            {t(lead)}
          </Text>
        )}
      </VStack>
      {children}
    </VStack>
  );
}

/* ------------------------------------------------------------ Header */
function Header() {
  const {t, lang, setLang} = useLang();
  const items = [
    ['#brands', 'nav_brands'],
    ['#services', 'nav_services'],
    ['#story', 'nav_story'],
    ['#visit', 'nav_store'],
    ['#contact', 'nav_contact'],
  ];
  return (
    <TopNav
      label={t('nav_label')}
      heading={
        <TopNavHeading
          headingHref="#home"
          logoLabel="AR Chennai Mobiles"
          logo={
            <img
              className="header-logo"
              src={`${IMG}logo-ar-chennai-mobiles-crop.png`}
              alt=""
              width="372"
              height="140"
            />
          }
        />
      }
      startContent={items.map(([href, key]) => (
        <TopNavItem key={href} href={href} label={t(key)} />
      ))}
      endContent={
        <HStack gap={2} vAlign="center">
          <SegmentedControl label={t('lang_label')} value={lang} onChange={setLang} size="sm">
            <SegmentedControlItem value="en" label="English" />
            <SegmentedControlItem value="ta" label="தமிழ்" />
          </SegmentedControl>
          <span className="header-call">
            <Button
              label={t('header_call')}
              variant="primary"
              size="sm"
              href={telUrl}
              icon={<Icon icon={Phone} size="sm" />}
            />
          </span>
        </HStack>
      }
    />
  );
}

/* ------------------------------------------------------------ Hero */
function Hero() {
  const {t} = useLang();
  const videoRef = useRef(null);

  // Start the video download only after the page has loaded (poster shows first).
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const start = () => {
      video.src = `${IMG}Sample4.MP4`;
      video.play?.().catch(() => {});
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, {once: true});
    return () => window.removeEventListener('load', start);
  }, []);

  return (
    <VStack as="section" id="home" aria-labelledby="hero-title" className="hero">
    <Grid columns={{minWidth: 300, max: 2}} gap={10} align="center">
      <VStack gap={6} className="hero-copy">
        <VStack gap={3}>
          <Text type="label" color="accent" weight="semibold" className="eyebrow">
            {t('hero_subtitle')}
          </Text>
          <Heading level={1} type="display-2" id="hero-title" textWrap="balance" className="hero-title">
            <Html html={t('hero_title')} />
          </Heading>
          <Text as="p" display="block" type="large" color="secondary" textWrap="pretty">
            {t('hero_desc')}
          </Text>
        </VStack>
        <HStack gap={3} wrap="wrap" className="hero-actions">
          <Button
            label={t('hero_explore')}
            variant="primary"
            size="lg"
            href="#brands"
            endContent={<Icon icon={ArrowRight} size="sm" />}
          />
          <Button label={t('nav_contact')} variant="secondary" size="lg" href="#contact" />
        </HStack>
        <HStack as="ul" gap={4} wrap="wrap" className="hero-facts">
          {[
            [MapPin, 'fact_location'],
            [Clock, 'fact_hours'],
            [Award, 'fact_since'],
          ].map(([icon, key]) => (
            <HStack as="li" key={key} gap={1.5} vAlign="center">
              <Icon icon={icon} size="sm" color="accent" />
              <Text type="supporting" color="secondary">
                {t(key)}
              </Text>
            </HStack>
          ))}
        </HStack>
      </VStack>
      <VStack gap={3} hAlign="center">
        <AspectRatio ratio={478 / 850} className="hero-media">
          <video
            ref={videoRef}
            poster={`${IMG}hero-video-poster.jpg`}
            preload="none"
            muted
            autoPlay
            loop
            playsInline
            width="478"
            height="850"
            aria-label={t('hero_video_label')}
          />
        </AspectRatio>
        <Link href="#instagram" type="supporting" color="secondary">
          {t('hero_reels')}
        </Link>
      </VStack>
    </Grid>
    </VStack>
  );
}

/* ------------------------------------------------------------ Services */
const SERVICES = [
  ['new', Smartphone, 'wa_price_msg'],
  ['exchange', RefreshCw, 'wa_exchange_msg'],
  ['emi', CreditCard, 'wa_emi_msg'],
  ['repair', Wrench, 'wa_repair_msg'],
];
function Services() {
  const {t} = useLang();
  return (
    <PageSection id="services" eyebrow="services_subtitle" title="services_title" lead="services_lead">
      <Grid columns={{minWidth: 240, max: 4}} gap={4}>
        {SERVICES.map(([key, icon, msg]) => (
          <ClickableCard
            key={key}
            href={waUrl(t(msg))}
            target="_blank"
            label={`${t(`svc_${key}_title`)}: ${t(`svc_${key}_cta`)}`}
            data-track={`service_${key}`}>
            <VStack gap={3}>
              <span className="icon-tile">
                <Icon icon={icon} size="md" color="accent" />
              </span>
              <Heading level={3}>{t(`svc_${key}_title`)}</Heading>
              <Text as="p" display="block" color="secondary">
                {t(`svc_${key}_desc`)}
              </Text>
              <HStack gap={1.5} vAlign="center">
                <Text color="accent" weight="semibold">
                  {t(`svc_${key}_cta`)}
                </Text>
                <Icon icon={ArrowRight} size="sm" color="accent" />
              </HStack>
            </VStack>
          </ClickableCard>
        ))}
      </Grid>
    </PageSection>
  );
}

/* ------------------------------------------------------------ Brands */
function Brands() {
  const {t} = useLang();
  return (
    <PageSection id="brands" eyebrow="brands_subtitle" title="brands_title" lead="brands_lead" tone="muted">
      <Grid columns={{minWidth: 148, max: 7}} gap={3} className="brand-grid">
        {brands.map((brand) => (
          <ClickableCard
            key={brand.name}
            href={waUrl(t('wa_brand_msg', {brand: brand.name}))}
            target="_blank"
            label={`${brand.name}: ${t('brand_ask')}`}>
            <VStack gap={2} hAlign="center" className="brand-tile">
              <span className="brand-badge">
                <BrandMark brand={brand} />
              </span>
              <Heading level={3} justify="center">
                {brand.name}
              </Heading>
              <Text type="supporting" color="secondary" justify="center">
                {t(brand.descKey)}
              </Text>
              <Text type="supporting" color="accent" weight="semibold">
                {t('brand_ask')}
              </Text>
            </VStack>
          </ClickableCard>
        ))}
        <ClickableCard href={waUrl(t('wa_price_msg'))} target="_blank" label={`${t('brand_other_title')}: ${t('brand_ask_wa')}`}>
          <VStack gap={2} hAlign="center" className="brand-tile">
            <span className="brand-badge">
              <Icon icon={Ellipsis} size="lg" color="accent" />
            </span>
            <Heading level={3} justify="center">
              {t('brand_other_title')}
            </Heading>
            <Text type="supporting" color="secondary" justify="center">
              {t('brand_other')}
            </Text>
            <Text type="supporting" color="accent" weight="semibold">
              {t('brand_ask_wa')}
            </Text>
          </VStack>
        </ClickableCard>
      </Grid>
    </PageSection>
  );
}

/* ------------------------------------------------------------ Why us */
const WHY = [BadgeCheck, Tags, CreditCard, RefreshCw, Headset, Store];
function Why() {
  const {t} = useLang();
  return (
    <PageSection id="why" eyebrow="why_subtitle" title="why_title" lead="why_p">
      <Grid columns={{minWidth: 280, max: 3}} columnGap={8} rowGap={6}>
        {WHY.map((icon, i) => (
          <HStack key={i} gap={4} vAlign="start">
            <span className="icon-tile">
              <Icon icon={icon} size="md" color="accent" />
            </span>
            <VStack gap={1}>
              <Heading level={3}>{t(`why${i + 1}_title`)}</Heading>
              <Text as="p" display="block" color="secondary">
                {t(`why${i + 1}_desc`)}
              </Text>
            </VStack>
          </HStack>
        ))}
      </Grid>
    </PageSection>
  );
}

/* ------------------------------------------------------------ Visit */
const GALLERY = [
  ['store-slide-1.jpg', 'Smartphones, smartwatches and accessories on display inside AR Chennai Mobiles showroom, Karaikudi'],
  ['store-slide-2.jpg', 'Latest iPhone, Samsung and Vivo phones on the shelves at AR Chennai Mobiles, Sekkalai Road, Karaikudi'],
  ['store-slide-3.jpg', 'Brand awards from Oppo, OnePlus and others won by AR Chennai Mobiles, Karaikudi'],
];
function Visit() {
  const {t} = useLang();
  return (
    <PageSection id="visit" eyebrow="store_subtitle" title="store_title" tone="muted">
      <Grid columns={{minWidth: 320, max: 2}} gap={8} align="center">
        <VStack gap={5}>
          <VStack gap={2}>
            <Heading level={3}>{t('store_h3')}</Heading>
            <Text as="p" display="block" color="secondary">
              {t('store_p')}
            </Text>
          </VStack>
          <Card variant="default" padding={5}>
            <VStack gap={3}>
              <HStack gap={3} vAlign="start">
                <Icon icon={MapPin} color="accent" />
                <VStack gap={0.5}>
                  <Text weight="semibold">{t('store_branch')}</Text>
                  <Text lang="ta" color="secondary">{t('store_addr_ta')}</Text>
                  <Text color="secondary">Sekkalai Road, Karaikudi - 630001, Sivaganga District</Text>
                </VStack>
              </HStack>
              <Divider />
              <HStack gap={3} vAlign="center">
                <Icon icon={Clock} color="accent" />
                <Text color="secondary">{t('store_hours')}</Text>
              </HStack>
            </VStack>
          </Card>
          <HStack gap={3} wrap="wrap">
            <Button
              label={t('cta_directions')}
              variant="primary"
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener"
              icon={<Icon icon={Navigation} size="sm" />}
            />
            <Button label={t('cta_call_store')} variant="secondary" href={telUrl} icon={<Icon icon={Phone} size="sm" />} />
          </HStack>
        </VStack>
        <AspectRatio ratio={4 / 3} className="map-frame">
          <iframe
            src={SITE.mapEmbedUrl}
            title="AR Chennai Mobiles on Google Maps"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </AspectRatio>
      </Grid>
      <VStack gap={4}>
        <Heading level={3}>{t('gallery_title')}</Heading>
        <Grid columns={{minWidth: 260, max: 3}} gap={3}>
          {GALLERY.map(([file, alt]) => (
            <AspectRatio key={file} ratio={2} className="photo">
              <img src={`${IMG}${file}`} alt={alt} width="1100" height="825" loading="lazy" decoding="async" />
            </AspectRatio>
          ))}
        </Grid>
      </VStack>
    </PageSection>
  );
}

/* ------------------------------------------------------------ Instagram */
function Instagram() {
  const {t} = useLang();
  const gridRef = useRef(null);

  // Instagram's embed script loads only when the reels come near the screen.
  // The blockquotes are set as raw HTML so React never re-renders what
  // Instagram replaces with iframes.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const titleFrames = new MutationObserver(() => {
      grid.querySelectorAll('iframe:not([title])').forEach((f) => f.setAttribute('title', t('insta_iframe_title')));
    });
    titleFrames.observe(grid, {childList: true, subtree: true});
    const load = () => {
      if (document.querySelector('script[src*="instagram.com/embed.js"]')) return;
      const s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.instagram.com/embed.js';
      document.body.appendChild(s);
    };
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        load();
      }
    }, {rootMargin: '300px 0px'});
    io.observe(grid);
    return () => {
      io.disconnect();
      titleFrames.disconnect();
    };
  }, [t]);

  // The link inside each blockquote is Instagram's own fallback: it shows
  // until embed.js turns the blockquote into the reel (and without JavaScript).
  const reels = SITE.reels
    .map(
      (url, i) =>
        `<blockquote class="instagram-media" data-instgrm-permalink="${url}" data-instgrm-version="14">` +
        `<a href="${url}" target="_blank" rel="noopener">${t('insta_view')} ${i + 1}</a></blockquote>`,
    )
    .join('');

  // A language switch replaces the blockquotes: let Instagram embed them again.
  useEffect(() => {
    window.instgrm?.Embeds?.process();
  }, [reels]);

  return (
    <PageSection id="instagram" eyebrow="insta_subtitle" title="insta_title" lead="insta_p">
      <div ref={gridRef} className="insta-grid" dangerouslySetInnerHTML={{__html: reels}} />
      <HStack hAlign="center" className="wrap-button">
        <Button
          label={t('insta_btn')}
          variant="secondary"
          href={SITE.instagramUrl}
          target="_blank"
          rel="noopener"
          icon={<Icon icon={InstagramIcon} size="sm" />}>
          <Text color="inherit" weight="semibold" textWrap="balance">
            {t('insta_btn')}
          </Text>
        </Button>
      </HStack>
    </PageSection>
  );
}

/* ------------------------------------------------------------ Story + Vision */
function Story() {
  const {t} = useLang();
  const values = [
    [Rocket, 'story_card1'],
    [Heart, 'story_card2'],
    [Trophy, 'story_card3'],
  ];
  const stats = [
    ['23+', 'stat_years'],
    ['1M+', 'stat_customers'],
    ['25+', 'stat_brands'],
  ];
  return (
    <PageSection id="story" eyebrow="story_subtitle" title="story_title">
      <Grid columns={{minWidth: 320, max: 2}} gap={10} align="start">
        <VStack gap={4} className="prose">
          {['story_p1', 'story_p2', 'story_p3'].map((k) => (
            <Text key={k} as="p" display="block" type="large" color="secondary">
              {t(k)}
            </Text>
          ))}
        </VStack>
        <VStack gap={6}>
          <Grid columns={3} gap={3} className="stats">
            {stats.map(([n, k]) => (
              <VStack key={k} gap={1} hAlign="center" className="stat">
                <Text as="div" display="block" type="display-3" color="accent" weight="bold" justify="center">
                  {n}
                </Text>
                <Text type="supporting" color="secondary" justify="center">
                  {t(k)}
                </Text>
              </VStack>
            ))}
          </Grid>
          <Divider />
          <VStack as="ul" gap={4} className="plain-list">
            {values.map(([icon, k]) => (
              <HStack as="li" key={k} gap={4} vAlign="start">
                <span className="icon-tile">
                  <Icon icon={icon} size="md" color="accent" />
                </span>
                <VStack gap={0.5}>
                  <Heading level={3}>{t(`${k}_title`)}</Heading>
                  <Text color="secondary">{t(`${k}_desc`)}</Text>
                </VStack>
              </HStack>
            ))}
          </VStack>
        </VStack>
      </Grid>
    </PageSection>
  );
}

function Vision() {
  const {t} = useLang();
  return (
    <PageSection id="vision" eyebrow="vision_subtitle" title="vision_title" tone="muted">
      <VStack gap={5} className="narrow">
        <Heading level={3}>{t('vision_h3')}</Heading>
        <Text as="p" display="block" type="large" color="secondary">
          {t('vision_p1')}
        </Text>
        <Text as="p" display="block" color="secondary">
          {t('vision_p2')}
        </Text>
        <VStack as="ul" gap={3} className="plain-list">
          {[1, 2, 3, 4].map((i) => (
            <HStack as="li" key={i} gap={3} vAlign="start">
              <Icon icon={CircleCheck} size="md" color="accent" />
              <Text color="secondary">
                <Html html={t(`vision_li${i}`)} />
              </Text>
            </HStack>
          ))}
        </VStack>
      </VStack>
    </PageSection>
  );
}

/* ------------------------------------------------------------ FAQ */
// Questions/answers must stay identical to the FAQPage JSON-LD in site/index.html.
const FAQ_IDS = ['faq-emi', 'faq-exchange', 'faq-warranty', 'faq-timings', 'faq-location'];
function Faq() {
  const {t} = useLang();
  return (
    <PageSection id="faq" eyebrow="faq_subtitle" title="faq_title">
      <Card padding={2} className="narrow">
        <CollapsibleGroup type="multiple" hasDividers>
          {FAQ_IDS.map((id, i) => (
            <Collapsible
              key={id}
              value={id}
              trigger={
                <Text id={id} weight="semibold">
                  {t(`faq${i + 1}_q`)}
                </Text>
              }>
              <Text as="p" display="block" color="secondary" className="faq-answer">
                <Html html={t(`faq${i + 1}_a`)} />
              </Text>
            </Collapsible>
          ))}
        </CollapsibleGroup>
      </Card>
    </PageSection>
  );
}

/* ------------------------------------------------------------ Contact */
function ContactForm() {
  const {t} = useLang();
  const [values, setValues] = useState({name: '', phone: '', subject: '', message: ''});
  const [errors, setErrors] = useState({});
  const set = (field) => (value) => {
    setValues((v) => ({...v, [field]: value}));
    setErrors((e) => ({...e, [field]: undefined}));
  };
  const status = (field) => (errors[field] ? {type: 'error', message: errors[field]} : undefined);

  const onSubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(Object.entries(values).map(([k, x]) => [k, x.trim()]));
    const next = {};
    for (const k of Object.keys(v)) if (!v[k]) next[k] = t('form_required');
    if (v.phone && !/^[0-9+\s-]{10,15}$/.test(v.phone)) next.phone = t('form_phone_invalid');
    setErrors(next);
    if (Object.keys(next).length) {
      document.getElementById(`cf-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    const url = waUrl(t('wa_contact_msg', v));
    // Only the fact that the form was sent - never the visitor's details.
    window.arTrack?.('contact_submit', {});
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url; // pop-up blocked: open WhatsApp here
  };

  return (
    <Card padding={6}>
      <form id="contactForm" onSubmit={onSubmit} noValidate>
        <VStack gap={4}>
          <TextInput id="cf-name" htmlName="name" label={t('form_name')} value={values.name} onChange={set('name')} autoComplete="name" isRequired status={status('name')} width="100%" />
          <TextInput id="cf-phone" htmlName="phone" type="tel" inputMode="tel" label={t('form_phone')} value={values.phone} onChange={set('phone')} autoComplete="tel" isRequired status={status('phone')} width="100%" />
          <TextInput id="cf-subject" htmlName="subject" label={t('form_subject')} value={values.subject} onChange={set('subject')} isRequired status={status('subject')} width="100%" />
          <TextArea id="cf-message" htmlName="message" label={t('form_message')} value={values.message} onChange={set('message')} rows={5} isRequired status={status('message')} width="100%" />
          <Button type="submit" label={t('form_send')} variant="primary" size="lg" icon={<Icon icon={WhatsAppIcon} size="sm" />} />
          <Text type="supporting" color="secondary">
            {t('form_note')}
          </Text>
        </VStack>
      </form>
    </Card>
  );
}

function Contact() {
  const {t} = useLang();
  const row = (icon, title, children) => (
    <HStack gap={4} vAlign="start">
      <span className="icon-tile">
        <Icon icon={icon} size="md" color="accent" />
      </span>
      <VStack gap={0.5}>
        <Heading level={3}>{title}</Heading>
        {children}
      </VStack>
    </HStack>
  );
  return (
    <PageSection id="contact" eyebrow="contact_subtitle" title="contact_title" tone="muted">
      <Grid columns={{minWidth: 320, max: 2}} gap={10} align="start">
        <VStack gap={5}>
          <VStack gap={2}>
            <Heading level={3}>{t('contact_h3')}</Heading>
            <Text as="p" display="block" color="secondary">
              {t('contact_p')}
            </Text>
          </VStack>
          {row(Phone, t('contact_phone'), SITE.phones.map((p) => (
            <Link key={p.tel} href={`tel:${p.tel}`} color="secondary">
              {p.display}
            </Link>
          )))}
          {row(Mail, t('contact_email'), (
            <Link href={`mailto:${SITE.email}`} color="secondary">
              {SITE.email}
            </Link>
          ))}
          {row(Clock, t('contact_hours'), <Text color="secondary">{t('store_hours')}</Text>)}
          {row(MapPin, t('contact_address'), (
            <>
              <Text lang="ta" color="secondary">{t('contact_addr_ta')}</Text>
              <Text color="secondary">Sekkalai Road, Karaikudi - 630001, Sivaganga District</Text>
            </>
          ))}
          <HStack gap={2}>
            <Button label="Facebook" isIconOnly variant="secondary" href={SITE.facebookUrl} target="_blank" rel="noopener" icon={<Icon icon={FacebookIcon} />} />
            <Button label="Instagram" isIconOnly variant="secondary" href={SITE.instagramUrl} target="_blank" rel="noopener" icon={<Icon icon={InstagramIcon} />} />
          </HStack>
        </VStack>
        <ContactForm />
      </Grid>
    </PageSection>
  );
}

/* ------------------------------------------------------------ Footer */
function Footer() {
  const {t} = useLang();
  const col = (title, links) => (
    <VStack gap={3}>
      <Heading level={2} className="footer-heading">
        {title}
      </Heading>
      <VStack as="ul" gap={2} className="plain-list">
        {links.map(([href, label, extra]) => (
          <li key={label}>
            <Link href={href} color="secondary" {...extra}>
              {label}
            </Link>
          </li>
        ))}
      </VStack>
    </VStack>
  );
  return (
    <VStack as="footer" gap={8} className="site-footer">
      <Grid columns={{minWidth: 220, max: 4}} gap={8}>
        <VStack gap={3}>
          <img className="footer-logo" src={`${IMG}logo-ar-chennai-mobiles-crop.png`} alt="AR Chennai Mobiles Karaikudi logo" width="372" height="140" loading="lazy" decoding="async" />
          <Text as="p" display="block" color="secondary">
            {t('footer_brand')}
          </Text>
          {/* Always Tamil (not part of the language switch) so Tamil search terms are in the HTML. */}
          <Text as="p" display="block" type="supporting" color="secondary" lang="ta">
            காரைக்குடி மொபைல் ஷோரூம் – AR சென்னை மொபைல்ஸ், செக்காலை சாலை, காரைக்குடி. ஐபோன், சாம்சங், விவோ, ஒப்போ, ஒன்பிளஸ், ரெட்மி மொபைல்கள் சிறந்த விலையில், EMI மற்றும் எக்ஸ்சேஞ்ச் வசதியுடன். இன்றைய மொபைல் விலைக்கு வாட்ஸ்அப் செய்யுங்கள்.
          </Text>
        </VStack>
        {col(t('footer_quicklinks'), [
          ['#home', t('nav_home')],
          ['#story', t('nav_story')],
          ['#brands', t('footer_brands')],
          ['#faq', t('footer_faq')],
          ['#contact', t('footer_contact')],
        ])}
        {col(t('footer_services'), [
          ['#services', t('footer_repair')],
          ['#faq-exchange', t('footer_tradein')],
          ['#faq-emi', t('footer_financing')],
          ['#contact', t('footer_support')],
        ])}
        <VStack gap={3}>
          <Heading level={2} className="footer-heading">
            {t('footer_visit')}
          </Heading>
          <VStack gap={2}>
            <Link href={SITE.mapsUrl} target="_blank" rel="noopener" color="secondary">
              {t('addr_full')}
            </Link>
            <Text color="secondary">{t('store_hours')}</Text>
            {SITE.phones.map((p) => (
              <Link key={p.tel} href={`tel:${p.tel}`} color="secondary">
                {p.display}
              </Link>
            ))}
            <Link href={`mailto:${SITE.email}`} color="secondary">
              {SITE.email}
            </Link>
          </VStack>
          <HStack gap={2}>
            <Button label="Facebook" isIconOnly size="sm" variant="ghost" href={SITE.facebookUrl} target="_blank" rel="noopener" icon={<Icon icon={FacebookIcon} />} />
            <Button label="Instagram" isIconOnly size="sm" variant="ghost" href={SITE.instagramUrl} target="_blank" rel="noopener" icon={<Icon icon={InstagramIcon} />} />
          </HStack>
        </VStack>
      </Grid>
      <Divider />
      <VStack gap={1} hAlign="center">
        <Text type="supporting" color="secondary" justify="center">
          <Text type="inherit" color="accent" weight="semibold">
            {t('footer_reg')}
          </Text>{' '}
          {SITE.gst}
        </Text>
        <Text type="supporting" color="secondary" justify="center">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> AR Chennai Mobiles. {t('footer_rights')}
        </Text>
      </VStack>
    </VStack>
  );
}

/* ------------------------------------------------------------ Mobile action bar */
// Icon above a short label, so all three fit side by side even at 320px.
function BarButton({label, icon, ...rest}) {
  return (
    <Button label={label} width="100%" {...rest}>
      <VStack gap={0.5} hAlign="center">
        <Icon icon={icon} size="sm" />
        <Text type="supporting" color="inherit" weight="semibold" justify="center">
          {label}
        </Text>
      </VStack>
    </Button>
  );
}

function MobileActionBar() {
  const {t} = useLang();
  return (
    <HStack as="nav" aria-label={t('quick_contact')} gap={2} className="mobile-bar">
      <BarButton label={t('fab_call')} icon={Phone} variant="primary" href={telUrl} />
      <BarButton label={t('fab_whatsapp')} icon={WhatsAppIcon} variant="secondary" href={waUrl(t('wa_general_msg'))} target="_blank" rel="noopener" />
      <BarButton label={t('bar_directions')} icon={Navigation} variant="secondary" href={SITE.mapsUrl} target="_blank" rel="noopener" />
    </HStack>
  );
}

export default function App() {
  return (
    <AppShell height="auto" variant="surface" topNav={<Header />}>
      <VStack gap={0} className="page">
        <Hero />
        <Services />
        <Brands />
        <Why />
        <Visit />
        <Instagram />
        <Story />
        <Vision />
        <Faq />
        <Contact />
        <Footer />
      </VStack>
      <MobileActionBar />
    </AppShell>
  );
}
