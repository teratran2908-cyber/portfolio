/**
 * HỆ THỐNG DỮ LIỆU 12 BỘ ẢNH – TERA TRẦN (TRẦN HƯƠNG LY)
 * ------------------------------------------------------------------
 * Dễ dàng mở rộng không giới hạn số lượng album và hình ảnh:
 * - Để thêm album mới: sao chép một đối tượng trong mảng ALBUMS, đặt id riêng
 *   và tăng số order.
 * - Để đổi ảnh bìa: cập nhật trường cover.driveId hoặc điền cover.localSrc.
 * - Để thêm video/GIF/Animated WebP vào trong album: thêm phần tử vào mảng media
 *   với type: 'video' | 'gif' | 'animated-webp' | 'image'.
 * - Để dùng ảnh xem trước dạng video khi rê chuột ở thư viện: điền previewVideo.
 *
 * Bố cục hỗ trợ cho từng album (layout):
 * - 'cinematic-full'   : Điện ảnh toàn chiều rộng kết hợp cặp ảnh
 * - 'magazine-spread'  : Trang tạp chí bất đối xứng
 * - 'horizontal-reel'  : Dải cuộn ngang triển lãm (tự xếp dọc trên điện thoại)
 * - 'staggered-gallery': Tường triển lãm sole có độ sâu thị sai
 * - 'diptych-story'    : Cặp đôi tự sự xen kẽ khung hình đơn
 *
 * Giao diện màu từng album (theme):
 * 'nocturne' | 'celadon' | 'pure' | 'fairy' | 'meadow' | 'crimson' |
 * 'vintage' | 'spring' | 'heritage' | 'frost' | 'oriental'
 */

window.TERA_ALBUM_FILTERS = [
  { id: 'tat-ca', label: 'Tất cả' },
  { id: 'thoi-trang', label: 'Thời trang' },
  { id: 'truyen-thong', label: 'Truyền thống' },
  { id: 'nghe-thuat', label: 'Nghệ thuật & Ý niệm' },
  { id: 'chan-dung', label: 'Chân dung & Đời thường' },
  { id: 'le-hoi', label: 'Lễ hội' },
];

