import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/demo/api/user';
import { ProductService } from 'src/app/demo/service/product.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { LayoutService } from 'src/app/layout/service/app.layout.service';
import { Axe } from 'src/app/demo/api/axe';
import { AxeService } from 'src/app/demo/service/axe.service';
import { subscribeOn } from 'rxjs';
import { Pao } from 'src/app/demo/api/pao';
import { PaoService } from 'src/app/demo/service/pao.service';

@Component({
    templateUrl: './axe.component.html',
    providers: [MessageService, ConfirmationService]
})
export class AxeComponent implements OnInit {

    productDialog: boolean = false;

    deleteProductDialog: boolean = false;

    deleteProductsDialog: boolean = false;

    products: Product[] = [];

    product: Product = {};

    selectedProducts: Product[] = [];

    axes: Axe[] = [];
    axe: Axe = {};
    axeDialog: boolean = false;

    submitted: boolean = false;
    paos:Pao[]=[];

    cols: any[] = [];

    statuses: any[] = [];

    rowsPerPageOptions = [5, 10, 20];

    constructor(private productService: ProductService, private messageService: MessageService, 
        private confirmationService: ConfirmationService, private layoutService: LayoutService,
    private axeService: AxeService,private paoService:PaoService) { }


    
    ngOnInit() {

this.loadAxes();
this.paoService.getPaos().subscribe({
    next:(data)=>{
this.paos=data;
    },
    error:(error)=>{

    }
});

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

loadAxes(){
    this.axeService.getAxes().subscribe({
            next: (data) => {
                this.axes = data;
                console.log('Axes retrieved successfully', this.axes);
            },
            error: (error) => {
                console.error('Erreur lors de la récupération des axes', error);
            }
        });
}



    openNew() {
        this.axe = {};
        this.submitted = false;
        this.axeDialog = true;
    }



    deleteSelectedProducts() {
        this.deleteProductsDialog = true;
    }

    editProduct(product: Product) {
        this.product = { ...product };
        this.productDialog = true;
    }
    editAxe(axe:Axe) {
        this.axe = { ...axe };
        this.axeDialog = true;
    }


    deleteProduct(product: Product) {
        this.deleteProductDialog = true;
        this.product = { ...product };
    }

    confirmDeleteSelected() {
        this.deleteProductsDialog = false;
        this.products = this.products.filter(val => !this.selectedProducts.includes(val));
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
        this.selectedProducts = [];
    }

    confirmDelete() {
        this.deleteProductDialog = false;
        this.products = this.products.filter(val => val.id !== this.product.id);
        this.messageService.add({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
        this.product = {};
    }

    hideDialog() {
        this.axeDialog = false;
        this.submitted = false;
    }
    saveAxe(){
         this.submitted = true;
         if(this.axe.id){
            //mise a jour
console.log('modification axe');
         }else{
            //creation
this.axeService.createAxe(this.axe).subscribe({
    next:(data)=>{
        console.log('axe cree: ',data);
        this.loadAxes();
    },
    error:(error)=>{
        console.log('erreur lors de la creationi de laxe: ',error);
    }
}
);


console.log('creation axe',this.axe);
         }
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
