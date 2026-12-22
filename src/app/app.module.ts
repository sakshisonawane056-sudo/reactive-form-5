import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveformComponent,  } from './component/reactive-form/reactive-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { PasswordRuleComponent } from './component/password-rule/password-rule.component';

@NgModule({
  declarations: [
    AppComponent,
    ReactiveformComponent,
    PasswordRuleComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
