// AR Chennai Mobiles — V2 "Showroom Gold".
// One page built with Astryx components, prerendered to static HTML at build
// time (scripts/build.mjs) and then hydrated. Art direction (full-bleed hero,
// photo mosaic, map with a floating card, scroll rows) lives in styles.css and
// uses the ar-chennai theme tokens only.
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
import {Collapsible, CollapsibleGroup} from '@astryxdesign/core/Collapsible';
import {TextInput} from '@astryxdesign/core/TextInput';
import {TextArea} from '@astryxdesign/core/TextArea';
import {
  ArrowRight, BadgeCheck, Clock, CreditCard, Ellipsis, Headset, Heart, Mail, MapPin, MessageCircle,
  Navigation, Phone, RefreshCw, Rocket, Smartphone, Store, Tags, Trophy, Wrench,
} from 'lucide-react';
import {useLang} from './i18n.jsx';
import {SITE, telUrl, waUrl} from './content/site.js';
import {brands} from './content/brands.js';
import {BrandMark, FacebookIcon, InstagramIcon, WhatsAppIcon} from './components/BrandIcons.jsx';

const IMG = '/assets/images/';
const ADDRESS_EN = 'Sekkalai Road, Karaikudi - 630001, Sivaganga District';

/** Trusted HTML from translations.js (a few strings carry <span>/<strong>/<a>). */
const Html = ({html}) => <span dangerouslySetInnerHTML={{__html: html}} />;

/* ------------------------------------------------------------ Building blocks */

/** A full-width band; its content sits in the centred page column. */
function Band({id, tone = 'base', className = '', children, labelled = true}) {
  return (
    <VStack
      as="section"
      id={id}
      aria-labelledby={labelled ? `${id}-title` : undefined}
      className={`band band-${tone} ${className}`}>
      <VStack gap={8} className="wrap">
        {children}
      </VStack>
    </VStack>
  );
}

/** Left-aligned editorial heading: gold rule + eyebrow, display title, lead. */
function SectionHead({id, eyebrow, title, lead, children}) {
  const {t} = useLang();
  return (
    <VStack gap={3} className="head reveal">
      {eyebrow && (
        <Text type="label" color="accent" weight="semibold" className="eyebrow">
          {t(eyebrow)}
        </Text>
      )}
      <Heading level={2} type="display-3" id={`${id}-title`} textWrap="balance">
        {t(title)}
      </Heading>
      {lead && (
        <Text as="p" display="block" type="large" color="secondary" textWrap="pretty" className="measure">
          {t(lead)}
        </Text>
      )}
      {children}
    </VStack>
  );
}

const IconTile = ({icon}) => (
  <span className="icon-tile">
    <Icon icon={icon} size="md" color="accent" />
  </span>
);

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
          logo={<img className="header-logo" src={`${IMG}logo-ar-chennai-mobiles-crop.png`} alt="" width="372" height="140" />}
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
            <Button label={t('header_call')} variant="primary" size="sm" href={telUrl} icon={<Icon icon={Phone} size="sm" />} />
          </span>
        </HStack>
      }
    />
  );
}

/* ------------------------------------------------------------ Hero */
function Hero() {
  const {t} = useLang();
  return (
    <VStack as="section" id="home" aria-labelledby="hero-title" className="hero">
      {/* Phones: the portrait showroom shot. Tablets and up: the smartphone wall. */}
      <picture className="hero-media">
        <source
          media="(min-width: 48rem)"
          srcSet={`${IMG}showroom-smartphones-960.jpg 960w, ${IMG}showroom-smartphones.jpg 1600w`}
          sizes="100vw"
        />
        <img
          src={`${IMG}hero-video-poster.jpg`}
          alt="Inside the AR Chennai Mobiles showroom on Sekkalai Road, Karaikudi"
          width="478"
          height="850"
          fetchPriority="high"
        />
      </picture>
      <VStack gap={6} className="wrap hero-content">
        <Text type="label" weight="semibold" className="hero-pill">
          {t('hero_subtitle')}
        </Text>
        <Heading level={1} type="display-1" id="hero-title" textWrap="balance" className="hero-title">
          <Html html={t('hero_title')} />
        </Heading>
        <Text as="p" display="block" type="large" color="secondary" textWrap="pretty" className="hero-desc">
          {t('hero_desc')}
        </Text>
        <HStack gap={3} wrap="wrap" className="hero-actions">
          <Button label={t('hero_explore')} variant="primary" size="lg" href="#brands" endContent={<Icon icon={ArrowRight} size="sm" />} />
          <Button label={t('nav_contact')} variant="secondary" size="lg" href="#contact" />
        </HStack>
        <HStack as="ul" gap={2} wrap="wrap" className="hero-facts">
          {[
            [MapPin, 'fact_location'],
            [Clock, 'fact_hours'],
            [Smartphone, 'fact_services'],
          ].map(([icon, key]) => (
            <HStack as="li" key={key} gap={1.5} vAlign="center" className="hero-fact">
              <Icon icon={icon} size="sm" color="accent" />
              <Text type="supporting">{t(key)}</Text>
            </HStack>
          ))}
        </HStack>
      </VStack>
    </VStack>
  );
}

