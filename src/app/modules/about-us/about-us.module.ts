import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutUsRoutingModule } from './about-us-routing.module';
import { AboutUsComponent } from './about-us/about-us.component';

@NgModule({
  declarations: [AboutUsComponent], //for components in this module
  imports: [
    //for other modules used by this one
    CommonModule,
    AboutUsRoutingModule,
  ],
  exports: [], //to make components in this module available elsewhere
  providers: [], //for services needed by components in this module
})
export class AboutUsModule {}
