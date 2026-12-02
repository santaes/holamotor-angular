import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { HoursDashboardComponent } from './components/hours-dashboard/hours-dashboard.component';

@NgModule({
  imports: [
    RouterModule.forChild([{ path: '', component: HoursDashboardComponent }]),
    HoursDashboardComponent
  ]
})
export class HorasMecanicosModule {}
