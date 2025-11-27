import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskInputComponent } from './components/task-input/task-input.component';

@NgModule({
  declarations: [
    AppComponent,
    TaskListComponent,
    TaskInputComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    RouterModule.forRoot([])   // ← IMPORTANTE
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
