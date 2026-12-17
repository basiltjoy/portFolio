import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppComponent } from './app.component';
import { RouterModule, Routes, ExtraOptions } from '@angular/router';
import { ProfileComponent } from './profile/profile.component';
import { ProfileModule } from './profile/profile.module';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import {FormsModule,ReactiveFormsModule} from '@angular/forms';
import { NotificationModule } from '@progress/kendo-angular-notification';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { APP_BASE_HREF } from '@angular/common';
import { environment } from '../environments/environment';

@NgModule({ declarations: [
        AppComponent,
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        FormsModule,
        ReactiveFormsModule,
        AppRoutingModule,
        ProfileModule,
        NotificationModule,
        BrowserAnimationsModule], providers: [
        { provide: APP_BASE_HREF, useValue: environment.baseHref },
        provideHttpClient(withInterceptorsFromDi())
    ] })
export class AppModule { }