import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashComponent } from './shared/comp/home-dash/home-dash.component';
import { UsersDashComponent } from './shared/comp/users-dash/users-dash.component';
import { ProductsDashComponent } from './shared/comp/products-dash/products-dash.component';
import { FairsDashComponent } from './shared/comp/fairs-dash/fairs-dash.component';
import { PageNotFoundComponent } from './shared/comp/page-not-found/page-not-found.component';
import { ProductsFormComponent } from './shared/comp/products-dash/products-form/products-form.component';
import { ProductsDetailComponent } from './shared/comp/products-dash/products-detail/products-detail.component';

const routes: Routes = [
  {
    path : 'home',
    component : HomeDashComponent
  },
   {
    path : '',
    redirectTo : 'home',
    pathMatch : 'full'
  },
   {
    path : 'users',
    component : UsersDashComponent
  },
   {
    path : 'products',
    component : ProductsDashComponent
  },
   {
    path : 'products/addProduct',
    component : ProductsFormComponent
  },
   {
    path : 'products/:id',
    component : ProductsDetailComponent
  },
  {
    path : 'products/:id/edit',
    component : ProductsFormComponent
  },
   {
    path : 'fairs',
    component : FairsDashComponent
  },
   {
    path : 'Page-Not-Found',
    component : PageNotFoundComponent
  },
    {
    path : '**',
    redirectTo : 'Page-Not-Found'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
