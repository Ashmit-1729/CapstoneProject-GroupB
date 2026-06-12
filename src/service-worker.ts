/// <reference lib="webworker" />
/* eslint-disable no-restricted-globals */

// This service worker can be customized!
// See https://developers.google.com/web/tools/workbox/modules
// for the list of available Workbox modules, or add any other
// code you'd like.
// You can also remove this file if you'd prefer not to use a
// service worker, and the Workbox build step will be skipped.

import { clientsClaim } from 'workbox-core';
import { ExpirationPlugin } from 'workbox-expiration';
import { precacheAndRoute, createHandlerBoundToURL } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { StaleWhileRevalidate } from 'workbox-strategies';


declare const self: ServiceWorkerGlobalScope;

clientsClaim();

precacheAndRoute(self.__WB_MANIFEST);
precacheAndRoute([
  { url: '/stubs/login.json', revision: '1' },
  { url: '/stubs/summary.json', revision: '1' },
  { url: '/stubs/register.json', revision: '1' },
  { url: '/stubs/updateProfile.json', revision: '1' },
  { url: '/stubs/validateEmail.json', revision: '1' },
  { url: '/stubs/validatePhoneNumber.json', revision: '1' },
  { url: '/stubs/validateUsername.json', revision: '1' },
  { url: '/stubs/dashboard.json', revision: '1' },
  { url: '/stubs/mockInstructions.json', revision: '1' },
  { url: '/stubs/mockRequests.json', revision: '1' },
  { url: '/stubs/successResult.json', revision: '1' },
  { url: '/stubs/uploadPicture.json', revision: '1' },
  { url: '/stubs/mockOrders.json', revision: '1' },
  { url: '/icons/deloittelogo.svg', revision: '1' },
]);


const fileExtensionRegexp = new RegExp('/[^/?]+\\.[^/]+$');
registerRoute(
  // Return false to exempt requests from being fulfilled by index.html.
  ({ request, url }: { request: Request; url: URL }) => {
    // If this isn't a navigation, skip.
    if (request.mode !== 'navigate') {
      return false;
    }

    // If this is a URL that starts with /_, skip.
    if (url.pathname.startsWith('/_')) {
      return false;
    }

    // If this looks like a URL for a resource, because it contains
    // a file extension, skip.
    if (url.pathname.match(fileExtensionRegexp)) {
      return false;
    }

    // Return true to signal that we want to use the handler.
    return true;
  },
  createHandlerBoundToURL(process.env.PUBLIC_URL + '/index.html')
);


registerRoute(
  ({ url }) =>
    url.origin === self.location.origin &&
    (url.pathname.endsWith('.png') ||
      url.pathname.endsWith('.svg')),
  new StaleWhileRevalidate({
    cacheName: 'images',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 50,
      }),
    ],
  })
);


self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

