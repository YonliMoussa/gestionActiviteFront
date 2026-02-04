import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule,ReactiveFormsModule  } from '@angular/forms';
import {ActiviteRoutingModule } from './activite-routing.module';
import {  ActiviteComponent } from './activite.component';
import { TableModule } from 'primeng/table';
import { FileUploadModule } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { RatingModule } from 'primeng/rating';
import { InputTextModule } from 'primeng/inputtext';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { DropdownModule } from 'primeng/dropdown';
import { RadioButtonModule } from 'primeng/radiobutton';
import { InputNumberModule } from 'primeng/inputnumber';
import { DialogModule } from 'primeng/dialog';
import { ActionComponent } from '../action/action.component';
import { CardModule } from 'primeng/card';
import { Steps, StepsModule } from 'primeng/steps';
import { DividerModule } from 'primeng/divider';
import { Calendar, CalendarModule } from 'primeng/calendar';

@NgModule({
	imports: [
		CommonModule,
		ActiviteRoutingModule,
		TableModule,
		FileUploadModule,
		FormsModule,
		ButtonModule,
		RippleModule,
		ToastModule,
		ToolbarModule,
		RatingModule,
		InputTextModule,
		InputTextareaModule,
		DropdownModule,
		RadioButtonModule,
		InputNumberModule,
		DialogModule,
		CardModule,
		StepsModule,
		
		ReactiveFormsModule,DividerModule,CalendarModule
	],
	declarations: [ActiviteComponent]
})
export class ActiviteModule { }