/* ------------------------------------------------------------ Brands: logo wall */
function Brands() {
  const {t} = useLang();
  return (
    <Band id="brands" tone="muted">
      <HStack gap={4} wrap="wrap" vAlign="end" hAlign="between" className="head-row">
        <SectionHead id="brands" eyebrow="brands_subtitle" title="brands_title" lead="brands_lead" />
        <span className="head-action">
          <Button
            label={t('hero_cta_price')}
            variant="secondary"
            href={waUrl(t('wa_price_msg'))}
            target="_blank"
            rel="noopener"
            icon={<Icon icon={WhatsAppIcon} size="sm" />}
          />
        </span>
      </HStack>
      <Grid columns={{minWidth: 76, max: 7}} gap={2} className="brand-wall reveal">
        {brands.map((brand) => (
          <ClickableCard
            key={brand.name}
            padding={3}
            href={waUrl(t('wa_brand_msg', {brand: brand.name}))}
            target="_blank"
            label={`${brand.name}: ${t(brand.descKey)}. ${t('brand_ask')}`}
            className={`brand-tile${brand.wordmark ? ' brand-tile-word' : ''}`}>
            <VStack gap={1.5} hAlign="center">
              <span className="brand-badge">
                <BrandMark brand={brand} />
              </span>
              <Text as="h3" type="supporting" weight="semibold" justify="center" className="brand-name">
                {brand.name}
              </Text>
              <Text type="supporting" color="secondary" justify="center" className="brand-desc">
                {t(brand.descKey)}
              </Text>
            </VStack>
          </ClickableCard>
        ))}
        <ClickableCard
          padding={3}
          href={waUrl(t('wa_price_msg'))}
          target="_blank"
          label={`${t('brand_other_title')}: ${t('brand_other')} ${t('brand_ask_wa')}`}
          className="brand-tile brand-tile-other">
          <VStack gap={1.5} hAlign="center">
            <span className="brand-badge">
              <Icon icon={Ellipsis} size="lg" color="accent" />
            </span>
            <Text as="h3" type="supporting" weight="semibold" justify="center">
              {t('brand_other_title')}
            </Text>
            <Text type="supporting" color="secondary" justify="center" className="brand-desc">
              {t('brand_other')}
            </Text>
          </VStack>
        </ClickableCard>
      </Grid>
    </Band>
  );
}

