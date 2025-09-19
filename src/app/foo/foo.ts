import { Component, NgModule } from '@angular/core';
import { LegacyModule } from '../legacy/legacy1'
import { Legacy2Module } from '../legacy/legacy2'

@Component({
  selector: 'foo',
  template: '<legacy1 />',
  standalone: false
})
export class FooComponent {}

@NgModule({
  imports: [LegacyModule, Legacy2Module],
  declarations: [FooComponent],
  exports: [FooComponent]
})
export class FooModule {}
