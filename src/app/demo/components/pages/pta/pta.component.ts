import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/demo/api/user';
import { ProductService } from 'src/app/demo/service/product.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { PTA, PtaPayload } from 'src/app/demo/api/pta';
import { Pao } from 'src/app/demo/api/pao';
import { PaoService } from 'src/app/demo/service/pao.service';
import { PTAService } from 'src/app/demo/service/pta.service';
import { dA } from '@fullcalendar/core/internal-common';

@Component({
    templateUrl: './pta.component.html',
    providers: [MessageService, ConfirmationService]
})

export class PtaComponent implements OnInit {
    //les donnees du pta
    ptas:PTA[]=[];
    pta:PTA={};
    
    selectedPaoId?:string;
    
    paos: Pao[]=[];

    productDialog: boolean = false;

    deleteProductDialog: boolean = false;

    deleteProductsDialog: boolean = false;

    products: Product[] = [];
year:Date|null=null;
    product: Product = {};

    selectedProducts: Product[] = [];

    submitted: boolean = false;

    cols: any[] = [];

    statuses: any[] = [];

    rowsPerPageOptions = [5, 10, 20];
annee: any;

    constructor(private productService: ProductService, private messageService: MessageService, 
        private confirmationService: ConfirmationService, private layoutService: LayoutService,
    private paoService:PaoService,private ptaService:PTAService
    ) { }


    
    ngOnInit() {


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

       this.loadPtas();


        this.productService.getProducts().then(data => this.products = data);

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
    loadPtas(){
         this.ptaService.getPtas().subscribe({
            next:(data)=>{
                this.ptas=data;
                console.log(data);
            },
            error:(error)=>{
                console.log("Erreur lors de la recuperations des ptas");
            }
        });

    }

    openNew() {
        this.product = {};
        this.submitted = false;
        this.productDialog = true;
    }

    deleteSelectedProducts() {
        this.deleteProductsDialog = true;
    }

    editProduct(product: Product) {
        this.product = { ...product };
        this.productDialog = true;
    }
    editPta(pta:PTA){
                this.productDialog = true;

         this.pta = {
  ...pta,
  annee: typeof pta.annee === 'number' ? new Date(pta.annee, 0, 1) : pta.annee
};

    }

    deleteProduct(product: Product) {
        this.deleteProductDialog = true;
        this.product = { ...product };
    }
    deletePta(pta:PTA){
        this.deleteProductDialog=true;
      this.pta = {
  ...pta,
  annee: typeof pta.annee === 'number' ? new Date(pta.annee, 0, 1) : pta.annee
};
       // console.log(pta);
        
    }

    confirmDeleteSelected() {
        this.deleteProductsDialog = false;
        this.products = this.products.filter(val => !this.selectedProducts.includes(val));
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
        this.selectedProducts = [];
    }
    
    confirmDelete() {
        console.log('je supprime un pta');
        this.ptaService.deletePta(this.pta).subscribe({
            next:(data)=>{
                console.log('pta supprimé avec succes');
                this.loadPtas();

            },
            error:(error)=>{
                console.log('erreur de suppression du pta');
            }
        });
        this.deleteProductDialog = false;
        this.products = this.products.filter(val => val.id !== this.product.id);
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
        this.product = {};
    }

    hideDialog() {
        this.productDialog = false;
        this.pta={};
        this.submitted = false;
    }
    savePta(){
  const payload: PtaPayload = {
  annee: this.pta.annee instanceof Date ? this.pta.annee.getFullYear() : 0,
  titre: this.pta.titre ?? '',
  pao_source_id:this.pta.pao_source_id ? Number(this.pta.pao_source_id) : 0
};
     

        console.log(payload);
       this.ptaService.createPta(payload).subscribe({
        next:(data)=>{
console.log('creation reussie',data);
this.productDialog=false;
this.pta={};
this.loadPtas();

        },
        error:(error)=>{
console.log(' echec de creation');
        }
       }

       );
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
