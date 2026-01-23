import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './userComponents/home/home.component';
import { QuiSommesNousComponent } from './userComponents/qui-sommes-nous/qui-sommes-nous.component';
import { ContactComponent } from './userComponents/contact/contact.component';
import { ShopComponent } from './userComponents/shop/shop.component';
import { ProduitDetailComponent } from './userComponents/produit-detail/produit-detail.component';
import { PanierComponent } from './userComponents/panier/panier.component';
import { ClientPageComponent } from './userComponents/client-page/client-page.component';

const routes: Routes = [
  { path: "home", component: HomeComponent },
  { path: "", component: HomeComponent },

  { path: "aproposNous", component: QuiSommesNousComponent },
  { path: "contact", component: ContactComponent },
  {path:"shop",component:ShopComponent},
  {path:"productDetail",component:ProduitDetailComponent},
  {path:"cart",component:PanierComponent},
  {path:"clientPage",component:ClientPageComponent}





];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
