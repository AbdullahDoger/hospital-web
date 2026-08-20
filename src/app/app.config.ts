import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
// 1. Kurye paketini içeri aktarıyoruz:
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  // 2. Kuryeyi (HttpClient) sağlayıcılara ekliyoruz:
  providers: [provideRouter(routes), provideHttpClient()]
};
