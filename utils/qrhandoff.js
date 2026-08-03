/**
 * QR Code Generator & Handoff Utility
 */

const QRCode = require('qrcode');

/**
 * Builds the handoff URL for external store integration or fallback summary.
 */
function buildHandoffURL(brand, queryParams = {}) {
  const baseUrl = brand.external_url || `https://mall-captive-portal.local/checkout/handoff/${brand.id}`;
  const url = new URL(baseUrl);

  url.searchParams.set('brand_id', brand.id.toString());
  url.searchParams.set('brand_name', brand.name);

  if (queryParams.type) url.searchParams.set('type', queryParams.type);
  if (queryParams.user_phone) url.searchParams.set('user_phone', queryParams.user_phone);
  if (queryParams.user_name) url.searchParams.set('user_name', queryParams.user_name);
  if (queryParams.item_name) url.searchParams.set('item_name', queryParams.item_name);
  if (queryParams.quantity) url.searchParams.set('quantity', queryParams.quantity.toString());
  if (queryParams.guest_count) url.searchParams.set('guest_count', queryParams.guest_count.toString());
  if (queryParams.preferred_time) url.searchParams.set('preferred_time', queryParams.preferred_time);
  if (queryParams.preferred_date) url.searchParams.set('preferred_date', queryParams.preferred_date);

  return url.toString();
}

/**
 * Streams a PNG QR code directly into an Express HTTP Response stream.
 */
async function streamQRCodePNG(urlText, res) {
  res.setHeader('Content-Type', 'image/png');
  res.setHeader('Cache-Control', 'no-cache');
  await QRCode.toFileStream(res, urlText, {
    type: 'png',
    width: 300,
    margin: 2,
    color: {
      dark: '#1E293B',
      light: '#FFFFFF'
    }
  });
}

/**
 * Generates Data URI string for QR code embedding.
 */
async function generateQRDataURI(urlText) {
  return await QRCode.toDataURL(urlText, {
    width: 300,
    margin: 2
  });
}

module.exports = {
  buildHandoffURL,
  streamQRCodePNG,
  generateQRDataURI
};
