import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PaoComponent } from './pao.component';

@NgModule({
	imports: [RouterModule.forChild([
		{ path: '', component: PaoComponent }
	])],
	exports: [RouterModule]
})
export class PaoRoutingModule { }
