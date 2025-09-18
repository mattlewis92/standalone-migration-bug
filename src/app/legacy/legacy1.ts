import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'legacy1',
  template: 'legacy1',
  standalone: false
})
export class LegacyComponent {}

@NgModule({
  declarations: [LegacyComponent],
  exports: [LegacyComponent]
})
export class LegacyModule {}
