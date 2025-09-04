import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';

const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    
    children: [
      {path:'', redirectTo: 'home', pathMatch: 'full'},
      { path: 'home',
         loadChildren: () => import('./home/home-module').then(m => m.HomeModule) }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
