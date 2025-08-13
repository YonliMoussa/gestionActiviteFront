import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
    imports: [RouterModule.forChild([
        { path: 'utilisateurs', data: { breadcrumb: 'Crud' }, loadChildren: () => import('./utilisateurs/user.module').then(m => m.UserModule) },
        { path: 'pao', data: { breadcrumb: 'Crud' }, loadChildren: () => import('./pao/pao.module').then(m => m.PaoModule) },
        { path: 'pta', data: { breadcrumb: 'Crud' }, loadChildren: () => import('./pta/pta.module').then(m => m.PtaModule) },
        { path: 'axe', data: { breadcrumb: 'Crud' }, loadChildren: () => import('./axe/axe.module').then(m => m.AxeModule) },
        { path: 'objectif', data: { breadcrumb: 'Crud' }, loadChildren: () => import('./objectif/objectif.module').then(m => m.ObjectifModule) },
        { path: 'action', data: { breadcrumb: 'Crud' }, loadChildren: () => import('./action/action.module').then(m => m.ActionModule) },
        { path: 'activite', data: { breadcrumb: 'Crud' }, loadChildren: () => import('./activite/activite.module').then(m => m.ActiviteModule) },
        { path: 'empty', data: { breadcrumb: 'Empty' }, loadChildren: () => import('./empty/emptydemo.module').then(m => m.EmptyDemoModule) },
        { path: 'help', data: { breadcrumb: 'Help' }, loadChildren: () => import('./help/help.module').then(m => m.HelpModule) },
        { path: 'invoice', data: { breadcrumb: 'Invoice' }, loadChildren: () => import('./invoice/invoice.module').then(m => m.InvoiceModule) },
        { path: 'timeline', data: { breadcrumb: 'Timeline' }, loadChildren: () => import('./timeline/timelinedemo.module').then(m => m.TimelineDemoModule) },
        { path: 'faq', data: { breadcrumb: 'FAQ' }, loadChildren: () => import('./faq/faq.module').then(m => m.FaqModule) },
        { path: 'contact', data: { breadcrumb: 'Contact' }, loadChildren: () => import('./contact/contact.module').then(m => m.ContactModule) },
        { path: '**', redirectTo: '/notfound' }
    ])],
    exports: [RouterModule]
})
export class PagesRoutingModule { }
