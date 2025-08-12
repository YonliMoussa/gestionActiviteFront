import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/demo/api/user';
import { ProductService } from 'src/app/demo/service/product.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { AuthService } from 'src/app/demo/service/auth.service';
import { Pao } from 'src/app/demo/api/pao';
import { PaoService } from 'src/app/demo/service/pao.service';

@Component({
    templateUrl: './pao.component.html',
    providers: [MessageService, ConfirmationService]
})
export class PaoComponent implements OnInit {

    productDialog: boolean = false;

    deleteProductDialog: boolean = false;

    deleteProductsDialog: boolean = false;

    products: Product[] = [];

    product: Product = {};

    selectedProducts: Product[] = [];

    paos: Pao[] = [];
    pao: Pao = {};
    selectedPao: Pao[] = [];
    selectedPaoImport!:string;
    paoDialog: boolean = false;
    deletePaoDialog: boolean = false;
    


    importExcelDialog:boolean=false;
    selectedExcelFile:boolean=false;
     selectedFile: File | null = null;

    submitted: boolean = false;

    cols: any[] = [];

    statuses: any[] = [];

    rowsPerPageOptions = [5, 10, 20];

    constructor(private productService: ProductService, private messageService: MessageService,
        private confirmationService: ConfirmationService, private layoutService: LayoutService,
        private authService: AuthService, private paoService: PaoService) { }



    ngOnInit() {
       
        // this.authService.login({ login: 'admin', password: 'admin' }).subscribe({
        //     next: (response) => {
        //         // console.log('Réponse de connexion', response.accessToken);
        //         this.authService.setToken(response.accessToken);        
        //         console.log('Connexion réussie', response);
        //         // Maintenant récupérer les produits

        //     },
        //     error: (error) => {
        //         console.error('Erreur de connexion', error);
        //     }
        // });
        this.loadPaos();


        this.cols = [
            { field: 'product', header: 'Product' },
            { field: 'price', header: 'Price' },
            { field: 'category', header: 'Category' },
            { field: 'rating', header: 'Reviews' },
            { field: 'inventoryStatus', header: 'Status' }
        ];

        this.statuses = [
            { label: 'ACtif', value: 'instock' },
            { label: 'Desactive', value: 'lowstock' },

        ];
    }
    loadPaos() {
        this.paoService.getPaos().subscribe({
            next: (data) => {
                // console.log('Données récupérées', data.splice(0, 5)); // Affiche les 5 premiers produits pour vérification
                this.paos = data; // Assurez-vous que 'data' est un tableau de produits
                console.log('Paos récupérés', this.paos);
            },
            error: (error) => {
                console.error('Erreur lors de la récupération des données', error);
            }
        });
    }
    openNewPao() {
        this.pao = {};
        this.submitted = false;
        this.paoDialog = true;
    }

    editPao(pao: Pao) {
        this.pao = { ...pao };
        this.paoDialog = true;
    }

    deletePao(pao: Pao) {
        this.deletePaoDialog = true;
        this.pao = { ...pao };
    }

    confirmDeletePao() {
        this.deletePaoDialog = false;
        console.log('suppression');
        this.paos = this.paos.filter(val => val.id !== this.pao.id);
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Pao Deleted', life: 3000 });
        this.pao = {};
    }

    savePao() {
        this.submitted = true;

        //  if (typeof this.pao.anneeDebut === 'string' && this.pao.anneeDebut.trim()) {
        if (this.pao.id) {
            console.log('Updating Pao', this.pao);
            // this.paos[this.findPaoIndexById(this.pao.id)] = this.pao;
            this.paoService.updatePao(Number(this.pao.id), this.pao).subscribe(
                {
                    next: (data) => {
                        console.log('Pao updated successfully', data);
                        this.loadPaos();
                    },
                    error: (error) => {
                        console.error('Erreur lors de la mise à jour du Pao', error);
                    }
                }
            );

            this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Pao mis à jour', life: 3000 });
        } else {
            // this.pao.id = this.createId();
            //this.paos.push(this.pao);
            console.log(this.pao);
            this.paoService.createPao(this.pao).subscribe({
                next: (data) => {
                    console.log('Pao créé avec succès', data);
                    this.paos.push(data);
                }, error: (error) => {
                    console.error('Erreur lors de la création du Pao', error);
                }
            });
            this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Pao créé avec succès', life: 3000 });
        }
        this.paos = [...this.paos];
        this.paoDialog = false;
        this.pao = {};
    }
    // }

    importExcel(){

        if (!this.selectedFile){
            console.log('aucun fichier n\'est choisi');
            return;
        } 
             const paoId=1;
    this.paoService.importPao(this.selectedFile,paoId).subscribe({
         next:(data)=>{console.log('importation reussie');
             },
           error:(error)=>{
 console.log('errurs lors de l\'importation du pao',error);
           }
       });
        this.importExcelDialog = false;
    }

   onExcelFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

    findPaoIndexById(id: string): number {
        let index = -1;
        for (let i = 0; i < this.paos.length; i++) {
            if (this.paos[i].id === id) {
                index = i;
                break;
            }
        }
        return index;
    }

    openNew() {
        this.pao = {};
        this.submitted = false;
        this.paoDialog = true;
    }
    openImport(){
        this.importExcelDialog=true;
    }

    deleteSelectedProducts() {
        this.deleteProductsDialog = true;
    }

    editProduct(product: Product) {
        this.product = { ...product };
        this.pao = { ...product }; // Assuming pao is similar to product

        this.productDialog = true;
    }

    deleteProduct(product: Product) {
        this.deleteProductDialog = true;
        this.product = { ...product };
    }

    confirmDeleteSelected() {
        this.deleteProductsDialog = false;
        this.products = this.products.filter(val => !this.selectedProducts.includes(val));
        this.messageService.add({ severity: 'success', summary: 'Succes', detail: 'Products Deleted', life: 3000 });
        this.selectedProducts = [];
    }

    confirmDelete() {
        this.deletePaoDialog = false;

        this.paoService.deletePao(this.pao).subscribe({


            next: (data) => {
                console.log('data');
                this.loadPaos();

            }, error: (error) => {

            }
        }

        );
        this.messageService.add({ severity: 'success', summary: 'Succes', detail: 'Pao supprimé', life: 3000 });
        this.product = {};
    }

    hideDialog() {
        this.productDialog = false;
        this.paoDialog = false;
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
