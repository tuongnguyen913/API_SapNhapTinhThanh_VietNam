import { Component, input, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdministrativeUnit, Commune, CommuneType } from '../../models/interfaces';

@Component({
  selector: 'app-province-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="bg-white rounded-lg shadow-md border border-gray-200 h-full flex flex-col relative">
      @if (!unit()) {
        <div class="flex-1 flex flex-col items-center justify-center text-gray-400 p-8 text-center min-h-[400px]">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          <p class="text-lg font-medium">Chọn một đơn vị hành chính để xem chi tiết</p>
          <p class="text-sm mt-2">Dữ liệu xã/phường được cập nhật trực tiếp từ CSDL Quốc Gia.</p>
        </div>
      } @else {
        <!-- Header -->
        <div class="bg-gradient-to-r from-blue-800 to-blue-700 text-white p-6 rounded-t-lg">
          <div class="flex items-start justify-between">
            <div class="flex-1">
              <span class="inline-block px-2 py-1 bg-yellow-400 text-blue-900 text-xs font-bold rounded uppercase mb-2">
                {{ unit()?.type }}
              </span>
              <h2 class="text-2xl md:text-3xl font-bold">{{ unit()?.newName }}</h2>
              <p class="text-blue-200 mt-1 opacity-90">Khu vực: {{ unit()?.oldName || 'Không có thay đổi' }}</p>
              
              <div class="flex flex-wrap gap-3 mt-4">
                <!-- View More Button -->
                <button 
                  (click)="showInfoModal.set(true)"
                  class="px-4 py-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold rounded-md backdrop-blur-sm transition-colors flex items-center gap-2 border border-white/30">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Thông tin chi tiết
                </button>

                <!-- Map Button -->
                <button 
                  (click)="showMapModal.set(true)"
                  class="px-4 py-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold rounded-md backdrop-blur-sm transition-colors flex items-center gap-2 border border-white/30">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  Bản đồ
                </button>
              </div>
            </div>
            <div class="hidden md:block pl-4">
              <!-- Decorative icon -->
              <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 text-blue-300 opacity-50" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a1 1 0 110 2h-3a1 1 0 01-1-1v-2a1 1 0 00-1-1H9a1 1 0 00-1 1v2a1 1 0 01-1 1H4a1 1 0 110-2V4zm3 1h2v2H7V5zm2 4H7v2h2V9zm2-4h2v2h11v2zm2 4h-2v2h2V9z" clip-rule="evenodd" />
              </svg>
            </div>
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-2 gap-4 p-4 border-b border-gray-200 bg-gray-50">
          <div class="bg-white p-4 rounded border border-gray-200 shadow-sm flex items-center">
            <div class="p-3 bg-blue-100 rounded-full text-blue-700 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <p class="text-sm text-gray-500 uppercase font-semibold">Dân số</p>
              <p class="text-xl font-bold text-gray-800">{{ unit()?.population | number }} <span class="text-sm font-normal text-gray-500">người</span></p>
            </div>
          </div>
          <div class="bg-white p-4 rounded border border-gray-200 shadow-sm flex items-center">
             <div class="p-3 bg-green-100 rounded-full text-green-700 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
             <div>
              <p class="text-sm text-gray-500 uppercase font-semibold">Diện tích</p>
              <p class="text-xl font-bold text-gray-800">{{ unit()?.area | number }} <span class="text-sm font-normal text-gray-500">km²</span></p>
            </div>
          </div>
        </div>

        <!-- Communes List Header with Filters -->
        <div class="p-4 bg-white border-b border-gray-200 flex flex-col md:flex-row md:items-end justify-between gap-4">
           <div>
             <h3 class="text-lg font-bold text-gray-800">Danh Sách Đơn Vị Trực Thuộc</h3>
             <p class="text-sm text-gray-500">Cấp Xã/Phường/Thị trấn</p>
           </div>
           
           <!-- Filter Controls -->
           <div class="flex items-center space-x-2 w-full md:w-auto">
             <!-- Type Filter -->
             <div class="relative w-full md:w-40">
                <select 
                   [ngModel]="searchType()" 
                   (ngModelChange)="searchType.set($event)"
                   class="appearance-none bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 pr-8 cursor-pointer">
                  <option value="All">Tất cả loại hình</option>
                  <option value="Phường">Phường</option>
                  <option value="Xã">Xã</option>
                  <option value="Thị trấn">Thị trấn</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                  <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
             </div>

             <!-- Name Filter -->
             <div class="relative w-full md:w-56">
                <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <svg class="w-4 h-4 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                    </svg>
                </div>
                <input 
                  type="text" 
                  [ngModel]="searchName()"
                  (ngModelChange)="searchName.set($event)"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5" 
                  placeholder="Lọc theo tên..." 
                />
             </div>
           </div>
        </div>
        
        <!-- Filter Summary Info -->
        @if (!loading() && communes().length > 0) {
          <div class="bg-blue-50 px-4 py-2 border-b border-gray-200 text-xs text-blue-600 flex justify-between items-center">
             <span>Đang hiển thị {{ filteredCommunes().length }} / {{ communes().length }} đơn vị</span>
             <div class="flex items-center space-x-4">
               @if (searchName() || searchType() !== 'All') {
                 <button (click)="resetFilters()" class="text-blue-800 font-semibold hover:underline flex items-center">
                   <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                     <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                   </svg>
                   Xóa bộ lọc
                 </button>
               }
             </div>
          </div>
        }

        <!-- Table Container -->
        <div class="flex-1 overflow-auto bg-white p-4">
           @if (loading()) {
             <div class="flex flex-col justify-center items-center h-48 space-y-4">
               <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-800"></div>
               <p class="text-gray-500 animate-pulse">Đang tải dữ liệu xã phường...</p>
             </div>
           } @else if (communes().length === 0) {
              <div class="flex flex-col items-center justify-center h-full min-h-[300px] text-center p-8 border-2 border-dashed border-gray-200 rounded-lg bg-gray-50">
                <div class="bg-white p-4 rounded-full shadow-sm mb-4 ring-1 ring-gray-100">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h4 class="text-lg font-semibold text-gray-900 mb-1">Không tìm thấy dữ liệu cấp xã/phường</h4>
                <p class="text-sm text-gray-500 max-w-xs mx-auto">Hiện tại chưa có thông tin chi tiết về các đơn vị hành chính trực thuộc của tỉnh này.</p>
              </div>
           } @else if (filteredCommunes().length === 0) {
              <div class="text-center py-12 text-gray-500 border border-gray-200 rounded-lg bg-gray-50">
                <svg class="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <p>Không tìm thấy xã/phường nào phù hợp với bộ lọc.</p>
                <button (click)="resetFilters()" class="mt-2 text-blue-600 hover:text-blue-800 font-medium text-sm underline">Xóa bộ lọc để xem tất cả</button>
              </div>
           } @else {
             <div class="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
                <table class="min-w-full divide-y divide-gray-200">
                  <thead class="bg-gray-50">
                    <tr>
                      <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-16">ID</th>
                      <th scope="col" (click)="toggleSort()" class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors select-none group">
                        <div class="flex items-center space-x-1">
                          <span>Tên Đơn Vị</span>
                          <span class="text-gray-400 group-hover:text-blue-600 transition-colors">
                            @if (sortOrder() === 'asc') {
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                                </svg>
                            } @else {
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h5m4 0l4 4m0 0l4-4m-4 4V3" />
                                </svg>
                            }
                          </span>
                        </div>
                      </th>
                      <th scope="col" class="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Loại Hình</th>
                    </tr>
                  </thead>
                  <tbody class="bg-white divide-y divide-gray-200">
                    @for (commune of filteredCommunes(); track commune.id) {
                      <tr class="hover:bg-blue-50 transition-colors">
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {{ commune.id }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {{ commune.name }}
                        </td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                            {{ commune.type === 'Phường' ? 'bg-blue-100 text-blue-800' : 
                               commune.type === 'Thị trấn' ? 'bg-purple-100 text-purple-800' : 
                               'bg-green-100 text-green-800' }}">
                            {{ commune.type }}
                          </span>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
             </div>
           }
        </div>
        
        <div class="p-4 border-t border-gray-200 bg-gray-50 text-xs text-gray-400 text-center rounded-b-lg">
           Dữ liệu mô phỏng phục vụ mục đích trình diễn công nghệ.
        </div>
      }
      
      <!-- Info Modal -->
      @if (showInfoModal()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity" (click)="showInfoModal.set(false)">
          <div class="bg-white rounded-lg shadow-xl w-full max-w-2xl overflow-hidden animate-[fadeIn_0.2s_ease-out]" (click)="$event.stopPropagation()">
            <div class="bg-blue-800 text-white px-6 py-4 flex justify-between items-center">
              <h3 class="text-xl font-bold flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Thông tin mở rộng: {{ unit()?.newName }}
              </h3>
              <button (click)="showInfoModal.set(false)" class="text-blue-200 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div class="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
               @if (unit()?.intro) {
                  <p class="text-lg text-gray-800 font-medium mb-4 italic leading-relaxed">{{ unit()?.intro }}</p>
               }
            
               <!-- History Section -->
               <section>
                  <h4 class="text-lg font-bold text-blue-800 border-b border-blue-100 pb-2 mb-3 flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    1. Lịch sử hình thành & Sáp nhập
                  </h4>
                  <div class="text-gray-700 leading-relaxed text-justify space-y-2">
                     @if (unit()?.history) {
                       <p>{{ unit()?.history }}</p>
                     } @else {
                       <p>Đơn vị hành chính <strong>{{ unit()?.newName }}</strong> được thành lập dựa trên Nghị quyết của Quốc hội. Đây là sự sáp nhập từ các địa phương cũ: <span class="font-semibold">{{ unit()?.oldName }}</span>.</p>
                     }
                  </div>
               </section>
  
               <!-- Geography Section -->
               <section>
                  <h4 class="text-lg font-bold text-blue-800 border-b border-blue-100 pb-2 mb-3 flex items-center gap-2">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>
                    2. Đặc điểm địa lý & Kinh tế
                  </h4>
                  
                  <div class="text-gray-700 leading-relaxed">
                     <p class="mb-3">
                        Tổng diện tích: <strong>{{ unit()?.area | number }} km²</strong> - Dân số: <strong>{{ unit()?.population | number }} người</strong>.
                     </p>
                     
                     @if (unit()?.geography) {
                       <p class="bg-blue-50 p-4 rounded-lg border border-blue-100">{{ unit()?.geography }}</p>
                     } @else {
                       <ul class="list-none space-y-2 bg-blue-50 p-4 rounded-lg">
                          <li class="flex items-start gap-2">
                            <svg class="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                            <span>Thông tin địa lý chi tiết đang được cập nhật...</span>
                          </li>
                       </ul>
                     }
                  </div>
               </section>
               
               <div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-md">
                 <div class="flex">
                   <div class="flex-shrink-0">
                     <svg class="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                       <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
                     </svg>
                   </div>
                   <div class="ml-3">
                     <p class="text-sm text-yellow-800">
                       <strong>Lưu ý:</strong> Số liệu trên dựa trên các báo cáo khảo sát sơ bộ và có thể thay đổi trong quá trình thực hiện đề án sáp nhập.
                     </p>
                   </div>
                 </div>
               </div>
            </div>
            
            <div class="bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-200">
              <button (click)="showInfoModal.set(false)" class="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 font-medium shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Đóng
              </button>
            </div>
          </div>
        </div>
      }

      <!-- Map Modal -->
      @if (showMapModal()) {
        <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity" (click)="showMapModal.set(false)">
          <div class="bg-white rounded-lg shadow-xl w-full max-w-4xl overflow-hidden animate-[fadeIn_0.2s_ease-out]" (click)="$event.stopPropagation()">
            <!-- Modal Header -->
            <div class="bg-blue-800 text-white px-6 py-4 flex justify-between items-center">
              <h3 class="text-xl font-bold flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Bản đồ hành chính: {{ unit()?.newName }}
              </h3>
              <button (click)="showMapModal.set(false)" class="text-blue-200 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <!-- Modal Body -->
            <div class="p-0 bg-gray-100 relative h-[60vh] flex items-center justify-center overflow-hidden">
               <!-- Placeholder Map Image -->
               <img 
                 [src]="'https://picsum.photos/seed/' + (unit()?.id || 'map') + '/1200/800?grayscale&blur=1'" 
                 alt="Bản đồ {{ unit()?.newName }}" 
                 class="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
               />
               
               <!-- Overlay Text indicating it's a simulation -->
               <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div class="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg border border-gray-200 text-center max-w-md">
                   <p class="text-blue-900 font-bold text-lg mb-1">MÔ PHỎNG BẢN ĐỒ</p>
                   <p class="text-gray-600 text-sm">
                     Bản đồ địa giới hành chính chính thức đang được Cục Đo đạc, Bản đồ và Thông tin địa lý Việt Nam cập nhật theo Nghị quyết mới.
                   </p>
                 </div>
               </div>

               <!-- Zoom controls simulation -->
               <div class="absolute bottom-4 right-4 flex flex-col gap-2">
                 <button class="w-10 h-10 bg-white rounded shadow text-gray-700 hover:text-blue-600 flex items-center justify-center font-bold text-xl">+</button>
                 <button class="w-10 h-10 bg-white rounded shadow text-gray-700 hover:text-blue-600 flex items-center justify-center font-bold text-xl">-</button>
               </div>
            </div>
            
            <!-- Modal Footer -->
            <div class="bg-gray-50 px-6 py-4 flex justify-between items-center border-t border-gray-200">
              <div class="text-xs text-gray-500 italic">
                Nguồn: Cổng thông tin điện tử Chính phủ (Dữ liệu mẫu)
              </div>
              <button (click)="showMapModal.set(false)" class="px-5 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 font-medium shadow-sm transition-all focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Đóng
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class ProvinceDetailComponent {
  unit = input<AdministrativeUnit | null>(null);
  communes = input<Commune[]>([]);
  loading = input<boolean>(false);

  // Filter signals
  searchName = signal('');
  searchType = signal<CommuneType | 'All'>('All');
  sortOrder = signal<'asc' | 'desc'>('asc');
  
  // Modal state
  showInfoModal = signal(false);
  showMapModal = signal(false);

  filteredCommunes = computed(() => {
    let result = this.communes();
    const name = this.searchName().toLowerCase().trim();
    const type = this.searchType();
    const order = this.sortOrder();

    // Filter by Type
    if (type !== 'All') {
      result = result.filter(c => c.type === type);
    }

    // Filter by Name
    if (name) {
      result = result.filter(c => c.name.toLowerCase().includes(name));
    }

    // Sort by Name
    return [...result].sort((a, b) => {
        const comparison = a.name.localeCompare(b.name, 'vi');
        return order === 'asc' ? comparison : -comparison;
    });
  });

  toggleSort() {
    this.sortOrder.update(o => o === 'asc' ? 'desc' : 'asc');
  }

  resetFilters() {
    this.searchName.set('');
    this.searchType.set('All');
    this.sortOrder.set('asc');
  }
}