// Verified business details for AR Chennai Mobiles (same values as the
// previous site and its structured data). Change them here only.
export const SITE = {
  name: 'AR Chennai Mobiles',
  url: 'https://archennaimobiles.in/',
  whatsappNumber: '919791677623',
  phones: [
    {tel: '+919791677623', display: '+91 97916 77623'},
    {tel: '+919486677623', display: '+91 94866 77623'},
  ],
  email: 'archennaimobiles@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/QzriTKe9jXKMoA1k6',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.3365091487376!2d78.76817377688816!3d10.071488790037852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0067471bf16acd%3A0xeec4e7c97adfed6!2sAR%20CHENNAI%20MOBILES!5e0!3m2!1sen!2ssa!4v1795781719960!5m2!1sen!2ssa',
  instagramUrl: 'https://www.instagram.com/chennaimobileskaraikudi/',
  instagramHandle: '@chennaimobileskaraikudi',
  facebookUrl: 'https://www.facebook.com/share/19EyjKRQPp/',
  gst: '33GXAPS1266K1Z8',
  reels: [
    'https://www.instagram.com/reel/Da9hMcCSByk/',
    'https://www.instagram.com/reel/Da7CRrmS8gr/',
    'https://www.instagram.com/reel/DannD9iS7mi/',
    'https://www.instagram.com/reel/Dahwms8PiGE/',
  ],
};

export const waUrl = (message) =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
export const telUrl = `tel:${SITE.phones[0].tel}`;
