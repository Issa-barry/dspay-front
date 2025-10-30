import { Component } from '@angular/core';
import { RevenueOverViewWidget } from './send/revenueoverviewwidget';
import { Formulaire } from './send/formulaire';
 

@Component({
    selector: 'app-send-dashboard',
    standalone: true,
    imports: [RevenueOverViewWidget, Formulaire],
    template: `
        <div class="grid grid-cols-12 gap-8">
         
            <div class="col-span-12 xl:col-span-9">
               <!-- <app-revenue-overview-widget /> -->
                <app-formulaire />
           </div>
        </div>
    `
})
export class Send {}
