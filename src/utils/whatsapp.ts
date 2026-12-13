import { BUSINESS_INFO } from '../config/business';
import { formatInr, getProductInventory, type ProductItem } from '../data/catalog';

export interface BagLineItem {
  productId: string;
  quantity: number;
  selectedColor: string;
}

export interface GarageSavedItem {
  productId: string;
  selectedColor: string;
  addedAt: number;
}

export function buildSingleProductEnquiry(
  product: ProductItem,
  quantity: number,
  selectedColor: string,
  customerNote?: string
): string {
  const inv = getProductInventory(product.id);
  const priceLine = inv.mrp !== null ? `MRP: ${formatInr(inv.mrp)}` : 'Price: Enquire for Price';
  const packLine = product.packOnly ? '\nPack Rule: Complete Pack of 5 Only' : '';
  const noteSection = customerNote?.trim() ? `\n\nCustomer Note: ${customerNote.trim()}` : '';

  return [
    `Hello ${BUSINESS_INFO.brandName}!`,
    '',
    'I would like to enquire about this product:',
    '',
    `1. ${product.name}`,
    `   Product ID: ${product.id}`,
    `   Quantity: ${quantity}`,
    `   Colour: ${selectedColor}`,
    `   ${priceLine}${packLine}`,
    noteSection,
    '',
    'Please share availability and ordering details.',
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');
}

export function buildMultiItemEnquiry(
  heading: string,
  items: Array<{ product: ProductItem; quantity: number; selectedColor: string }>,
  customerNote?: string
): string {
  let knownTotal = 0;
  let hasKnown = false;
  let hasEnquiryOnly = false;

  const lines = items.map((entry, idx) => {
    const inv = getProductInventory(entry.product.id);
    let priceLine = 'Price: Enquire for Price';
    if (inv.mrp !== null) {
      hasKnown = true;
      knownTotal += inv.mrp * entry.quantity;
      priceLine = `MRP: ${formatInr(inv.mrp)} each`;
    } else {
      hasEnquiryOnly = true;
    }

    return [
      `${idx + 1}. ${entry.product.name}`,
      `   Product ID: ${entry.product.id}`,
      `   Quantity: ${entry.quantity}`,
      `   Colour: ${entry.selectedColor}`,
      `   ${priceLine}${entry.product.packOnly ? ' (Complete Pack of 5 Only)' : ''}`,
    ].join('\n');
  });

  const summaryParts: string[] = [];
  if (hasKnown) {
    summaryParts.push(`Estimated Subtotal (Known-Price Items): ${formatInr(knownTotal)}`);
  }
  if (hasEnquiryOnly) {
    summaryParts.push('Includes enquiry-only items awaiting price confirmation.');
  }
  if (customerNote?.trim()) {
    summaryParts.push(`Customer Note: ${customerNote.trim()}`);
  }

  return [
    `Hello ${BUSINESS_INFO.brandName}!`,
    '',
    heading,
    '',
    ...lines,
    '',
    ...summaryParts,
    '',
    'Please share availability and ordering details.',
  ].join('\n');
}

export function buildNotifyOrReserveEnquiry(
  kind: 'reserve' | 'notify',
  itemName: string,
  itemId: string
): string {
  if (kind === 'reserve') {
    return `Hello ${BUSINESS_INFO.brandName}!\n\nI would like to reserve:\n- ${itemName} (${itemId})\n\nPlease confirm current stock and ordering steps.`;
  }
  return `Hello ${BUSINESS_INFO.brandName}!\n\nPlease notify me when ${itemName} (${itemId}) becomes available.`;
}
