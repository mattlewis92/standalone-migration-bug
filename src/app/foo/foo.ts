import { Component } from '@angular/core';
import { LegacyModule } from '../legacy/legacy1'
import { Legacy2Module } from '../legacy/legacy2'

@Component({
    selector: 'foo',
    template: '<legacy1 />',
    imports: [LegacyModule, Legacy2Module]
})
export class FooComponent {}
