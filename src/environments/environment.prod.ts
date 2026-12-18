import { VERSION } from '@angular/core';

export const environment = {
  production: true,
  baseUrl : `${window.location.protocol}//${window.location.hostname}/portfolio/`,
  footerContent1: `Powered by Angular: ${VERSION.major}`,
  baseHref: '/portFolioV13/'
};
