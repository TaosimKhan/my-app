import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { LocalStorageServiceService } from '../services/local-storage-service.service';
import { StorageName } from '../common.enum';

@Component({
  selector: 'app-login-page',
  imports: [FormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  credentials : any = {};
  userCredential = {
    email: 'user@user.com',
    password: '8ed46d8'
  };

  constructor(private toastr: ToastrService, private router: Router,public localStorageService: LocalStorageServiceService,){};

  signUp(){
    if(this.credentials?.email === this.userCredential?.email && this.credentials?.password === this.userCredential?.password){
      this.localStorageService.setItem(StorageName.USER_CREDENTIALS, this.credentials);
      this.router.navigate(['/my-movies']);
    }else{
      this.toastr.error('Invalid Email or Password', 'Error');
    }
  };
}
