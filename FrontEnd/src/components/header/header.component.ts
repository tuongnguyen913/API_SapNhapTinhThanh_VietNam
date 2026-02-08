import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="bg-blue-900 text-white shadow-lg border-b-4 border-yellow-500">
      <div class="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between">
        <div class="flex items-center space-x-4 mb-4 md:mb-0">
          <div class="bg-white p-2 rounded-full shadow-inner">
            <!-- Simple SVG Emblem Placeholder -->
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-10 h-10 text-red-600">
              <path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-2.625 6c-.54 0-.828.419-.936.634a1.96 1.96 0 00-.189.866c0 .298.059.605.189.866.108.215.395.634.936.634.54 0 .828-.419.936-.634.13-.26.189-.568.189-.866 0-.298-.059-.605-.189-.866-.108-.215-.395-.634-.936-.634zm4.314.634c.108-.215.395-.634.936-.634.54 0 .828.419.936.634.13.26.189.568.189.866 0 .298-.059.605-.189.866-.108.215-.395-.634-.936-.634-.54 0-.828-.419-.936-.634a1.96 1.96 0 00-.189-.866c0-.298.059-.605.189-.866zm2.023 6.828a.75.75 0 10-1.06-1.06 3.75 3.75 0 01-5.304 0 .75.75 0 00-1.06 1.06 5.25 5.25 0 007.424 0z" clip-rule="evenodd" />
            </svg>
          </div>
          <div>
            <h1 class="text-xl md:text-2xl font-bold uppercase tracking-wide">Cổng Tra Cứu Đơn Vị Hành Chính Mới</h1>
            <p class="text-xs md:text-sm text-blue-200 uppercase tracking-wider">Hiệu lực từ 01/07/2025 - Chuyên trang Chính Phủ</p>
          </div>
        </div>
        <div class="text-right hidden md:block">
          <p class="text-sm font-semibold">Hotline Hỗ Trợ</p>
          <p class="text-lg font-bold text-yellow-400">1900-2025</p>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {}