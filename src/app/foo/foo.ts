import { Component, NgModule } from '@angular/core';
import { LegacyModule } from '../legacy/legacy1'
import { LegacyModule as LegacyModule2 } from '../legacy/legacy2'

@Component({
  selector: 'foo',
  template: '<legacy1 /> <legacy2 />',
  standalone: false
})
export class FooComponent {}

@NgModule({
  imports: [LegacyModule, LegacyModule2],
  declarations: [FooComponent],
  exports: [FooComponent]
})
export class FooModule {}
