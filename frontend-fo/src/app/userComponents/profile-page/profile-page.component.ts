import { Component } from '@angular/core';

@Component({
  selector: 'app-profile-page',
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.css']
})
export class ProfilePageComponent {
  public hide = true;
  showSignupForm = false;
  togglePassword() {
    this.hide = !this.hide;
  }
}
