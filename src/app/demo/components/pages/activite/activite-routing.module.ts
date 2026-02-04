import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {  ActiviteComponent } from './activite.component';

@NgModule({
	imports: [RouterModule.forChild([
		{ path: '', component: ActiviteComponent }
	])],
	exports: [RouterModule]
})
export class ActiviteRoutingModule { }
