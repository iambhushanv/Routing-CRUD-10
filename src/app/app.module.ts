import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './shared/comp/navbar/navbar.component';
import { HomeDashComponent } from './shared/comp/home-dash/home-dash.component';
import { UsersDashComponent } from './shared/comp/users-dash/users-dash.component';
import { ProductsDashComponent } from './shared/comp/products-dash/products-dash.component';
import { FairsDashComponent } from './shared/comp/fairs-dash/fairs-dash.component';
import { PageNotFoundComponent } from './shared/comp/page-not-found/page-not-found.component';
import { ProductsFormComponent } from './shared/comp/products-dash/products-form/products-form.component';
import { ProductsDetailComponent } from './shared/comp/products-dash/products-detail/products-detail.component';
import { GetConfirmComponent } from './shared/comp/products-dash/get-confirm/get-confirm.component';
import { UserFormComponent } from './shared/comp/users-dash/user-form/user-form.component';
import { UserDetailComponent } from './shared/comp/users-dash/user-detail/user-detail.component';
import { AuthComponent } from './shared/comp/auth/auth.component';
import { AuthInterceptorService } from './shared/services/auth-interceptor.service';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeDashComponent,
    UsersDashComponent,
    ProductsDashComponent,
    FairsDashComponent,
    PageNotFoundComponent,
    ProductsFormComponent,
    ProductsDetailComponent,
    GetConfirmComponent,
    UserFormComponent,
    UserDetailComponent,
    AuthComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    MatSnackBarModule,
    MatDialogModule,
    ReactiveFormsModule,
    HttpClientModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  providers: [
    {
      provide : HTTP_INTERCEPTORS,
      useClass : AuthInterceptorService,
      multi : true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