window.TERA_ALBUMS = [
  {
    id: 'anh-den-sau-pho',
    order: 1,
    title: 'Ánh Đèn Sau Phố',
    category: 'Phong cách đường phố',
    filterGroup: 'thoi-trang',
    year: '2025',
    theme: 'nocturne',
    layout: 'cinematic-full',
    cardSpan: 'wide',
    cardAspect: 'editorial',
    cardOffset: '',
    excerpt:
      'Thành phố về đêm mang theo những gam màu ánh sáng đầy mê hoặc giữa nhịp sống đô thị.',
    description:
      'Thành phố về đêm mang theo những gam màu ánh sáng đầy mê hoặc. Giữa không gian phố thị lung linh tạo nên những khoảnh khắc vừa trẻ trung, vừa cuốn hút. Một chút dịu dàng, một chút cá tính, lưu giữ vẻ đẹp tự nhiên giữa nhịp sống đô thị.',
    concept:
      'Thời trang đường phố về đêm, trang phục trắng hiện đại, ánh đèn đô thị, hiệu ứng bokeh, phong cách điện ảnh.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '', // Tùy chọn: './assets/video/anh-den-sau-pho.mp4'
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1_xvS0iPLWcqIqkdK3KJI7in2f14SokQL', // IMG_0551.JPG
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Ánh Đèn Sau Phố — Tera Trần',
      objectPosition: '50% 20%',
    },
    media: [
      {
        type: 'image',
        driveId: '1_xvS0iPLWcqIqkdK3KJI7in2f14SokQL',
        caption: 'Ánh đèn đô thị và sắc trắng hiện đại trong khoảnh khắc mở màn.',
        alt: 'Ánh Đèn Sau Phố — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1JKx_bnQJAKlviaE2jXw653fdDm-tyieN',
        caption: 'Nhịp thở đêm phố qua ánh nhìn tự nhiên.',
        alt: 'Ánh Đèn Sau Phố — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1mNexCioyP4zmznMWWAE0KhIJ1inhZABK',
        caption: 'Hiệu ứng bokeh mềm mại ôm lấy đường nét gương mặt.',
        alt: 'Ánh Đèn Sau Phố — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1SEg43ntAV9ZtTMYIvZQ2zfnsL2kq1_o7',
        caption: 'Một chút dịu dàng xen lẫn cá tính giữa lòng phố.',
        alt: 'Ánh Đèn Sau Phố — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1Wk2Q3ylmpAmPiSBIGHH2rT2z3Ms97oEL',
        caption: 'Dư âm ánh sáng sau khi phố xá chậm lại.',
        alt: 'Ánh Đèn Sau Phố — khung hình 5',
      },
    ],
  },
  {
    id: 'mong-co',
    order: 2,
    title: 'Mộng Cổ',
    category: 'Thời trang truyền thống',
    filterGroup: 'truyen-thong',
    year: '2025',
    theme: 'celadon',
    layout: 'magazine-spread',
    cardSpan: 'tall',
    cardAspect: 'portrait',
    cardOffset: 'offset',
    excerpt:
      'Nét xưa còn đọng trên tà áo, chút dịu dàng nằm lại giữa không gian cổ kính.',
    description:
      'Nét xưa còn đọng trên tà áo, chút dịu dàng nằm lại giữa không gian cổ kính. Từng cử chỉ, ánh nhìn và dáng hình gợi lên vẻ đẹp nền nã, thanh tao của trang phục truyền thống Việt Nam.',
    concept: 'Việt phục xanh, quạt giấy, hoa cài tóc, kiến trúc cổ.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1R43kq9Z23aLKaTcnw6AoldBQMKzM9pKb', // SYN02959.jpg
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Mộng Cổ — Tera Trần',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '1R43kq9Z23aLKaTcnw6AoldBQMKzM9pKb',
        caption: 'Sắc xanh cổ phục hòa cùng nhịp tĩnh lặng của kiến trúc xưa.',
        alt: 'Mộng Cổ — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1-C5NzVLRbBxXfYU9r2N5I3yU0iIwe-SM',
        caption: 'Dáng hình nền nã trong từng chuyển động khẽ.',
        alt: 'Mộng Cổ — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1IG8OITrUsuZFAJ3jMPUldnwNCVULFZ_N',
        caption: 'Chiếc quạt giấy điểm xuyết cho ánh nhìn thanh tao.',
        alt: 'Mộng Cổ — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1_5odmJfzbGWn-t2vNqly5GzwV2P5EUK4',
        caption: 'Chút dịu dàng lắng lại nơi hiên gỗ cổ.',
        alt: 'Mộng Cổ — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1gKtVx063YvGwctbytFlh-d91tQBU-oaV',
        caption: 'Nốt trầm thanh lịch khép lại giấc mộng xưa.',
        alt: 'Mộng Cổ — khung hình 5',
      },
    ],
  },
  {
    id: 'giac-mo-trang',
    order: 3,
    title: 'Giấc Mơ Trắng',
    category: 'Váy cưới & Thanh lịch',
    filterGroup: 'thoi-trang',
    year: '2025',
    theme: 'pure',
    layout: 'diptych-story',
    cardSpan: 'third',
    cardAspect: 'portrait',
    cardOffset: '',
    excerpt:
      'Một giấc mơ được dệt bằng nắng, gió và những lớp váy trắng mềm mại.',
    description:
      'Như một giấc mơ được dệt bằng nắng, gió và những lớp váy trắng mềm mại. Giữa khu vườn xanh mát và kiến trúc thanh lịch, vẻ đẹp tinh khôi được thể hiện qua những chuyển động nhẹ nhàng và đầy nữ tính.',
    concept:
      'Váy trắng dài, khu vườn, kiến trúc cổ điển, phong cách thời trang váy cưới thanh lịch.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1C0gK688HZH2u_-2n5yULCO7xuzrwPnY9', // IMG_7713.jpg
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Giấc Mơ Trắng — Tera Trần',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '1C0gK688HZH2u_-2n5yULCO7xuzrwPnY9',
        caption: 'Những lớp vải trắng đón ánh nắng nhẹ giữa khu vườn.',
        alt: 'Giấc Mơ Trắng — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1me1q3pE8pR6M6QaaoAr_Y282ACfl-hld',
        caption: 'Khoảnh khắc tinh khôi bên đường nét kiến trúc cổ điển.',
        alt: 'Giấc Mơ Trắng — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1KVITMFaMQOHoo_ecBFpD8bUcxZe0VPzZ',
        caption: 'Chuyển động thanh thoát và đầy chất nữ tính.',
        alt: 'Giấc Mơ Trắng — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1sn76bNbq0wCdrk21PKTJVrVHgaPAG_OP',
        caption: 'Nắng xuyên qua tán lá, giữ trọn vẻ mềm mại.',
        alt: 'Giấc Mơ Trắng — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1YUPWZ04uOnkUjsqET3guB-qblFygHiI5',
        caption: 'Khung hình khép lại nhẹ tựa hơi thở mùa sớm.',
        alt: 'Giấc Mơ Trắng — khung hình 5',
      },
    ],
  },
  {
    id: 'em-xinh',
    order: 4,
    title: 'Em Xinh',
    category: 'Ý niệm & Cổ tích',
    filterGroup: 'nghe-thuat',
    year: '2025',
    theme: 'fairy',
    layout: 'staggered-gallery',
    cardSpan: 'third',
    cardAspect: 'portrait',
    cardOffset: 'offset-sm',
    excerpt:
      'Nàng thơ bước ra từ miền cổ tích giữa sắc xanh dịu nhẹ và đóa hoa trắng khổng lồ.',
    description:
      'Giữa khu vườn xanh, một nàng thơ khẽ bước ra từ miền cổ tích. Sắc xanh dịu nhẹ hòa cùng những đóa hoa trắng khổng lồ, tạo nên một thế giới mộng mơ, trong trẻo và đầy chất thơ.',
    concept:
      'Váy xanh pastel, hoa trắng khổng lồ, khu vườn, phong cách cổ tích mộng mơ.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1MPRzK72f1qzgEhLiQ2KmV-E-saUTzaiK', // IMG_7037.JPG
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Em Xinh — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1MPRzK72f1qzgEhLiQ2KmV-E-saUTzaiK',
        caption: 'Sắc xanh dịu nhẹ giữa những đóa hoa trắng khổng lồ.',
        alt: 'Em Xinh — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1B6A7jNYSTzxoJyWmw5wIfehCc8Cf2qiM',
        caption: 'Vẻ trong trẻo như trang mở đầu của một truyện cổ.',
        alt: 'Em Xinh — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1Qh7MMuKXaR3SMR6QJyjC0xgh-efEbjey',
        caption: 'Ánh sáng nhẹ phủ lên từng cánh hoa.',
        alt: 'Em Xinh — khung hình 3',
      },
      {
        type: 'image',
        driveId: '17b_NnDwm-sntXhuSiDUVD1NzO7fahwJl',
        caption: 'Nét mộng mơ tự nhiên không cần phô trương.',
        alt: 'Em Xinh — khung hình 4',
      },
      {
        type: 'image',
        driveId: '14r8la8RO0N89ImyqG64sTk0rDjiCWqV2',
        caption: 'Vệt nắng khẽ chạm cuối buổi chiều trong vườn.',
        alt: 'Em Xinh — khung hình 5',
      },
    ],
  },
  {
    id: 'ngay-em',
    order: 5,
    title: 'Ngày Êm',
    category: 'Đời thường & Chân dung',
    filterGroup: 'chan-dung',
    year: '2025',
    theme: 'meadow',
    layout: 'horizontal-reel',
    cardSpan: 'third',
    cardAspect: 'portrait',
    cardOffset: '',
    excerpt:
      'Chỉ cần nắng nhẹ, thảm cỏ xanh và một chút bình yên như trang nhật ký tuổi trẻ.',
    description:
      'Một ngày chẳng cần điều gì đặc biệt, chỉ cần nắng nhẹ, thảm cỏ xanh và một chút bình yên. Những khoảnh khắc hồn nhiên, đáng yêu được lưu lại như một trang nhật ký nhỏ của tuổi trẻ.',
    concept:
      'Dã ngoại ngoài trời, váy trắng, gấu bông, thiên nhiên và ánh sáng tự nhiên.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1cmnHd6yb0bM9ccW7EJO01rzzhz7Iomnm', // tera (375 of 377).PNG
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Ngày Êm — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1cmnHd6yb0bM9ccW7EJO01rzzhz7Iomnm',
        caption: 'Một buổi chiều nắng êm trên thảm cỏ xanh.',
        alt: 'Ngày Êm — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1K8LLSZT8HV6YFHnBY1F0kOJ2R_4kALDS',
        caption: 'Ánh cười hồn nhiên lưu giữ như trang nhật ký.',
        alt: 'Ngày Êm — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1omX7L2CApqwebhj7W9DpYpKHZTPH7RTy',
        caption: 'Khoảnh khắc bình yên cùng ánh sáng tự nhiên.',
        alt: 'Ngày Êm — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1jJ0HMZQpfRSMF07tM17-0yW75HSb7E2L',
        caption: 'Sự trong trẻo của những điều nhỏ bé.',
        alt: 'Ngày Êm — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1tcsD1DGMfwklv1xn2J846v6iB5FZtvLL',
        caption: 'Nốt lặng ấm áp khép lại ngày xanh.',
        alt: 'Ngày Êm — khung hình 5',
      },
    ],
  },
  {
    id: 'giang-sinh-do',
    order: 6,
    title: 'Giáng Sinh Đỏ',
    category: 'Lễ hội Giáng sinh',
    filterGroup: 'le-hoi',
    year: '2025',
    theme: 'crimson',
    layout: 'magazine-spread',
    cardSpan: 'half',
    cardAspect: 'editorial',
    cardOffset: '',
    excerpt:
      'Mùa đông được gói ghém trong sắc đỏ ấm áp, những món quà nhỏ và ánh nhìn tinh nghịch.',
    description:
      'Mùa đông được gói ghém trong sắc đỏ, những món quà nhỏ và chút ngọt ngào của mùa lễ hội. Không gian ấm áp cùng ánh nhìn tinh nghịch tạo nên những khung hình mang đậm tinh thần Giáng sinh.',
    concept: 'Không gian Giáng sinh đỏ, áo len lông trắng, gấu bông, ánh sáng ấm.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1XQHLWhOXyh4O_U89lBijQbXUKUrD1t2g', // IMG_0854.JPG
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Giáng Sinh Đỏ — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1XQHLWhOXyh4O_U89lBijQbXUKUrD1t2g',
        caption: 'Sắc đỏ nồng ấm đặc trưng của mùa lễ hội cuối năm.',
        alt: 'Giáng Sinh Đỏ — khung hình 1',
      },
      {
        type: 'image',
        driveId: '19c8Wa6y7rkmTKq-GyFtDfybJkvjHQdvq',
        caption: 'Không khí Giáng sinh dịu ngọt dưới ánh đèn vàng.',
        alt: 'Giáng Sinh Đỏ — khung hình 2',
      },
      {
        type: 'image',
        driveId: '14OyJgi1O54zqPOqMmvLLR478GtwSQv_w',
        caption: 'Sự tương phản giữa lớp len trắng mềm và sắc đỏ trầm.',
        alt: 'Giáng Sinh Đỏ — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1-2-K8t2k1oWmkjWjiN-03a5zOUDoMFPD',
        caption: 'Ánh nhìn tinh nghịch giữa những hộp quà nhỏ.',
        alt: 'Giáng Sinh Đỏ — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1_dvmSz-P9JUSX32Y14ZfGvKVHOK045x8',
        caption: 'Dư vị ấm áp đọng lại sau khung hình lễ hội.',
        alt: 'Giáng Sinh Đỏ — khung hình 5',
      },
    ],
  },
  {
    id: 'hong-nhan-giua-thac-ngan',
    order: 7,
    title: 'Hồng Nhan Giữa Thác Ngàn',
    category: 'Thời trang nghệ thuật',
    filterGroup: 'nghe-thuat',
    year: '2025',
    theme: 'crimson',
    layout: 'cinematic-full',
    cardSpan: 'half',
    cardAspect: 'editorial',
    cardOffset: 'offset',
    excerpt:
      'Sắc đỏ nổi bật giữa dòng thác trắng — mạnh mẽ, bí ẩn và đầy tính nghệ thuật.',
    description:
      'Sắc đỏ nổi bật giữa dòng thác trắng, một vẻ đẹp mạnh mẽ, bí ẩn và đầy cuốn hút. Sự tương phản giữa trang phục cầu kỳ và thiên nhiên hùng vĩ tạo nên những khung hình giàu tính nghệ thuật.',
    concept:
      'Trang phục đỏ đen cách điệu, quạt giấy, thác nước, phong cách thời trang giả tưởng.',
    dateLabel: 'Đang cập nhật',
    location: 'Đang cập nhật',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1IVcVwT-i-mG7IX_8kgr0eme3F5fKSav6', // LVT_8359.jpg
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Hồng Nhan Giữa Thác Ngàn — Tera Trần',
      objectPosition: '50% 25%',
    },
    media: [
      {
        type: 'image',
        driveId: '1IVcVwT-i-mG7IX_8kgr0eme3F5fKSav6',
        caption: 'Vẻ kiêu hãnh trong sắc đỏ rực giữa dòng thác trắng.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1Mous-1qiCRgoVrW7jWYgFp9iJfxQUZOi',
        caption: 'Đối lập mạnh mẽ giữa thiên nhiên hùng vĩ và đường nét trang phục.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1uHKi9pEKvfz4Rn4s_kJnndOqhg-Qq5yy',
        caption: 'Cử chỉ uyển chuyển cùng chiếc quạt giấy đầy mê hoặc.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1J0D7IZlJAWHpCtWf066j7mA2H7izrV_R',
        caption: 'Thần thái sắc lạnh và chiều sâu điện ảnh.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 4',
      },
      {
        type: 'image',
        driveId: '18ERqlGjQ0De8SdWN5mtEqLduYloD_Kc_',
        caption: 'Khoảnh khắc giao thoa giữa huyền thoại và thời trang.',
        alt: 'Hồng Nhan Giữa Thác Ngàn — khung hình 5',
      },
    ],
  },
  {
    id: 'buom-dem',
    order: 8,
    title: 'Bướm Đêm',
    category: 'Cổ điển & Mỹ thuật',
    filterGroup: 'nghe-thuat',
    year: '2025',
    theme: 'vintage',
    layout: 'diptych-story',
    cardSpan: 'tall',
    cardAspect: 'portrait',
    cardOffset: '',
    excerpt:
      'Vẻ đẹp cổ điển trong ánh vàng nến dịu nhẹ như một thước phim cũ còn vương mộng mơ.',
    description:
      'Trong ánh vàng dịu nhẹ, vẻ đẹp cổ điển hiện lên như một thước phim cũ còn vương chút mộng mơ. Những chi tiết ren, ánh nến và sắc champagne hòa quyện, tạo nên không gian vừa lãng mạn vừa huyền ảo.',
    concept:
      'Trang phục sắc champagne, ren, phụ kiện cổ điển, nến và ánh sáng vàng ấm.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '14btH8bs_RqD7duXeAqkhN7o6X1hLWHXB', // Untitled-1-copy-4.jpg
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Bướm Đêm — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '14btH8bs_RqD7duXeAqkhN7o6X1hLWHXB',
        caption: 'Ánh nến và sắc champagne tạo nên khí chất cổ điển.',
        alt: 'Bướm Đêm — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1epgOHsIwvLU_-oYR5RVYOC11VZ0UMM3P',
        caption: 'Chất liệu ren mảnh trong vùng sáng trầm ấm.',
        alt: 'Bướm Đêm — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1G-MPQgh6p3fbNvvhqvO020SJ8B2ZCwzh',
        caption: 'Ánh nhìn mơ màng tựa một khung hình phim cũ.',
        alt: 'Bướm Đêm — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1d962JKkfOPzWRKovAuoY8vBF6OWc8q4K',
        caption: 'Sự lãng mạn pha chút huyền ảo của màn đêm.',
        alt: 'Bướm Đêm — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1FJgyCO5bQNG05leuMzmb4SQOt78_0-SB',
        caption: 'Vẻ đẹp lắng đọng trong ánh vàng nhẹ.',
        alt: 'Bướm Đêm — khung hình 5',
      },
    ],
  },
  {
    id: 'ngay-xuan',
    order: 9,
    title: 'Ngày Xuân',
    category: 'Áo dài',
    filterGroup: 'truyen-thong',
    year: '2025',
    theme: 'spring',
    layout: 'staggered-gallery',
    cardSpan: 'wide',
    cardAspect: 'editorial',
    cardOffset: 'offset-sm',
    excerpt:
      'Tà áo hồng khẽ chạm mùa xanh, giữ lại chút dịu dàng của một thời thanh xuân.',
    description:
      'Tà áo hồng khẽ chạm mùa xanh, giữ lại chút dịu dàng của một thời thanh xuân. Giữa bóng cây và sắc lá, vẻ đẹp truyền thống được kể lại bằng một góc nhìn trẻ trung, trong trẻo và đầy nữ tính.',
    concept:
      'Áo dài hồng pastel, tóc tết dài, cây cổ thụ và không gian thiên nhiên.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1_5GdeKuOIaWN4qefPr7M-q0RI6aVg3IJ', // DSCF5683.JPG
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Ngày Xuân — Tera Trần',
      objectPosition: '50% 20%',
    },
    media: [
      {
        type: 'image',
        driveId: '1_5GdeKuOIaWN4qefPr7M-q0RI6aVg3IJ',
        caption: 'Áo dài hồng pastel nổi bật giữa bóng cây xanh mát.',
        alt: 'Ngày Xuân — khung hình 1',
      },
      {
        type: 'image',
        driveId: '13SGtgJZGQGxdltI1JL3IDJPZHhKyio7_',
        caption: 'Góc nhìn trẻ trung dành cho nét đẹp truyền thống.',
        alt: 'Ngày Xuân — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1ICsn8WhCIJaVuboyj1YsKGd9ayNW0jFH',
        caption: 'Dịu dàng theo từng nhịp gió dưới tán cổ thụ.',
        alt: 'Ngày Xuân — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1YpVn40OAId9Tjab1-QIsa-05DZuqeHU5',
        caption: 'Dáng hình trong trẻo của tuổi thanh xuân.',
        alt: 'Ngày Xuân — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1xrnQt4_wHz7BGlRdIb8VJtwv-iQV6_I6',
        caption: 'Sắc xuân còn vương lại trên từng nếp áo.',
        alt: 'Ngày Xuân — khung hình 5',
      },
    ],
  },
  {
    id: 'dau-xua-pho-hoi',
    order: 10,
    title: 'Dấu Xưa Phố Hội',
    category: 'Văn hóa truyền thống',
    filterGroup: 'truyen-thong',
    year: '2025',
    theme: 'heritage',
    layout: 'horizontal-reel',
    cardSpan: 'third',
    cardAspect: 'portrait',
    cardOffset: '',
    excerpt:
      'Những tà áo, sắc ô đỏ và khoảnh khắc giao thoa giữa văn hóa cùng đời sống hiện đại.',
    description:
      'Giữa dòng người và sắc màu lễ hội, vẻ đẹp truyền thống hiện lên trong một nhịp sống rất đỗi thân quen. Những tà áo, sắc ô và khoảnh khắc giao thoa giữa văn hóa cùng đời sống hiện đại tạo nên một bức tranh đầy sức sống.',
    concept:
      'Trang phục truyền thống Việt Nam, hoạt động diễu hành, đường phố và ô đỏ.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '124h7a5YaAaIiOeVQ41tCNcccYzh8Zbgi', // KYO00103.JPG
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Dấu Xưa Phố Hội — Tera Trần',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '124h7a5YaAaIiOeVQ41tCNcccYzh8Zbgi',
        caption: 'Sắc ô đỏ điểm sáng giữa không gian lễ hội truyền thống.',
        alt: 'Dấu Xưa Phố Hội — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1ZM-DY4yytFsTLIdjvXPvEmIXNMHh7KrJ',
        caption: 'Nhịp sống hiện đại hòa quyện cùng bản sắc Việt.',
        alt: 'Dấu Xưa Phố Hội — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1sm1eLwgwJiR5SkclmuvRwdjJeJVKBE85',
        caption: 'Màu sắc rực rỡ trong khoảnh khắc xuống phố.',
        alt: 'Dấu Xưa Phố Hội — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1iIDDECqUyRwFX9tVjWWrogSeBc5njvCb',
        caption: 'Nét duyên truyền thống giữa dòng người tấp nập.',
        alt: 'Dấu Xưa Phố Hội — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1-w1VE63SV4EQUqSYqaqiUVp37lb5uHz2',
        caption: 'Dấu ấn phố hội còn đọng lại qua từng bước chân.',
        alt: 'Dấu Xưa Phố Hội — khung hình 5',
      },
    ],
  },
  {
    id: 'tho-noel',
    order: 11,
    title: 'Thỏ Noel',
    category: 'Mùa đông & Dễ thương',
    filterGroup: 'le-hoi',
    year: '2025',
    theme: 'frost',
    layout: 'staggered-gallery',
    cardSpan: 'third',
    cardAspect: 'portrait',
    cardOffset: 'offset-sm',
    excerpt:
      'Một mùa đông mềm mại và ngọt ngào như một món quà nhỏ giữa mùa lễ hội.',
    description:
      'Một mùa đông mềm mại, nơi những điều đáng yêu trở thành kỷ niệm đẹp. Sắc trắng của lớp lông ấm áp, những món đồ trang trí và không khí lễ hội mang đến cảm giác ngọt ngào như một món quà nhỏ giữa mùa đông.',
    concept: 'Mũ lông trắng, trang phục mùa đông, gấu bông, bối cảnh Giáng sinh.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      driveId: '1k-cszN2ShXyEpFn2ugb8Q32cq8a7TGmF', // chị ly (259 of 465).JPG
      localSrc: '',
      alt: 'Ảnh bìa bộ ảnh Thỏ Noel — Tera Trần',
      objectPosition: '50% 24%',
    },
    media: [
      {
        type: 'image',
        driveId: '1k-cszN2ShXyEpFn2ugb8Q32cq8a7TGmF',
        caption: 'Sắc trắng ấm áp hòa cùng không khí Giáng sinh ngọt ngào.',
        alt: 'Thỏ Noel — khung hình 1',
      },
      {
        type: 'image',
        driveId: '1yUo1b2DABpbeQHOxVl8r8NrQZXO_0E1C',
        caption: 'Nét đáng yêu tự nhiên dưới ánh đèn lễ hội.',
        alt: 'Thỏ Noel — khung hình 2',
      },
      {
        type: 'image',
        driveId: '1dFLU3UxZPnwzHdCFQvBYbI8GKFLGk1kZ',
        caption: 'Lớp lông mềm mại gợi cảm giác mùa đông ấm áp.',
        alt: 'Thỏ Noel — khung hình 3',
      },
      {
        type: 'image',
        driveId: '1LKOBrmXcWH1wcJtTJleOlRXHZ7c2-Vje',
        caption: 'Khoảnh khắc hồn nhiên như một món quà nhỏ.',
        alt: 'Thỏ Noel — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1H8lrtGqKi4B9f0TrXQIuC5w2XOslFiyA',
        caption: 'Khung hình lưu giữ dư vị dịu dàng cuối năm.',
        alt: 'Thỏ Noel — khung hình 5',
      },
    ],
  },
  {
    id: 'huyen-anh',
    order: 12,
    title: 'Huyền Ảnh',
    category: 'Cảm hứng Nhật Bản',
    filterGroup: 'nghe-thuat',
    year: '2025',
    theme: 'oriental',
    layout: 'cinematic-full',
    cardSpan: 'third',
    cardAspect: 'portrait',
    cardOffset: '',
    excerpt:
      'Sắc đen trầm mặc, họa tiết Á Đông và vẻ đẹp thanh tao, bí ẩn như thước phim điện ảnh.',
    description:
      'Giữa sắc đen trầm mặc và những họa tiết mang đậm tinh thần Nhật Bản, vẻ đẹp thanh tao, bí ẩn hiện lên như một thước phim điện ảnh. Từng ánh nhìn và chuyển động được đặt trong không gian đậm chất Á Đông, tạo nên sự giao thoa giữa nét truyền thống và cảm hứng nghệ thuật đương đại.',
    concept:
      'Kimono Nhật Bản, họa tiết hoa, tông màu đen – đỏ, phong cách điện ảnh Á Đông.',
    dateLabel: 'Đang cập nhật',
    location: 'Hà Nội, Việt Nam',
    previewVideo: '',
    crew: {
      photographer: 'Đang cập nhật',
      stylist: 'Đang cập nhật',
      makeup: 'Đang cập nhật',
      other: '',
    },
    cover: {
      // Đã đối chiếu trực quan: DSC02586.PNG là ảnh chân dung nghiêng trong bộ Kimono đen
      driveId: '1DbwsyG-Sc42oNQ7_4gaKBUizJ9lyOVsB',
      localSrc: '',
      alt: 'Ảnh chân dung nghiêng trong bộ Kimono đen — bộ ảnh Huyền Ảnh',
      objectPosition: '50% 22%',
    },
    media: [
      {
        type: 'image',
        driveId: '1DbwsyG-Sc42oNQ7_4gaKBUizJ9lyOVsB',
        caption: 'Góc chân dung nghiêng thanh tao trong bộ Kimono đen họa tiết hoa.',
        alt: 'Huyền Ảnh — khung hình 1 (chân dung nghiêng)',
      },
      {
        type: 'image',
        driveId: '1marXHgXI4BDxSKHbRZOUo30Afv7vS2Ox',
        caption: 'Ánh nhìn ngoái lại đầy bí ẩn qua làn khói nhẹ.',
        alt: 'Huyền Ảnh — khung hình 2',
      },
      {
        type: 'image',
        driveId: '15hjS_IcdplTBFHkY66NLJ-rj8Zfm-aSx',
        caption: 'Cận cảnh cảm xúc với sắc thái trầm lắng, điện ảnh.',
        alt: 'Huyền Ảnh — khung hình 3',
      },
      {
        type: 'image',
        driveId: '14mQ2iyyvw9NWx54qKlWCq-62Z1ZHhK9T',
        caption: 'Đường nét sắc sảo hòa cùng tinh thần Á Đông đương đại.',
        alt: 'Huyền Ảnh — khung hình 4',
      },
      {
        type: 'image',
        driveId: '1ottly68R-bdsax1CkyIVkDl1mTqUIW-z',
        caption: 'Tông đen – đỏ khép lại triển lãm đầy chiều sâu.',
        alt: 'Huyền Ảnh — khung hình 5',
      },
    ],
  },
];
