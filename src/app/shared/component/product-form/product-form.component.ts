import { Component, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from '../../model/Iproduct';
import { NgForm } from '@angular/forms';
import { ProductService } from '../../service/product-service.service';
import { SnackBarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  isInEditMode  : boolean = false;
  editObjToPatch !: Iproduct;

  @ViewChild('productForm')productForm !: NgForm

  constructor(private _productService : ProductService , private _snackbar : SnackBarService) { }

  ngOnInit(): void {

    this.getEditObj()
  }

  onAddProduct(){
    if(this.productForm.valid){
      let NEW_OBJ ={
        ...this.productForm.value,
        productId : Date.now()
      }
      // console.log(NEW_OBJ);
      this._productService.createNewProduct(NEW_OBJ)
      .subscribe({
        next: data =>{
          this._snackbar.openSnackbar(data.msg);
          this.productForm.reset()

        },
        error : err =>{
          this._snackbar.openSnackbar(err)
        }
      })
    
      
    }

 
  }
   getEditObj(){
    this._productService.editObjObs.subscribe({
      next : data =>{
        this.productForm.form.patchValue(data);
        this.isInEditMode = true;
        this.editObjToPatch = data;

      }
    })
  }

  onUpdate(){

      if(this.productForm.valid){
      let UPADETD_OBJ ={
        ...this.productForm.value,
        productId : this.editObjToPatch.productId
      }
      // console.log(NEW_OBJ);
      this._productService.onUpdated(UPADETD_OBJ)
      .subscribe({
        next: data =>{
          this._snackbar.openSnackbar(data.msg);
          this.productForm.reset();
          this.isInEditMode = false;

        },
        error : err =>{
          this._snackbar.openSnackbar(err)
        }
      })
    

  }

}
}