/* ------------------------------------------------------------ Services: 2 x 2 */
const SERVICES = [
  ['new', Smartphone, 'wa_price_msg'],
  ['exchange', RefreshCw, 'wa_exchange_msg'],
  ['emi', CreditCard, 'wa_emi_msg'],
  ['repair', Wrench, 'wa_repair_msg'],
];
function Services() {
  const {t} = useLang();
  return (
    <Band id="services">
      <VStack className="split">
        <SectionHead id="services" eyebrow="services_subtitle" title="services_title" lead="services_lead" />
        <Grid columns={2} gap={3} className="services-grid reveal">
          {SERVICES.map(([key, icon, msg]) => (
            <ClickableCard
              key={key}
              padding={4}
              href={waUrl(t(msg))}
              target="_blank"
              label={`${t(`svc_${key}_title`)}: ${t(`svc_${key}_cta`)}`}
              className="service-card">
              <VStack gap={2}>
                <IconTile icon={icon} />
                <Heading level={3}>{t(`svc_${key}_title`)}</Heading>
                <Text as="p" display="block" type="supporting" color="secondary">
                  {t(`svc_${key}_desc`)}
                </Text>
                <HStack gap={1} vAlign="center" className="service-cta">
                  <Text type="supporting" color="accent" weight="semibold">
                    {t(`svc_${key}_cta`)}
                  </Text>
                  <Icon icon={ArrowRight} size="xsm" color="accent" />
                </HStack>
              </VStack>
            </ClickableCard>
          ))}
        </Grid>
      </VStack>
    </Band>
  );
}

/* ------------------------------------------------------------ Showroom: photo mosaic */
function ShowroomVideo() {
  const {t} = useLang();
  const ref = useRef(null);
  // The 4.5 MB video downloads only when its tile comes into view, and pauses
  // when it leaves. With reduced motion it waits for the visitor to press play.
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) video.controls = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = `${IMG}Sample4.MP4`;
          if (!reduce) video.play?.().catch(() => {});
        } else {
          video.pause?.();
        }
      },
      {rootMargin: '200px 0px'},
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      poster={`${IMG}hero-video-poster.jpg`}
      preload="none"
      muted
      loop
      playsInline
      width="478"
      height="850"
      aria-label={t('hero_video_label')}
    />
  );
}

