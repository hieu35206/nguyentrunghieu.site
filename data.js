/**
 * Nội dung trang nguyentrunghieu.site
 * Bạn chỉ cần sửa trong file này để đổi chữ, link hoặc ảnh trên web.
 */

window.SITE_DATA = {
  profile: {
    brandName: "Nguyễn Trung Hiếu",
    watermark: "Trung Hiếu",
    handle: "@hyieuss",
    domain: "nguyentrunghieu.site",
    email: "hello@nguyentrunghieu.site", // Đổi sang email thật của bạn ở đây
    socials: [
      {
        code: "TT",
        label: "TikTok (@hyieuss)",
        url: "https://www.tiktok.com/@hyieuss",
      },
      {
        code: "FB",
        label: "Facebook (/hyieus)",
        url: "https://www.facebook.com/hyieus",
      },
      {
        code: "GH",
        label: "GitHub (@hieu35206)",
        url: "https://github.com/hieu35206",
      },
    ],
  },

  i18n: {
    vi: {
      meta: {
        homeTitle: "Nguyễn Trung Hiếu (@hyieuss)",
        homeDescription:
          "Trang cá nhân của Nguyễn Trung Hiếu (@hyieuss) — TikTok, Facebook và vài thứ mình đang làm.",
        projectsTitle: "Đang làm gì? — Nguyễn Trung Hiếu (@hyieuss)",
        projectsDescription:
          "Kênh TikTok @hyieuss, nhận collab và mấy thứ Nguyễn Trung Hiếu đang mày mò.",
      },
      nav: {
        about: "Giới thiệu",
        projects: "Đang làm",
        contact: "Liên hệ",
        menuOpen: "Mở menu",
        menuClose: "Đóng menu",
      },
      hero: {
        name: "Nguyễn Trung Hiếu",
        subtitleLine1: "Làm content trên TikTok",
        subtitleLine2: "& vài thứ hay ho khác",
        portraitAlt: "Ảnh của Nguyễn Trung Hiếu",
        links: [
          {
            label: "TikTok @hyieuss (45K+ follow)",
            cta: "Vào kênh",
            url: "https://www.tiktok.com/@hyieuss",
            external: true,
          },
          {
            label: "Facebook chính chủ",
            cta: "Nhắn tin",
            url: "https://www.facebook.com/hyieus",
            external: true,
          },
          {
            label: "Mấy thứ mình đang làm",
            cta: "Xem thêm",
            url: "projects.html",
            external: false,
          },
          {
            label: "GitHub cá nhân",
            cta: "Xem repo",
            url: "https://github.com/hieu35206",
            external: true,
          },
        ],
      },
      about: {
        heading: "Chào, mình là Hiếu",
        tags: [
          "TikTok @hyieuss",
          "Quay clip",
          "Booking / Collab",
          "Mày mò công nghệ",
        ],
        bio: "Mình là Nguyễn Trung Hiếu, trên mạng hay để tên Nguyễn Hiếu hoặc @hyieuss. Hiện mình chơi TikTok là chính, trộm vía được hơn 45K bạn theo dõi với gần 1 triệu tim rồi. Rảnh thì mình hay ra quán làm ly cà phê tối, xem phim, nghịch mấy thứ công nghệ rồi dựng cái web này để gom hết link vào một chỗ cho gọn. Có việc hay muốn giao lưu cứ nhắn thẳng cho mình nhé.",
        cta: "Nhắn cho mình",
      },
      showcase: {
        cardAlt: "Ảnh Nguyễn Trung Hiếu",
        cta: "Xem mấy thứ mình làm",
      },
      projectsPage: {
        heading: "Đang làm gì?",
        overviewLabel: "Nói ngắn gọn",
        resultsLabel: "Vài điểm chính",
        visitCta: "Mở link",
        items: [
          {
            id: "tiktok-hyieuss",
            title: "TikTok @hyieuss",
            subtitle: "Kênh chính trên TikTok",
            year: "Hiện tại",
            role: "Chủ kênh",
            image: "assets/photo-tiktok.jpg",
            imageAlt: "Ảnh selfie của Nguyễn Hiếu",
            overview:
              "Chỗ mình hay đăng mấy clip đời thường, vui vui cho anh em xem giải trí. Không màu mè cầu kỳ, chủ yếu quay đúng tính cách ngoài đời cho thoải mái.",
            results: [
              "Hơn 45K người theo dõi trên @hyieuss",
              "Hơn 936K lượt thích từ mọi người",
              "Mình hay đọc với rep bình luận nên cứ vào nói chuyện thoải mái",
            ],
            url: "https://www.tiktok.com/@hyieuss",
            external: true,
          },
          {
            id: "booking-collab",
            title: "Booking & Collab",
            subtitle: "Hợp tác quay clip / dự án",
            year: "2026",
            role: "Liên hệ trực tiếp",
            image: "assets/photo-showcase.jpg",
            imageAlt: "Ảnh Nguyễn Hiếu trong thang máy",
            overview:
              "Bên bạn có sản phẩm hay kèo nào hợp gu với kênh mình thì cứ nhắn qua Facebook hoặc gửi mail bên dưới. Mình thích làm kiểu tự nhiên, đúng chất chứ không đọc kịch bản cứng nhắc.",
            results: [
              "Nhắn thẳng Facebook fb.com/hyieus cho nhanh",
              "Ưu tiên mấy thứ thật sự hợp với người xem trên kênh",
              "Nhận quay clip ngắn, review nhẹ nhàng hoặc chạy chung mấy dự án vui vui",
            ],
            url: "https://www.facebook.com/hyieus",
            external: true,
          },
          {
            id: "personal-web",
            title: "Góc chill & Web riêng",
            subtitle: "nguyentrunghieu.site",
            year: "2026",
            role: "Tự nghịch cho vui",
            image: "assets/photo-chill.jpg",
            imageAlt: "Góc cà phê tối cùng iPad của Hiếu",
            overview:
              "Tối rảnh hay ra quán làm ly cà phê, mở iPad xem phim rồi tiện tay mày mò làm luôn trang web tên miền riêng này. Sau có làm thêm trò gì mới mình cũng quăng hết lên đây với GitHub.",
            results: [
              "Gom hết TikTok, Facebook, GitHub vào đúng một link",
              "Mở trên điện thoại cho gọn, khỏi phải gửi lẻ từng link",
              "Code để hết trên GitHub @hieu35206",
            ],
            url: "https://github.com/hieu35206",
            external: true,
          },
        ],
      },
      footer: {
        formHeading: "Nhắn cho Hiếu",
        firstNameLabel: "Tên bạn *",
        lastNameLabel: "Facebook / IG (nếu có)",
        emailLabel: "Email *",
        messageLabel: "Lời nhắn",
        messagePlaceholder: "VD: Hiếu ơi mình muốn trao đổi công việc...",
        sendBtn: "Gửi tin nhắn",
        formToast: "Đang mở hộp thư với tin nhắn bạn vừa viết...",
        copiedToast: "Đã copy email rồi nhé",
        colLinks: "Trên trang",
        colSocial: "Mạng xã hội",
        colInfo: "Linh tinh",
        copyEmailLabel: "Copy Email",
        switchLangLabel: "English",
        copyright: "© 2026 Nguyễn Trung Hiếu (@hyieuss)",
      },
    },

    en: {
      meta: {
        homeTitle: "Nguyễn Trung Hiếu (@hyieuss)",
        homeDescription:
          "Personal site of Nguyễn Trung Hiếu (@hyieuss) — TikTok, Facebook, and stuff I'm up to.",
        projectsTitle: "What I'm Up To — Nguyễn Trung Hiếu (@hyieuss)",
        projectsDescription:
          "TikTok @hyieuss, collabs, and small side projects by Nguyễn Trung Hiếu.",
      },
      nav: {
        about: "About",
        projects: "Stuff",
        contact: "Contact",
        menuOpen: "Open menu",
        menuClose: "Close menu",
      },
      hero: {
        name: "Nguyễn Trung Hiếu",
        subtitleLine1: "Making TikToks &",
        subtitleLine2: "messing with fun stuff",
        portraitAlt: "Photo of Nguyễn Trung Hiếu",
        links: [
          {
            label: "TikTok @hyieuss (45K+ followers)",
            cta: "Watch",
            url: "https://www.tiktok.com/@hyieuss",
            external: true,
          },
          {
            label: "My Facebook",
            cta: "Say hi",
            url: "https://www.facebook.com/hyieus",
            external: true,
          },
          {
            label: "Things I'm working on",
            cta: "See more",
            url: "projects.html",
            external: false,
          },
          {
            label: "My GitHub",
            cta: "Open GitHub",
            url: "https://github.com/hieu35206",
            external: true,
          },
        ],
      },
      about: {
        heading: "Hey, I'm Hiếu",
        tags: [
          "TikTok @hyieuss",
          "Short Videos",
          "Collabs",
          "Tech Tinkering",
        ],
        bio: "I'm Nguyễn Trung Hiếu — mostly going by Nguyễn Hiếu or @hyieuss online. I spend a lot of time posting on TikTok (45K+ followers and close to 1M likes so far). When I'm off camera, I'm usually out for late-night iced coffee, watching shows, or tinkering with small web projects like this site. Drop a message anytime if you want to chat or collab.",
        cta: "Message me",
      },
      showcase: {
        cardAlt: "Photo of Nguyễn Trung Hiếu",
        cta: "See what I'm up to",
      },
      projectsPage: {
        heading: "What I'm up to",
        overviewLabel: "The short version",
        resultsLabel: "Quick notes",
        visitCta: "Open link",
        items: [
          {
            id: "tiktok-hyieuss",
            title: "TikTok @hyieuss",
            subtitle: "Main TikTok account",
            year: "Now",
            role: "Creator",
            image: "assets/photo-tiktok.jpg",
            imageAlt: "Selfie of Nguyễn Hiếu",
            overview:
              "Where I post random, lighthearted clips from daily life. Nothing overly staged — just keeping things fun and chill.",
            results: [
              "45K+ followers over on @hyieuss",
              "936K+ likes from everyone stopping by",
              "I read comments a lot, so feel free to say hi",
            ],
            url: "https://www.tiktok.com/@hyieuss",
            external: true,
          },
          {
            id: "booking-collab",
            title: "Bookings & Collabs",
            subtitle: "Videos & fun tie-ins",
            year: "2026",
            role: "Direct contact",
            image: "assets/photo-showcase.jpg",
            imageAlt: "Elevator selfie of Nguyễn Hiếu",
            overview:
              "Got a product or idea that fits my vibe? Ping me on Facebook or send an email below. I keep collabs natural and real instead of reading stiff scripts.",
            results: [
              "Fastest way to reach me is Facebook (fb.com/hyieus)",
              "Best fit for casual, relatable products my viewers actually like",
              "Open to short videos, honest features, or fun creative collabs",
            ],
            url: "https://www.facebook.com/hyieus",
            external: true,
          },
          {
            id: "personal-web",
            title: "Late-night coffee & this site",
            subtitle: "nguyentrunghieu.site",
            year: "2026",
            role: "Side project",
            image: "assets/photo-chill.jpg",
            imageAlt: "Late-night iced coffee and iPad at a street cafe",
            overview:
              "Built this site while hanging out over late-night iced coffee and shows. Whenever I tinker with something new, I'll drop it here and on GitHub.",
            results: [
              "One clean link for TikTok, Facebook, and GitHub",
              "Fast and easy to open straight from mobile",
              "Everything lives on GitHub @hieu35206",
            ],
            url: "https://github.com/hieu35206",
            external: true,
          },
        ],
      },
      footer: {
        formHeading: "Say hi",
        firstNameLabel: "Your name *",
        lastNameLabel: "Facebook / IG (optional)",
        emailLabel: "Email *",
        messageLabel: "Message",
        messagePlaceholder: "e.g. Hey Hiếu, wanted to reach out about...",
        sendBtn: "Send message",
        formToast: "Opening your mail app with your note...",
        copiedToast: "Email copied",
        colLinks: "Pages",
        colSocial: "Socials",
        colInfo: "More",
        copyEmailLabel: "Copy Email",
        switchLangLabel: "Tiếng Việt",
        copyright: "© 2026 Nguyễn Trung Hiếu (@hyieuss)",
      },
    },
  },
};
