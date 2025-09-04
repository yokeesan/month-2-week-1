import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Technology } from './technology/technology';
import { Home } from './home/home';

const routes: Routes = [
  { path: '', component: Home   },
  { path: 'technology', component: Technology   }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
