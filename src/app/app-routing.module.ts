import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeDashComponent } from './shared/comp/home-dash/home-dash.component';
import { UsersDashComponent } from './shared/comp/users-dash/users-dash.component';
import { ProductsDashComponent } from './shared/comp/products-dash/products-dash.component';
import { FairsDashComponent } from './shared/comp/fairs-dash/fairs-dash.component';
import { PageNotFoundComponent } from './shared/comp/page-not-found/page-not-found.component';
import { ProductsFormComponent } from './shared/comp/products-dash/products-form/products-form.component';
import { ProductsDetailComponent } from './shared/comp/products-dash/products-detail/products-detail.component';
import { UserFormComponent } from './shared/comp/users-dash/user-form/user-form.component';
import { UserDetailComponent } from './shared/comp/users-dash/user-detail/user-detail.component';
import { AuthComponent } from './shared/comp/auth/auth.component';
import { AuthguardService } from './shared/services/authguard.service';
import { CanDeactivateGuard } from './shared/services/canDeactive.guard';
import { UserRoleGuard } from './shared/services/user-role.guard';
import { ProductResolverService } from './shared/services/product-resolver.service';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent
  },
  {
    path: 'home',
    component: HomeDashComponent,
    canActivate: [AuthguardService, UserRoleGuard],
    data: {
      userRoles: ['buyer', 'admin', 'superAdmin']
    }
  },

  {
    path: 'users',
    component: UsersDashComponent,
    canActivateChild: [AuthguardService, UserRoleGuard],
    data: {
      userRoles: ['buyer', 'admin', 'superAdmin']
    },
    children: [
      {
        path: 'addUser',
        component: UserFormComponent,
        data: {
          userRoles: ['admin', 'superAdmin']
        }
      },
      {
        path: ':id',
        component: UserDetailComponent,
        data: {
          userRoles: ['admin', 'superAdmin']
        }
      },
      {
        path: ':id/edit',
        component: UserFormComponent,
        canDeactivate: [CanDeactivateGuard],
        data: {
          userRoles: ['admin', 'superAdmin']
        }
      }
    ]
  },
  {
    path: 'products',
    component: ProductsDashComponent,
    canActivateChild: [AuthguardService, UserRoleGuard],
    resolve : {
      product : ProductResolverService
    },
    data: {
      userRoles: ['buyer', 'admin', 'superAdmin']
    },
    children: [
      {
        path: 'addProduct',
        component: ProductsFormComponent,
        data: {
          userRoles: ['buyer', 'admin', 'superAdmin']
        },
      },
      {
        path: ':id',
        component: ProductsDetailComponent,
        data: {
          userRoles: ['buyer', 'admin', 'superAdmin']
        },
      },
      {
        path: ':id/edit',
        component: ProductsFormComponent,
        canDeactivate: [CanDeactivateGuard],
        data: {
          userRoles: ['buyer', 'admin', 'superAdmin']
        },

      }
    ]

  },
  {
    path: 'fairs',
    component: FairsDashComponent,
    data: {
      userRoles: ['superAdmin']
    },
    canActivate: [AuthguardService, UserRoleGuard]
  },
  {
    path: 'Page-Not-Found',
    component: PageNotFoundComponent
  },
  {
    path: '**',
    redirectTo: 'Page-Not-Found'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
