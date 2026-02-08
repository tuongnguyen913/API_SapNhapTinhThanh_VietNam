import { Component, input, output, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdministrativeUnit } from '../../models/interfaces';

@Component({
  selector: 'app-province-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-lg shadow-md h-full flex flex-col border border-gray-200">
      <!-- Search Box -->
      <div class="p-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
        <label class="block text-sm font-semibold text-gray-700 mb-2 uppercase">Tìm kiếm Đơn Vị Hành Chính</label>
        <div class="relative">
          <input
            type="text"
            [ngModel]="searchQuery()"
            (ngModelChange)="onSearch($event)"
            placeholder="Nhập tên tỉnh/thành phố..."
            class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      <!-- List -->
      <div class="flex-1 overflow-y-auto p-2">
        @if (loading()) {
          <div class="flex justify-center items-center h-32">
            <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-800"></div>
          </div>
        } @else if (filteredProvinces().length === 0) {
          <div class="flex flex-col items-center justify-center py-10 px-4 text-center">
            <div class="bg-gray-100 rounded-full p-4 mb-3">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p class="text-gray-900 font-medium">Không tìm thấy kết quả</p>
            <p class="text-gray-500 text-sm mt-1">Vui lòng thử từ khóa khác hoặc kiểm tra lại chính tả.</p>
          </div>
        } @else {
          <ul class="space-y-1">
            @for (unit of filteredProvinces(); track unit.id) {
              <li>
                <button
                  (click)="onSelect(unit)"
                  [class.bg-blue-100]="selectedId() === unit.id"
                  [class.border-blue-500]="selectedId() === unit.id"
                  class="w-full text-left px-4 py-3 rounded-md border border-transparent hover:bg-gray-100 transition-colors duration-200 flex items-start group"
                >
                  <div class="flex-shrink-0 mt-1 mr-3">
                    <div class="w-2 h-2 rounded-full bg-blue-600 group-hover:scale-125 transition-transform"></div>
                  </div>
                  <div>
                    <span class="block font-medium text-gray-900 group-hover:text-blue-800">{{ unit.newName }}</span>
                    @if (unit.oldName) {
                      <span class="block text-xs text-gray-500 mt-1">Sáp nhập từ: {{ unit.oldName }}</span>
                    }
                  </div>
                </button>
              </li>
            }
          </ul>
        }
      </div>
      
      <div class="p-3 bg-gray-50 border-t border-gray-200 text-xs text-center text-gray-500 rounded-b-lg">
        Hiển thị {{ filteredProvinces().length }} kết quả
      </div>
    </div>
  `
})
export class ProvinceListComponent {
  provinces = input.required<AdministrativeUnit[]>();
  selectedId = input<number | null>(null);
  loading = input<boolean>(false);
  
  select = output<AdministrativeUnit>();

  searchQuery = signal('');

  // Computed signal to filter provinces
  filteredProvinces = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const all = this.provinces();
    
    if (!query) return all;

    return all.filter(p => 
      p.newName.toLowerCase().includes(query) || 
      (p.oldName && p.oldName.toLowerCase().includes(query))
    );
  });

  onSearch(value: string) {
    this.searchQuery.set(value);
  }

  onSelect(unit: AdministrativeUnit) {
    this.select.emit(unit);
  }
}