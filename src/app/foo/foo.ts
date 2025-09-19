import { Component, NgModule } from '@angular/core';
import { LegacyModule, LegacyComponent } from '../legacy/legacy1'
import { Legacy2Module } from '../legacy/legacy2'

@Component({
    selector: 'foo',
    template: '<legacy1 />',
    imports: [LegacyComponent]
})
export class FooComponent {}

@NgModule({
    imports: [LegacyModule, Legacy2Module, FooComponent],
    exports: [FooComponent]
})
export class FooModule {}
