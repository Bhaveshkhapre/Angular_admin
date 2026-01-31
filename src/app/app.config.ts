import { provideCharts } from 'ng2-charts';
import { provideAnimations } from '@angular/platform-browser/animations';
import { MatIconModule } from '@angular/material/icon';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';

export const appConfig = {
  providers: [
    provideCharts(),
    provideAnimations(),
    importProvidersFrom(FormsModule, MatIconModule)
  ]
};
