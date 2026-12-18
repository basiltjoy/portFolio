// import { SnotifyPosition } from 'ng-snotify';
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
import { VERSION } from '@angular/core';

export const environment = {
  production: false,
  footerContent1: `Powered by Angular: ${VERSION.major}`,
  baseHref: '/'
};