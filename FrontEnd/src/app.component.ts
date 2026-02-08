import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdministrativeService } from './services/administrative.service';
import { AdministrativeUnit, Commune } from './models/interfaces';
import { HeaderComponent } from './components/header/header.component';
import { ProvinceListComponent } from './components/province-list/province-list.component';
import { ProvinceDetailComponent } from './components/province-detail/province-detail.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    HeaderComponent,
    ProvinceListComponent,
    ProvinceDetailComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private adminService = inject(AdministrativeService);

  // State Signals
  provinces = signal<AdministrativeUnit[]>([]);
  selectedProvince = signal<AdministrativeUnit | null>(null);
  currentCommunes = signal<Commune[]>([]);
  
  // Loading States
  loadingProvinces = signal<boolean>(true);
  loadingCommunes = signal<boolean>(false);

  ngOnInit() {
    this.fetchProvinces();
  }

  fetchProvinces() {
    this.loadingProvinces.set(true);
    this.adminService.getProvinces().subscribe({
      next: (data) => {
        this.provinces.set(data);
        this.loadingProvinces.set(false);
      },
      error: (err) => {
        console.error('Failed to load provinces', err);
        this.loadingProvinces.set(false);
      }
    });
  }

  onProvinceSelected(province: AdministrativeUnit) {
    // If clicking same province, do nothing
    if (this.selectedProvince()?.id === province.id) return;

    this.selectedProvince.set(province);
    this.currentCommunes.set([]); // Clear previous
    this.loadingCommunes.set(true);

    this.adminService.getCommunesByProvince(province.id).subscribe({
      next: (data) => {
        this.currentCommunes.set(data);
        this.loadingCommunes.set(false);
      },
      error: (err) => {
        console.error('Failed to load communes', err);
        this.loadingCommunes.set(false);
      }
    });
  }
}