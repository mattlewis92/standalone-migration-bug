import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'legacy2',
  template: 'legacy2',
  standalone: false
})
export class Legacy2Component {}

@NgModule({
  declarations: [Legacy2Component],
  exports: [Legacy2Component]
})
export class Legacy2Module {}
