import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ActionComponent } from './action.component';

@NgModule({
	imports: [RouterModule.forChild([
		{ path: '', component: ActionComponent }
	])],
	exports: [RouterModule]
})
export class ActionRoutingModule { }
