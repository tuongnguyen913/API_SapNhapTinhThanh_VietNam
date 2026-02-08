import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { AdministrativeUnit, Commune } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class AdministrativeService {

  // Mock Data: New Provinces (Merged)
  private mockProvinces: AdministrativeUnit[] = [
    {
      id: 1,
      newName: 'Tỉnh Phú Thọ - Vĩnh Phúc',
      oldName: 'Phú Thọ, Vĩnh Phúc',
      type: 'Tỉnh',
      population: 2650000,
      area: 4770,
      intro: 'Đơn vị hành chính mới kết hợp giữa vùng Đất Tổ linh thiêng và thủ phủ công nghiệp Vĩnh Phúc.',
      history: 'Được sáp nhập theo Nghị quyết 123/2024, tỉnh Phú Thọ - Vĩnh Phúc tái hiện mối liên kết lịch sử lâu đời của vùng trung du và đồng bằng Bắc Bộ. Đây là sự hợp nhất chiến lược nhằm kết hợp tiềm năng du lịch văn hóa tâm linh của Phú Thọ với hạ tầng công nghiệp hiện đại của Vĩnh Phúc.',
      geography: 'Nằm ở vị trí chuyển tiếp giữa vùng núi Đông Bắc và đồng bằng sông Hồng. Địa hình đa dạng từ đồi núi thấp, trung du đến đồng bằng phì nhiêu. Có hệ thống sông Hồng và sông Lô chảy qua, tạo điều kiện thuận lợi cho giao thương đường thủy và phát triển nông nghiệp công nghệ cao.'
    },
    {
      id: 2,
      newName: 'Thành phố Sông Hồng (Hà Nội Mở Rộng)',
      oldName: 'Hà Nội, Bắc Ninh, Hưng Yên',
      type: 'Thành phố trực thuộc TW',
      population: 10500000,
      area: 4500,
      intro: 'Siêu đô thị trung tâm của miền Bắc, đầu tàu kinh tế và văn hóa của cả nước.',
      history: 'Thành phố Sông Hồng là bước phát triển đột phá của Thủ đô Hà Nội, mở rộng không gian phát triển sang các tỉnh Bắc Ninh và Hưng Yên. Đây là mô hình "Đô thị trong Đô thị" hiện đại, giải quyết áp lực dân số nội đô và tạo động lực tăng trưởng mới cho vùng Thủ đô.',
      geography: 'Nằm trọn trong vùng châu thổ sông Hồng trù phú. Phía Bắc giáp Thái Nguyên, phía Đông giáp Hải Dương, phía Nam giáp Hà Nam Ninh. Địa hình bằng phẳng, mạng lưới sông ngòi dày đặc với sông Hồng là trục cảnh quan trung tâm.'
    },
    {
      id: 3,
      newName: 'Tỉnh Hà Nam Ninh',
      oldName: 'Hà Nam, Nam Định, Ninh Bình',
      type: 'Tỉnh',
      population: 4200000,
      area: 3900,
      intro: 'Tái lập đơn vị hành chính lịch sử Hà Nam Ninh với vị thế là cửa ngõ phía Nam đồng bằng sông Hồng.',
      history: 'Sự tái lập tỉnh Hà Nam Ninh (trước đây tồn tại 1975-1991) nhằm tập trung nguồn lực phát triển vùng nam đồng bằng sông Hồng. Tỉnh mới thừa hưởng di sản văn hóa Tràng An (Ninh Bình), truyền thống hiếu học Nam Định và hạ tầng y tế - giáo dục phát triển của Hà Nam.',
      geography: 'Địa hình chủ yếu là đồng bằng thấp trũng và vùng núi đá vôi ngập nước phía Tây Nam. Có bờ biển dài ở phía Đông Nam (Nghĩa Hưng, Hải Hậu, Giao Thủy) thuận lợi phát triển kinh tế biển và du lịch sinh thái.'
    },
    {
      id: 4,
      newName: 'Đặc khu kinh tế Vân Đồn - Hải Phòng',
      oldName: 'Hải Phòng, Quảng Ninh',
      type: 'Đặc khu kinh tế',
      population: 3500000,
      area: 7600,
      intro: 'Trung tâm kinh tế biển, logistics và du lịch quốc tế hàng đầu khu vực.',
      history: 'Thành lập trên cơ sở hợp nhất thành phố cảng Hải Phòng và tỉnh Quảng Ninh. Đây là Đặc khu kinh tế ven biển đầu tiên với cơ chế đặc thù vượt trội, nhằm cạnh tranh với các trung tâm logistics và du lịch trong khu vực Đông Nam Á.',
      geography: 'Sở hữu vị trí chiến lược ven biển Vịnh Bắc Bộ, bao gồm quần thể di sản thiên nhiên thế giới Vịnh Hạ Long - Quần đảo Cát Bà. Địa hình phức tạp với nhiều đảo, vũng vịnh nước sâu (Cảng Lạch Huyện, Cái Lân) thuận lợi cho cảng biển nước sâu.'
    },
    {
      id: 5,
      newName: 'Tỉnh Bắc Thái Tuyên',
      oldName: 'Bắc Kạn, Thái Nguyên, Tuyên Quang',
      type: 'Tỉnh',
      population: 2800000,
      area: 14000,
      intro: 'Vùng căn cứ địa cách mạng, trung tâm công nghiệp luyện kim và du lịch lịch sử.',
      history: 'Hợp nhất ba tỉnh chiến khu xưa (Việt Bắc), Bắc Thái Tuyên hướng tới việc quy hoạch lại vùng nguyên liệu rừng và khoáng sản, đồng thời phát triển du lịch lịch sử về nguồn ATK.',
      geography: 'Địa hình đồi núi cao, bị chia cắt mạnh. Khí hậu mát mẻ, nhiều rừng nguyên sinh và tài nguyên khoáng sản (than, sắt, thiếc). Là lá chắn xanh và vùng sinh thái quan trọng phía Bắc thủ đô.'
    },
    {
      id: 6,
      newName: 'Thành phố Huế - Đà Nẵng',
      oldName: 'Thừa Thiên Huế, Đà Nẵng',
      type: 'Thành phố trực thuộc TW',
      population: 2500000,
      area: 6300,
      intro: 'Đô thị di sản và biển miền Trung, kết nối hai cực tăng trưởng Huế và Đà Nẵng.',
      history: 'Việc sáp nhập Thừa Thiên Huế và Đà Nẵng xóa bỏ ranh giới địa lý đèo Hải Vân, tạo nên một quần thể đô thị du lịch - dịch vụ - giáo dục đẳng cấp quốc tế. Kết hợp sự trầm mặc cổ kính của Cố đô với sự năng động hiện đại của thành phố biển.',
      geography: 'Trải dài dọc duyên hải miền Trung, lưng tựa dãy Trường Sơn, mặt hướng biển Đông. Có đèo Hải Vân hùng vĩ và hệ thống đầm phá Tam Giang - Cầu Hai lớn nhất Đông Nam Á.'
    }
  ];

  // Mock Data: Communes (Flattened hierarchy)
  private mockCommunes: Commune[] = [
    // 1. Phu Tho - Vinh Phuc
    { id: 101, name: 'Nông Trang', type: 'Phường', belongToUnitId: 1 },
    { id: 102, name: 'Võ Miếu', type: 'Xã', belongToUnitId: 1 },
    { id: 103, name: 'Việt Trì', type: 'Phường', belongToUnitId: 1 },
    { id: 104, name: 'Tam Đảo', type: 'Thị trấn', belongToUnitId: 1 },
    { id: 105, name: 'Vĩnh Yên', type: 'Phường', belongToUnitId: 1 },
    { id: 106, name: 'Phúc Yên', type: 'Phường', belongToUnitId: 1 },
    { id: 107, name: 'Lâm Thao', type: 'Thị trấn', belongToUnitId: 1 },
    // 2. Hanoi Extended
    { id: 201, name: 'Hoàn Kiếm', type: 'Phường', belongToUnitId: 2 },
    { id: 202, name: 'Từ Sơn', type: 'Phường', belongToUnitId: 2 },
    { id: 203, name: 'Văn Giang', type: 'Thị trấn', belongToUnitId: 2 },
    { id: 204, name: 'Bát Tràng', type: 'Xã', belongToUnitId: 2 },
    { id: 205, name: 'Đống Đa', type: 'Phường', belongToUnitId: 2 },
    // 3. Ha Nam Ninh
    { id: 301, name: 'Phủ Lý', type: 'Phường', belongToUnitId: 3 },
    { id: 302, name: 'Tam Điệp', type: 'Phường', belongToUnitId: 3 },
    { id: 303, name: 'Hải Hậu', type: 'Thị trấn', belongToUnitId: 3 },
    // 4. Van Don - Hai Phong
    { id: 401, name: 'Hồng Bàng', type: 'Phường', belongToUnitId: 4 },
    { id: 402, name: 'Cát Bà', type: 'Thị trấn', belongToUnitId: 4 },
    { id: 403, name: 'Vân Đồn', type: 'Đặc khu', belongToUnitId: 4 } as any,
  ];

  constructor() { }

  getProvinces(): Observable<AdministrativeUnit[]> {
    // Simulate network latency of 800ms
    return of(this.mockProvinces).pipe(delay(800));
  }

  getCommunesByProvince(provinceId: number): Observable<Commune[]> {
    const communes = this.mockCommunes.filter(c => c.belongToUnitId === provinceId);
    // Simulate network latency of 500ms
    return of(communes).pipe(delay(500));
  }
}