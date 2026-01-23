import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './adminComponents/home/home.component';
import { SidebarComponent } from './adminComponents/home/homeComponents/sidebar/sidebar.component';
import { NavbarComponent } from './adminComponents/home/homeComponents/navbar/navbar.component';
import { MainComponent } from './adminComponents/home/homeComponents/main/main.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule } from '@angular/material/dialog';
import { FormsModule, ReactiveFormsModule, } from '@angular/forms';
import {MatSidenavModule} from '@angular/material/sidenav';
import { MatExpansionModule } from '@angular/material/expansion';
import { AdminLoginComponent } from './adminComponents/admin-login/admin-login.component';
import { TableProduitsComponent } from './adminComponents/table-produits/table-produits.component';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { AjouterProduitFormComponent } from './adminComponents/ajouter-produit-form/ajouter-produit-form.component';
import { TableFournisseursComponent } from './adminComponents/table-fournisseurs/table-fournisseurs.component';
import { TableCategoriesComponent } from './adminComponents/table-categories/table-categories.component';
import { AjouterCategorieFormComponent } from './adminComponents/ajouter-categorie-form/ajouter-categorie-form.component';
import { AjouterFournisseurFormComponent } from './adminComponents/ajouter-fournisseur-form/ajouter-fournisseur-form.component';
import { TableCommandesEnAttenteComponent } from './adminComponents/table-commandes-en-attente/table-commandes-en-attente.component';
import { ApprouverCommandeModalComponent } from './adminComponents/approuver-commande-modal/approuver-commande-modal.component';
import { TableCommandesExpedieesComponent } from './adminComponents/table-commandes-expediees/table-commandes-expediees.component';
import { AvoirRecuCommandeComponent } from './adminComponents/avoir-recu-commande/avoir-recu-commande.component';
import { TableClientsComponent } from './adminComponents/table-clients/table-clients.component';
import { DetailProduitModalComponent } from './adminComponents/detail-produit-modal/detail-produit-modal.component';
import { DetailFournisseurModalComponent } from './adminComponents/detail-fournisseur-modal/detail-fournisseur-modal.component';
import { DetailClientModalComponent } from './adminComponents/detail-client-modal/detail-client-modal.component';
import { TableStockComponent } from './adminComponents/table-stock/table-stock.component';
import { TableTousVentesComponent } from './adminComponents/table-tous-ventes/table-tous-ventes.component';
import { TableVentesNonLivreesComponent } from './adminComponents/table-ventes-non-livrees/table-ventes-non-livrees.component';
import { TableVentesLivreesComponent } from './adminComponents/table-ventes-livrees/table-ventes-livrees.component';
import { TableLivreursComponent } from './adminComponents/table-livreurs/table-livreurs.component';
import { AjouterLivreurFormComponent } from './adminComponents/ajouter-livreur-form/ajouter-livreur-form.component';
import { HttpClientModule } from '@angular/common/http';
import { ModifierProduitFormComponent } from './adminComponents/modifier-produit-form/modifier-produit-form.component';
import { ModifierCategorieFormComponent } from './adminComponents/modifier-categorie-form/modifier-categorie-form.component';
import { ModifierFournisseurFormComponent } from './adminComponents/modifier-fournisseur-form/modifier-fournisseur-form.component';
import { ModifierLivreurFormComponent } from './adminComponents/modifier-livreur-form/modifier-livreur-form.component';
import { SearchPipe } from './search.pipe';

// import { Ng2SearchPipeModule } from 'ng2-search-filter';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    SidebarComponent,
    NavbarComponent,
    MainComponent,
    AdminLoginComponent,
    TableProduitsComponent,
    AjouterProduitFormComponent,
    TableFournisseursComponent,
    TableCategoriesComponent,
    AjouterCategorieFormComponent,
    AjouterFournisseurFormComponent,
    TableCommandesEnAttenteComponent,
    ApprouverCommandeModalComponent,
    TableCommandesExpedieesComponent,
    AvoirRecuCommandeComponent,
    TableClientsComponent,
    DetailProduitModalComponent,
    DetailFournisseurModalComponent,
    DetailClientModalComponent,
    TableStockComponent,
    TableTousVentesComponent,
    TableVentesNonLivreesComponent,
    TableVentesLivreesComponent,
    TableLivreursComponent,
    AjouterLivreurFormComponent,
    ModifierProduitFormComponent,
    ModifierCategorieFormComponent,
    ModifierFournisseurFormComponent,
    ModifierLivreurFormComponent,
    SearchPipe,
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatMenuModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    FormsModule,
    ReactiveFormsModule,
    MatSidenavModule,
    MatInputModule,
    MatExpansionModule,
    CollapseModule,
    CollapseModule.forRoot(),
    HttpClientModule,
    // Ng2SearchPipeModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
