import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Params, Router, RouterLink } from '@angular/router';
import { Action } from 'rxjs/internal/scheduler/Action';
import { Iproduct } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/services/products.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { config } from 'rxjs';
import { SnackBarService } from 'src/app/shared/services/snack-bar.service';

@Component({
  selector: 'app-products-detail',
  templateUrl: './products-detail.component.html',
  styleUrls: ['./products-detail.component.scss']
})
export class ProductsDetailComponent implements OnInit {
  productId !: string
  productObj !: Iproduct

  constructor(
    private _route: ActivatedRoute,
    private _prodService: ProductsService,
    private _router: Router,
    private _matDialog: MatDialog,
    private _snackBar: SnackBarService

  ) { }

  ngOnInit(): void {
    this.getProduct()
  }

  getProduct() {
    this._route.params.subscribe((param: Params) => {
      this.productId = param['id']

      if (this.productId) {
        this._prodService.fetchProById(this.productId)
          .subscribe({
            next: res => {
              this.productObj = res
            },
            error: err => {
              console.log(err);
            }
          })
      }
    })

  }

  redirectToEdit() {
    this._router.navigate(['edit'], {
      queryParamsHandling: 'preserve',
      relativeTo: this._route
    })
  }

  onRemove() {
    let config = new MatDialogConfig()
    config.width = '350px'
    config.disableClose = true
    config.data = `Are you sure, you want to remove the product with id ${this.productId} ?`
    let matR = this._matDialog.open(GetConfirmComponent, config)
    matR.afterClosed().subscribe(res => {
      if (res) {
        this._prodService.onRemove(this.productId)
          .subscribe({
            next: res => {
              this._snackBar.openSnackBar(res.msg)
              this._router.navigate(['products'])
            },
            error: err => {
              this._snackBar.openSnackBar(err)
            }
          })
      }
    })
  }

}
