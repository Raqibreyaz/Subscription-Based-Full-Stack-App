/**
 * billingService.js
 *
 * Placeholder billing/subscription integration layer.
 * All methods are intentionally unimplemented stubs.
 * Each one marks an integration point where a payment provider
 * (e.g. a gateway, merchant API, etc.) would be wired in.
 *
 * Do NOT add gateway-specific code here. This file exists so you
 * can see every billing boundary in one place.
 */

import { writeFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import events from '../data/subscription-events.json' with { type: 'json' };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EVENTS_FILE = path.join(__dirname, '..', 'data', 'subscription-events.json');

/**
 * Start a subscription flow for the given user and plan.
 *
 * // TODO: Integration point — initiate checkout / subscription
 * // creation with your payment provider here. Return whatever
 * // the provider gives you (session URL, order ID, etc.).
 *
 * @param {string} userId
 * @param {string} planId
 * @returns {object} Stub acknowledgement
 */
export function startSubscriptionFlow(userId, planId) {
  // TODO: Integration point — replace this stub with real provider call
  return {
    success: true,
    message: 'Subscription initiation hook created. Integrate your payment provider here.',
    userId,
    planId,
    providerResponse: null, // TODO: populate with provider's response
  };
}

/**
 * Record an external subscription event (e.g. from a webhook).
 *
 * // TODO: Integration point — validate the incoming payload
 * // against your provider's signature/secret before storing.
 *
 * @param {object} payload  Raw event payload
 * @returns {object} Stored event
 */
export async function recordExternalSubscriptionEvent(payload) {
  // TODO: Integration point — add signature verification here
  
  // events is already imported and available
  const event = {
    id: `evt_${Date.now()}`,
    ...payload,
    timestamp: new Date().toISOString(),
    source: 'external',
  };

  events.push(event);
  
  try {
    await writeFile(EVENTS_FILE, JSON.stringify(events, null, 2));
  } catch (err) {
    console.error('Failed to save subscription event:', err);
  }

  return event;
}

/**
 * Sync the local subscription state with the payment provider.
 *
 * // TODO: Integration point — query the provider's API for the
 * // current subscription status and update user.json accordingly.
 *
 * @returns {void}
 */
export function syncSubscriptionState() {
  // TODO: Integration point — implement provider state sync
  console.log('[billingService] syncSubscriptionState called — no-op placeholder');
}
