import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './adminComponents/home/homeComponents/main/main.component';
import { TableProduitsComponent } from './adminComponents/table-produits/table-produits.component';
import { TableFournisseursComponent } from './adminComponents/table-fournisseurs/table-fournisseurs.component';
import { TableCategoriesComponent } from './adminComponents/table-categories/table-categories.component';
import { TableCommandesEnAttenteComponent } from './adminComponents/table-commandes-en-attente/table-commandes-en-attente.component';
import { TableCommandesExpedieesComponent } from './adminComponents/table-commandes-expediees/table-commandes-expediees.component';
import { TableClientsComponent } from './adminComponents/table-clients/table-clients.component';
import { TableStockComponent } from './adminComponents/table-stock/table-stock.component';
import { TableTousVentesComponent } from './adminComponents/table-tous-ventes/table-tous-ventes.component';
import { TableVentesNonLivreesComponent } from './adminComponents/table-ventes-non-livrees/table-ventes-non-livrees.component';
import { TableVentesLivreesComponent } from './adminComponents/table-ventes-livrees/table-ventes-livrees.component';
import { TableLivreursComponent } from './adminComponents/table-livreurs/table-livreurs.component';
import { AjouterProduitFormComponent } from './adminComponents/ajouter-produit-form/ajouter-produit-form.component';
import { AdminLoginComponent } from './adminComponents/admin-login/admin-login.component';
import { HomeComponent } from './adminComponents/home/home.component';
import { ModifierProduitFormComponent } from './adminComponents/modifier-produit-form/modifier-produit-form.component';


const routes: Routes = [
  // { path: 'login', component: AdminLoginComponent },
  // { path: '', redirectTo: '/login', pathMatch: 'full' }, // Rediriger vers le login par défaut
  // { path: 'home', component: HomeComponent },
  // // { path: "home", component: MainComponent },
  // // { path: "", component: MainComponent },
  // { path: "tableProduits", component: TableProduitsComponent },
  // {path:"tableCategories",component:TableCategoriesComponent},
  // {path:"tableFournisseurs",component:TableFournisseursComponent},
  // {path:"tableCommandeEnAttente",component:TableCommandesEnAttenteComponent},
  // {path:"tableCommandeExpediees",component:TableCommandesExpedieesComponent},
  // {path:"tableClients",component:TableClientsComponent},
  // {path:'tableStock',component:TableStockComponent},
  // {path:'tableTousVentes',component:TableTousVentesComponent},
  // {path:'tableVentesNonLivrees',component:TableVentesNonLivreesComponent},
  // {path:'tableVentesLivrees',component:TableVentesLivreesComponent},
  // {path:'tableLivreurs',component:TableLivreursComponent},
  // {path:'ajouterProduit',component:AjouterProduitFormComponent},
  { path: 'login', component: AdminLoginComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'home',
    component: HomeComponent,
    children: [
      { path: '', component: MainComponent },
      { path: 'tableProduits', component: TableProduitsComponent },
      { path: 'tableCategories', component: TableCategoriesComponent },
      { path: 'tableFournisseurs', component: TableFournisseursComponent },
      { path: 'tableCommandeEnAttente', component: TableCommandesEnAttenteComponent },
      { path: 'tableCommandeExpediees', component: TableCommandesExpedieesComponent },
      { path: 'tableClients', component: TableClientsComponent },
      { path: 'tableStock', component: TableStockComponent },
      { path: 'tableTousVentes', component: TableTousVentesComponent },
      { path: 'tableVentesNonLivrees', component: TableVentesNonLivreesComponent },
      { path: 'tableVentesLivrees', component: TableVentesLivreesComponent },
      { path: 'tableLivreurs', component: TableLivreursComponent },
      { path: 'ajouterProduit', component: AjouterProduitFormComponent },
      // Ajoutez d'autres routes enfants au besoin
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
