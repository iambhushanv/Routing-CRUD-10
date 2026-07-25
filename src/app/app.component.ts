import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { SpinnerService } from './shared/services/spinner.service';
import { ChangeDetectionStrategy } from '@angular/compiler';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Routing-CRUD-10';

  isLoading :boolean = false
  private _spinnerService = inject(SpinnerService)
  private _cdr = inject(ChangeDetectorRef)

  ngOnInit(): void {
    this._spinnerService.isLoading$.subscribe(res => {
      this.isLoading = res
      this._cdr.detectChanges()
    })
  }

}