function Showroom() {
  const {t} = useLang();
  const tiles = [
    {
      key: 'smartphones',
      cap: 'cap_smartphones',
      media: (
        <img
          src={`${IMG}showroom-smartphones.jpg`}
          srcSet={`${IMG}showroom-smartphones-960.jpg 960w, ${IMG}showroom-smartphones.jpg 1600w`}
          sizes="(min-width: 64rem) 50vw, 85vw"
          alt="Latest Oppo, Realme, Vivo and Samsung smartphones on the shelves at AR Chennai Mobiles, Sekkalai Road, Karaikudi"
          width="1600"
          height="840"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {key: 'video', cap: 'cap_video', media: <ShowroomVideo />},
    {
      key: 'feature',
      cap: 'cap_feature',
      media: (
        <img
          src={`${IMG}showroom-feature-phones-960.jpg`}
          srcSet={`${IMG}showroom-feature-phones-960.jpg 960w, ${IMG}showroom-feature-phones.jpg 1600w`}
          sizes="(min-width: 64rem) 25vw, 85vw"
          alt="Feature phones, smartwatches and accessories on display inside AR Chennai Mobiles showroom, Karaikudi"
          width="1600"
          height="840"
          loading="lazy"
          decoding="async"
        />
      ),
    },
    {
      key: 'awards',
      cap: 'cap_awards',
      media: (
        <img
          src={`${IMG}showroom-awards-640.jpg`}
          srcSet={`${IMG}showroom-awards-640.jpg 640w, ${IMG}showroom-awards.jpg 1200w`}
          sizes="(min-width: 64rem) 25vw, 60vw"
          alt="Awards from Oppo, OnePlus, HDB Financial Services and Lions International presented to Chennai Mobile, Ramnad"
          width="1200"
          height="965"
          loading="lazy"
          decoding="async"
        />
      ),
    },
  ];
  return (
    <Band id="showroom" tone="ink">
      <SectionHead id="showroom" eyebrow="gallery_eyebrow" title="gallery_title" lead="gallery_lead" />
      <VStack as="ul" className="mosaic reveal">
        {tiles.map((tile) => (
          <li key={tile.key} className={`mosaic-tile mosaic-${tile.key}`}>
            <figure>
              {tile.media}
              <figcaption>
                <Text type="supporting" weight="semibold">
                  {t(tile.cap)}
                </Text>
              </figcaption>
            </figure>
          </li>
        ))}
      </VStack>
    </Band>
  );
}

/* ------------------------------------------------------------ Why us */
const WHY = [BadgeCheck, Tags, CreditCard, RefreshCw, Headset, Store];
function Why() {
  const {t} = useLang();
  return (
    <Band id="why">
      <VStack className="split split-wide">
        <SectionHead id="why" eyebrow="why_subtitle" title="why_title" lead="why_lead" />
        <Grid columns={{minWidth: 150, max: 2}} columnGap={6} rowGap={6} className="reveal">
          {WHY.map((icon, i) => (
            <VStack key={i} gap={2} className="why-item">
              <IconTile icon={icon} />
              <Heading level={3}>{t(`why${i + 1}_title`)}</Heading>
              <Text as="p" display="block" type="supporting" color="secondary">
                {t(`why${i + 1}_desc`)}
              </Text>
            </VStack>
          ))}
        </Grid>
      </VStack>
    </Band>
  );
}

/* ------------------------------------------------------------ Visit: map + floating card */
function Visit() {
  const {t} = useLang();
  return (
    <VStack as="section" id="visit" aria-labelledby="visit-title" className="visit">
      <VStack className="visit-map">
        <iframe
          src={SITE.mapEmbedUrl}
          title="AR Chennai Mobiles on Google Maps"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </VStack>
      <VStack className="wrap visit-inner">
        <Card padding={6} elevation="high" className="visit-card reveal">
          <VStack gap={5}>
            <VStack gap={3}>
              <Text type="label" color="accent" weight="semibold" className="eyebrow">
                {t('store_subtitle')}
              </Text>
              <Heading level={2} type="display-3" id="visit-title" textWrap="balance">
                {t('store_title')}
              </Heading>
              <Heading level={3}>{t('store_h3')}</Heading>
              <Text as="p" display="block" color="secondary">
                {t('store_p')}
              </Text>
            </VStack>
            <VStack gap={3}>
              <HStack gap={3} vAlign="start">
                <Icon icon={MapPin} color="accent" />
                <VStack gap={0.5}>
                  <Text weight="semibold">{t('store_branch')}</Text>
                  <Text lang="ta" color="secondary">
                    {t('store_addr_ta')}
                  </Text>
                  <Text color="secondary">{ADDRESS_EN}</Text>
                </VStack>
              </HStack>
              <Divider />
              <HStack gap={3} vAlign="center">
                <Icon icon={Clock} color="accent" />
                <Text color="secondary">{t('store_hours')}</Text>
              </HStack>
            </VStack>
            <HStack gap={2} wrap="wrap">
              <Button label={t('cta_directions')} variant="primary" href={SITE.mapsUrl} target="_blank" rel="noopener" icon={<Icon icon={Navigation} size="sm" />} />
              <Button label={t('cta_call_store')} variant="secondary" href={telUrl} icon={<Icon icon={Phone} size="sm" />} />
              <Button
                label={t('fab_whatsapp')}
                variant="secondary"
                href={waUrl(t('wa_general_msg'))}
                target="_blank"
                rel="noopener"
                icon={<Icon icon={WhatsAppIcon} size="sm" />}
              />
            </HStack>
          </VStack>
        </Card>
      </VStack>
    </VStack>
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
  return (
    <Band id="story">
      <VStack className="split">
        <VStack gap={6}>
          <SectionHead id="story" eyebrow="story_subtitle" title="story_title" />
          <VStack as="ul" gap={4} className="plain-list reveal">
            {values.map(([icon, k]) => (
              <HStack as="li" key={k} gap={3} vAlign="start">
                <IconTile icon={icon} />
                <VStack gap={0.5}>
                  <Heading level={3}>{t(`${k}_title`)}</Heading>
                  <Text type="supporting" color="secondary">
                    {t(`${k}_desc`)}
                  </Text>
                </VStack>
              </HStack>
            ))}
          </VStack>
        </VStack>
        <VStack gap={4} className="prose reveal">
          <Text as="p" display="block" type="large" className="lede">
            {t('story_p1')}
          </Text>
          {['story_p2', 'story_p3'].map((k) => (
            <Text key={k} as="p" display="block" color="secondary">
              {t(k)}
            </Text>
          ))}
        </VStack>
      </VStack>
    </Band>
  );
}

function Vision() {
  const {t} = useLang();
  return (
    <Band id="vision" tone="glow">
      <VStack gap={4} className="vision-intro reveal">
        <Text type="label" color="accent" weight="semibold" className="eyebrow">
          {t('vision_subtitle')}
        </Text>
        <Heading level={2} type="display-3" id="vision-title">
          {t('vision_title')}
        </Heading>
        <Heading level={3} type="display-2" textWrap="balance" className="vision-statement">
          {t('vision_h3')}
        </Heading>
        <Text as="p" display="block" type="large" color="secondary" className="measure">
          {t('vision_p1')}
        </Text>
        <Text as="p" display="block" color="secondary" className="measure">
          {t('vision_p2')}
        </Text>
      </VStack>
      <ol className="principles plain-list reveal">
        {[1, 2, 3, 4].map((i) => (
          <VStack as="li" key={i} gap={2} className="principle">
            <Text type="display-3" color="accent" weight="bold" className="principle-num" aria-hidden="true">
              {`0${i}`}
            </Text>
            <Text type="supporting" color="secondary">
              <Html html={t(`vision_li${i}`)} />
            </Text>
          </VStack>
        ))}
      </ol>
    </Band>
  );
}

/* ------------------------------------------------------------ Instagram: compact reel row */
function Instagram() {
  const {t} = useLang();
  const gridRef = useRef(null);

  // Instagram's embed script loads only when the reels come near the screen.
  // The blockquotes are raw HTML so React never re-renders what Instagram
  // replaces with iframes.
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
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      {rootMargin: '300px 0px'},
    );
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
    <Band id="instagram" tone="muted">
      <HStack gap={4} wrap="wrap" vAlign="end" hAlign="between" className="head-row">
        <SectionHead id="instagram" eyebrow="insta_subtitle" title="insta_title" lead="insta_p" />
        <span className="head-action wrap-button">
          <Button label={t('insta_btn')} variant="secondary" href={SITE.instagramUrl} target="_blank" rel="noopener" icon={<Icon icon={InstagramIcon} size="sm" />}>
            <Text color="inherit" weight="semibold" textWrap="balance">
              {t('insta_btn')}
            </Text>
          </Button>
        </span>
      </HStack>
      <div ref={gridRef} className="reels" dangerouslySetInnerHTML={{__html: reels}} />
    </Band>
  );
}

/* ------------------------------------------------------------ FAQ */
// Questions/answers must stay identical to the FAQPage JSON-LD in site/index.html.
const FAQ_IDS = ['faq-emi', 'faq-exchange', 'faq-warranty', 'faq-timings', 'faq-location'];
function Faq() {
  const {t} = useLang();
  return (
    <Band id="faq">
      <VStack className="split">
        <VStack gap={6}>
          <SectionHead id="faq" eyebrow="faq_subtitle" title="faq_title" />
          <Card variant="muted" padding={5} className="faq-more reveal">
            <VStack gap={3} hAlign="start">
              <HStack gap={2} vAlign="center">
                <Icon icon={MessageCircle} color="accent" />
                <Text weight="semibold">{t('faq_more_title')}</Text>
              </HStack>
              <Button
                label={t('faq_more_cta')}
                variant="primary"
                href={waUrl(t('wa_general_msg'))}
                target="_blank"
                rel="noopener"
                icon={<Icon icon={WhatsAppIcon} size="sm" />}
              />
            </VStack>
          </Card>
        </VStack>
        <Card padding={2} className="reveal">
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
      </VStack>
    </Band>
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
    <Card padding={6} elevation="med" className="contact-form reveal">
      <form id="contactForm" onSubmit={onSubmit} noValidate>
        <VStack gap={4}>
          <TextInput id="cf-name" htmlName="name" label={t('form_name')} value={values.name} onChange={set('name')} autoComplete="name" isRequired status={status('name')} width="100%" />
          <TextInput id="cf-phone" htmlName="phone" type="tel" inputMode="tel" label={t('form_phone')} value={values.phone} onChange={set('phone')} autoComplete="tel" isRequired status={status('phone')} width="100%" />
          <TextInput id="cf-subject" htmlName="subject" label={t('form_subject')} value={values.subject} onChange={set('subject')} isRequired status={status('subject')} width="100%" />
          <TextArea id="cf-message" htmlName="message" label={t('form_message')} value={values.message} onChange={set('message')} rows={4} isRequired status={status('message')} width="100%" />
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
  const item = (icon, title, children, wide = false) => (
    <HStack gap={3} vAlign="start" className={`contact-item${wide ? ' contact-item-wide' : ''}`}>
      <IconTile icon={icon} />
      <VStack gap={0.5}>
        <Heading level={3}>{title}</Heading>
        {children}
      </VStack>
    </HStack>
  );
  return (
    <Band id="contact" tone="raised">
      <VStack className="split split-even">
        <VStack gap={6}>
          <SectionHead id="contact" eyebrow="contact_subtitle" title="contact_title">
            <Heading level={3}>{t('contact_h3')}</Heading>
            <Text as="p" display="block" color="secondary" className="measure">
              {t('contact_p')}
            </Text>
          </SectionHead>
          <Grid columns={{minWidth: 140, max: 2}} gap={5} className="contact-grid reveal">
            {item(
              Phone,
              t('contact_phone'),
              SITE.phones.map((p) => (
                <Link key={p.tel} href={`tel:${p.tel}`} color="secondary">
                  {p.display}
                </Link>
              )),
            )}
            {item(Clock, t('contact_hours'), <Text color="secondary">{t('store_hours')}</Text>)}
            {item(
              Mail,
              t('contact_email'),
              <Link href={`mailto:${SITE.email}`} color="secondary">
                {SITE.email}
              </Link>,
              true,
            )}
            {item(
              MapPin,
              t('contact_address'),
              <>
                <Text lang="ta" color="secondary">
                  {t('contact_addr_ta')}
                </Text>
                <Text color="secondary">{ADDRESS_EN}</Text>
              </>,
              true,
            )}
          </Grid>
          <HStack gap={2}>
            <Button label="Facebook" isIconOnly variant="secondary" href={SITE.facebookUrl} target="_blank" rel="noopener" icon={<Icon icon={FacebookIcon} />} />
            <Button label="Instagram" isIconOnly variant="secondary" href={SITE.instagramUrl} target="_blank" rel="noopener" icon={<Icon icon={InstagramIcon} />} />
          </HStack>
        </VStack>
        <ContactForm />
      </VStack>
    </Band>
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
        {links.map(([href, label]) => (
          <li key={label}>
            <Link href={href} color="secondary">
              {label}
            </Link>
          </li>
        ))}
      </VStack>
    </VStack>
  );
  return (
    <VStack as="footer" className="site-footer">
      <VStack gap={8} className="wrap">
        <VStack className="footer-grid">
          <VStack gap={3} className="footer-brand">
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
          <VStack gap={3} className="footer-visit">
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
        </VStack>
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

// Scroll reveal: blocks marked .reveal rise in as they come on screen, and the
// items of a grid follow one after another. Works in every browser with
// IntersectionObserver. Nothing is hidden until this runs, so the prerendered
// page, search engines and visitors without JavaScript see everything, and
// visitors who ask for reduced motion get no movement at all.
const CASCADE = '.brand-wall, .services-grid, .principles, .mosaic, .contact-grid';
function useScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const blocks = [...document.querySelectorAll('.reveal')];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      },
      {rootMargin: '0px 0px -10% 0px', threshold: 0.08},
    );
    for (const block of blocks) {
      if (block.matches(CASCADE)) {
        [...block.children].forEach((child, i) => child.style.setProperty('--reveal-i', String(Math.min(i, 12))));
      }
      // Already on screen when the page opens: leave it in place.
      const box = block.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) block.classList.add('is-visible');
      else observer.observe(block);
    }
    document.documentElement.classList.add('motion-ready');
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  useScrollReveal();
  return (
    <AppShell height="auto" variant="surface" topNav={<Header />}>
      <VStack gap={0} className="page">
        <Hero />
        <Brands />
        <Services />
        <Showroom />
        <Why />
        <Visit />
        <Story />
        <Vision />
        <Instagram />
        <Faq />
        <Contact />
        <Footer />
      </VStack>
      <MobileActionBar />
    </AppShell>
  );
}
