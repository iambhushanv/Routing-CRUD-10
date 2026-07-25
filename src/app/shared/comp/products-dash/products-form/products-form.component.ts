import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Iproduct } from 'src/app/shared/models/products';
import { ProductsService } from 'src/app/shared/services/products.service';
import { SnackBarService } from 'src/app/shared/services/snack-bar.service';

@Component({
  selector: 'app-products-form',
  templateUrl: './products-form.component.html',
  styleUrls: ['./products-form.component.scss']
})
export class ProductsFormComponent implements OnInit {
  productForm !: FormGroup
  isInEditMode: boolean = false
  editId !: string
  editObj !: Iproduct
  disableUpdateBtn: boolean = false

  constructor(
    private _productService: ProductsService,
    private _snackBar: SnackBarService,
    private _router: Router,
    private _route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createForm()
    this.patchData()
    this.canReturnHandler()
  }

  createForm() {
    this.productForm = new FormGroup({
      pname: new FormControl(null, [Validators.required]),
      pstatus: new FormControl('In-Progress'),
      canReturn: new FormControl(1)
    })
  }

  onAdd() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched()
    } else {
      let newProd: Iproduct = { ...this.productForm.value, pid: Date.now().toString() }
      this._productService.onAdd(newProd)
        .subscribe({
          next: res => {
            this._snackBar.openSnackBar(res.msg)
            this._router.navigate(['products'])
          },
          error: err => {
            this._snackBar.openSnackBar(err.msg)
          }
        })
    }
  }

  get formControls() {
    return this.productForm.controls
  }

  patchData() {
    this.editId = this._route.snapshot.paramMap.get('id')!
    if (this.editId) {
      this.isInEditMode = true
      this._productService.fetchProById(this.editId)
        .subscribe({
          next: res => {
            this.editObj = res
            this.productForm.patchValue(this.editObj)
          },
          error: err => {
            console.log(err);
          }
        })
    }
  }

  canReturnHandler() {
    this._route.queryParams.subscribe(params => {
      if (params['cr'] == 0) {
        this.disableUpdateBtn = true
        this.productForm.disable()
      } else {
        this.disableUpdateBtn = false
        this.productForm.enable()
      }
    })
  }

  onUpdate() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched()
    } else {
      let updateObj: Iproduct = { ...this.productForm.value, pid: this.editObj.pid }
      this._productService.onUpdate(updateObj)
        .subscribe({
          next: res => {
            this._snackBar.openSnackBar(res.msg)
            this.productForm.reset()
            this.isInEditMode = false
            this._router.navigate(['products', updateObj.pid], 
              {queryParams : {cr : updateObj.canReturn}}
            )
          },
          error: err => {
            this._snackBar.openSnackBar(err.msg)
          }
        })
    }
  }

  canDeactivate(){
    if(this.productForm.dirty && this.isInEditMode){
      let confirmation = confirm(`Are you sure, you want to discard the changes?`)
      return confirmation
    }else {
      return true
    }
  }

}
