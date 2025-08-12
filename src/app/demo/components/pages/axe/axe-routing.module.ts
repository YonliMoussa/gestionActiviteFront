import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AxeComponent } from './axe.component';

@NgModule({
	imports: [RouterModule.forChild([
		{ path: '', component: AxeComponent }
	])],
	exports: [RouterModule]
})
export class PaoRoutingModule { }
