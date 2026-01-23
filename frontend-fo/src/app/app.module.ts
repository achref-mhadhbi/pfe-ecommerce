import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './userComponents/header/header.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FooterComponent } from './userComponents/footer/footer.component';
import { HomeComponent } from './userComponents/home/home.component';
import { MainSlideComponent } from './userComponents/home/homeComponents/main-slide/main-slide.component';
import { BannerComponent } from './userComponents/home/homeComponents/banner/banner.component';
import { NewProductsComponent } from './userComponents/home/homeComponents/new-products/new-products.component';
import { BestSalesComponent } from './userComponents/home/homeComponents/best-sales/best-sales.component';
import { FournisseursComponent } from './userComponents/home/homeComponents/fournisseurs/fournisseurs.component';
import { ProduitDetailComponent } from './userComponents/produit-detail/produit-detail.component';
import { PanierComponent } from './userComponents/panier/panier.component';

import { QuiSommesNousComponent } from './userComponents/qui-sommes-nous/qui-sommes-nous.component';
import { ContactComponent } from './userComponents/contact/contact.component';
import { MatDialogModule } from '@angular/material/dialog';
import { FavorisDialogComponent } from './userComponents/home/homeComponents/favoris-dialog/favoris-dialog.component';
import { ShopComponent } from './userComponents/shop/shop.component';
import { FormsModule, ReactiveFormsModule, } from '@angular/forms';
import { ProfileFormComponent } from './userComponents/profile-form/profile-form.component';
import {MatSidenavModule} from '@angular/material/sidenav';
import { NgxImageZoomModule } from 'ngx-image-zoom';
import { ProfilePageComponent } from './userComponents/profile-page/profile-page.component';
import {  HttpClientModule } from '@angular/common/http';
import { ClientPageComponent } from './userComponents/client-page/client-page.component';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    MainSlideComponent,
    BannerComponent,
    NewProductsComponent,
    BestSalesComponent,
    FournisseursComponent,
    ProduitDetailComponent,
    PanierComponent,
    QuiSommesNousComponent,
    ContactComponent,
    FavorisDialogComponent,
    ShopComponent,
    ProfileFormComponent,
    ProfilePageComponent,
    ClientPageComponent,
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgbModule,
    BrowserAnimationsModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    FormsModule,
    ReactiveFormsModule,
    MatSidenavModule,
    NgxImageZoomModule,
    HttpClientModule,
    
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
