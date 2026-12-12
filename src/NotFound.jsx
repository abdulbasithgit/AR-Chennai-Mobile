// 404 page: prerendered at build time, works without JavaScript.
import {Theme} from '@astryxdesign/core/theme';
import {VStack, HStack} from '@astryxdesign/core/Stack';
import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {Button} from '@astryxdesign/core/Button';
import {Link} from '@astryxdesign/core/Link';
import {themes, defaultThemeSlug, themeModes} from './astryx-themes.js';
import {SITE} from './content/site.js';

export default function NotFound() {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? 'system'}>
      <VStack as="main" gap={5} hAlign="center" vAlign="center" className="notfound">
        <a href="/">
          <img className="footer-logo" src="/assets/images/logo-ar-chennai-mobiles-crop.png" alt="AR Chennai Mobiles Karaikudi logo" width="372" height="140" />
        </a>
        <Heading level={1} justify="center">Page not found</Heading>
        <Text as="p" display="block" color="secondary" justify="center" textWrap="balance">
          Sorry, this page doesn't exist. Visit our home page, or call or WhatsApp us at{' '}
          <Link href={`tel:${SITE.phones[0].tel}`}>{SITE.phones[0].display}</Link>.
        </Text>
        <HStack gap={3} wrap="wrap" hAlign="center">
          <Button label="Go to home page" variant="primary" href="/" />
          <Button label="Contact us" variant="secondary" href="/#contact" />
        </HStack>
      </VStack>
    </Theme>
  );
}
