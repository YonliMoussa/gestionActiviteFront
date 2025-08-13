import { Component, OnInit } from '@angular/core';
import { Product, User } from 'src/app/demo/api/user';
import { ProductService } from 'src/app/demo/service/product.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { UserService } from 'src/app/demo/service/user.service';
import { AuthService } from 'src/app/demo/service/auth.service';
import { Router } from '@angular/router';

@Component({
    templateUrl: './user.component.html',
    providers: [MessageService, ConfirmationService]
})
export class UserComponent implements OnInit {

    //Produit
    productDialog: boolean = false;
    deleteProductDialog: boolean = false;
    deleteProductsDialog: boolean = false;
    products: Product[] = [];
    product: Product = {};
    selectedProducts: Product[] = [];
    

    //Utilisateur
    selectedUsers: User[] = [];
    deleteUserDialog: boolean = false;
    deleteUsersDialog: boolean = false;
    users: User[] = [];
    user: User = {};
    userDialog: boolean = false;



    submitted: boolean = false;

    cols: any[] = [];

    statuses: any[] = [];

    rowsPerPageOptions = [5, 10, 20];

    constructor(private productService: ProductService, private messageService: MessageService, 
        private confirmationService: ConfirmationService, private layoutService: LayoutService
    ,private userService: UserService) { }


    
    ngOnInit() {

     // Connexion puis récupération des données
this.loadUsers();
        this.productService.getProducts().then(data => this.products = data.splice(0, 3));

        this.cols = [
            { field: 'product', header: 'Product' },
            { field: 'price', header: 'Price' },
            { field: 'category', header: 'Category' },
            { field: 'rating', header: 'Reviews' },
            { field: 'inventoryStatus', header: 'Status' }
        ];

        this.statuses = [
            { label: 'INSTOCK', value: 'instock' },
            { label: 'LOWSTOCK', value: 'lowstock' },
            { label: 'OUTOFSTOCK', value: 'outofstock' }
        ];
    }

    loadUsers() {
        this.userService.getUsers().subscribe({
            next: (data) => {
                this.users = data;
                console.log('Utilisateurs récupérés', this.users);
            },
            error: (error) => {
                console.error('Erreur lors de la récupération des utilisateurs', error);
            }
        });
    }

    openNew() {
        this.user = {};
        this.submitted = false;
        //this.productDialog = true;
        this.userDialog = true;
        
    }

    deleteSelectedProducts() {
        this.deleteProductsDialog = true;
    }

    editProduct(product: Product) {
        //console.log('editing '+product);

        this.product = { ...product };
       
        console.log(this.product);
        this.productDialog = true;
    }

    editUser(user: User) {
        this.user = { ...user };
        this.userDialog = true;
    }

    deleteProduct(product: Product) {
        //on ouvre la boite de dialogue de confirmation
        console.log("on ouvre la boite de dialogue de confirmation"+ product);
        this.deleteProductDialog = true;
        this.product = { ...product };
    }
    deleteUser(user: User) {
        //on ouvre la boite de dialogue de confirmation
        console.log("on ouvre la boite de dialogue de confirmation"+ user);
        this.deleteProductDialog = true;
        this.deleteUserDialog = true;
        this.user = { ...user };

       
    }

    confirmDeleteSelected() {
        console.log('confirmDeleteSelected');
        this.deleteProductsDialog = false;
        this.products = this.products.filter(val => !this.selectedProducts.includes(val));
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
        this.selectedProducts = [];
    }

    confirmDelete() {
        //ici on fait la suppression
        console.log('ici on fait la suppression');
        this.deleteProductDialog = false;
        this.products = this.products.filter(val => val.id !== this.product.id);
          this.productService.deleteUser(this.user).subscribe({
            next: (response) => {
                console.log('User deleted successfully:', response);
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Utilisateur supprimé', life: 3000 });
                this.loadUsers(); // Reload users after deletion
            },
            error: (error) => {
                console.error('Error deleting user:', error);
            }
        });
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
        this.product = {};
    }

    hideDialog() {
        this.userDialog = false;
      //  this.productDialog = false;
        this.submitted = false;
    }

    saveProduct() {
        this.submitted = true;

        if (this.product.name?.trim()) {
            if (this.product.id) {
                // @ts-ignore
                this.product.inventoryStatus = this.product.inventoryStatus.value ? this.product.inventoryStatus.value : this.product.inventoryStatus;
                this.products[this.findIndexById(this.product.id)] = this.product;
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
            } else {
                this.product.id = this.createId();
                this.product.code = this.createId();
                this.product.image = 'product-placeholder.svg';
                // @ts-ignore
                this.product.inventoryStatus = this.product.inventoryStatus ? this.product.inventoryStatus.value : 'INSTOCK';
                this.products.push(this.product);
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
            }

            this.products = [...this.products];
            this.productDialog = false;
            this.product = {};
        }
    }
    saveUser() {
        this.submitted = true;
        this.userDialog = false;

        if (this.user.nom?.trim() && this.user.prenom?.trim() && this.user.email?.trim()) {
            if (this.user.id) {
                console.log('Updating user with ID:', this.user.id);
                this.productService.updateUser(this.user).subscribe({
                    next: (response) => {
                        console.log('User updated successfully:', response);
                        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Utilisateur mis à jour', life: 3000 });
                        this.loadUsers(); // Reload users after update
                    },
                    error: (error) => {
                        console.error('Error updating user:', error);
                        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Échec de la mise à jour de l\'utilisateur', life: 3000 });
                    }
                });


               //this.users[this.findIndexById(this.user.id)] = this.user;
            } else {
                console.log('Creating new user');
              this.productService.addUser(this.user).subscribe({
                  next: (response) => {
                      console.log('User created successfully:', response);
                      this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'User Created', life: 3000 });
                      this.userService.getUsers().subscribe({
                          next: (data) => {
                              this.users = data;
                              console.log('Utilisateurs récupérés après création', this.users);
                          },
                          error: (error) => {
                              console.error('Erreur lors de la récupération des utilisateurs après création', error);
                          }
                      });
                  },
                  error: (error) => {
                      console.error('Error creating user:', error);
                  }
              });

                return;
                this.user.id = this.createId();
                this.users.push(this.user);
                this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'User Created', life: 3000 });
            }

            this.users = [...this.users];
            this.userDialog = false;
            this.user = {};
        }
    }



    findIndexById(id: string): number {
        let index = -1;
        for (let i = 0; i < this.products.length; i++) {
            if (this.products[i].id === id) {
                index = i;
                break;
            }
        }

        return index;
    }

    createId(): string {
        let id = '';
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < 5; i++) {
            id += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return id;
    }

    onGlobalFilter(table: Table, event: Event) {
        table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
    }
  
}
