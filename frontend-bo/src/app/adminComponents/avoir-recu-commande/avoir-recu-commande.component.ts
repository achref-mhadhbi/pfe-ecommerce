import { Component,  } from '@angular/core';
import * as html2pdf from 'html2pdf.js';

@Component({
  selector: 'app-avoir-recu-commande',
  templateUrl: './avoir-recu-commande.component.html',
  styleUrls: ['./avoir-recu-commande.component.css']
})

export class AvoirRecuCommandeComponent {
 
onExportClick(){
  const options={
    filename:'reçu.pdf',
    image:{type:"jpeg"},
    html2canavs:{},
    jdPDF:{orientaion:'landscape'}
  }
  const content:Element|null=document.getElementById('recu');
  html2pdf()
  .from(content)
  .set(options)
  .save();
}


}
