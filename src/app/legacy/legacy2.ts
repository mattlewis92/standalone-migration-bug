import { Component, NgModule } from '@angular/core';

@Component({
    selector: 'legacy2',
    template: 'legacy2'
})
export class Legacy2Component {}

@NgModule({
    imports: [Legacy2Component],
    exports: [Legacy2Component]
})
export class Legacy2Module {}
