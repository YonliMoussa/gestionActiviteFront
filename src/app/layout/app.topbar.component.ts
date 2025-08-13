import { Component, ElementRef, ViewChild } from '@angular/core';
import { AppConfig, LayoutService } from './service/app.layout.service';
import { AuthService } from '../demo/service/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-topbar',
    templateUrl: './app.topbar.component.html',
})
export class AppTopbarComponent {
    @ViewChild('menuButton') menuButton!: ElementRef;

    @ViewChild('mobileMenuButton') mobileMenuButton!: ElementRef;

    config!: AppConfig;

    subscription: any;

    constructor(public layoutService: LayoutService, public el: ElementRef,private autService:AuthService,private router:Router) {
        this.subscription = this.layoutService.configUpdate$.subscribe(
            (config) => {
                this.config = config;
            }
        );
    }

    onMenuButtonClick() {
        this.layoutService.onMenuToggle();
    }
    logout(){
        console.log('logout');
this.autService.logout();
this.router.navigate(['/auth/login']);

    }
}
