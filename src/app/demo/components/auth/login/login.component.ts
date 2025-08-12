import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/demo/service/auth.service';
import { LayoutService } from 'src/app/layout/service/app.layout.service';

@Component({
    templateUrl: './login.component.html',
})
export class LoginComponent {
    rememberMe: boolean = false;
    loginForm!:FormGroup;
    submetted:boolean=false;
    error!:string;

    constructor(private layoutService: LayoutService,private fb:FormBuilder,
        private authService:AuthService,private router:Router) {
        this.loginForm=this.fb.group({
            login:['',Validators.required],
            password:['',Validators.required]
        });
    }

    get dark(): boolean {
        return this.layoutService.config().colorScheme !== 'light';
    }

handleLogin(){
    this.submetted=true;
    if(this.loginForm.invalid) return;

    const { login, password } = this.loginForm.value;
    
    this.authService.login({ login, password }).subscribe({
        next:(data)=>{
            console.log('login success');
       this.router.navigate(['/']);
        },
        error:(error)=>{
console.log('erreur: ',error);
this.error="Identifiants incorrects.";
        }
    });
    console.log('je m\'occupe de la logique de connexion', login);
}

}
