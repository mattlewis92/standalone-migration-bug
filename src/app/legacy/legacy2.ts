import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'legacy2',
  template: 'legacy2',
  standalone: false
})
export class LegacyComponent {}

@NgModule({
  declarations: [LegacyComponent],
  exports: [LegacyComponent]
})
export class LegacyModule {}
