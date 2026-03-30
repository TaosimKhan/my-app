import { Component, HostListener, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { StorageName } from './common.enum';
import { LocalStorageServiceService } from './services/local-storage-service.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule,RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  {

  constructor(public localStorageService : LocalStorageServiceService){};


  @HostListener('window:beforeunload', ['$event'])
  clearLocalStorage(event: Event): void {
    this.localStorageService.setItem(StorageName.USER_CREDENTIALS, null);
  }
 
}
