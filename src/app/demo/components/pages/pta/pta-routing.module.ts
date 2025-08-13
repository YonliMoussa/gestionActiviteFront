import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { PtaComponent } from './pta.component';

@NgModule({
	imports: [RouterModule.forChild([
		{ path: '', component: PtaComponent }
	])],
	exports: [RouterModule]
})
export class PtaRoutingModule { }
