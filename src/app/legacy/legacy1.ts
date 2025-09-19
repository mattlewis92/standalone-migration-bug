import { Component, NgModule } from '@angular/core';

@Component({
    selector: 'legacy1',
    template: 'legacy1'
})
export class LegacyComponent {}

@NgModule({
    imports: [LegacyComponent],
    exports: [LegacyComponent]
})
export class LegacyModule {}
