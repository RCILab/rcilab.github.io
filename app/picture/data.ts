export type Photo = {
  src: string;
  width: number;
  height: number;
  id?: string;
  alt?: string;
  caption?: string;
};
export type PictureVideo = { src: string; poster: string; width: number; height: number; title: string };
export type PictureYear = { year: string; photos: Photo[]; videos?: PictureVideo[] };

export const pictureYears: PictureYear[] = [
  {
    year: "2026",
    videos: [
      {
        src: "/pictures/2026/tomato-harvesting-robot-demo.mp4",
        poster: "/pictures/2026/tomato-harvesting-robot-demo.jpg",
        width: 1280,
        height: 720,
        title: "Tomato harvesting robot demonstration in a smart-farm greenhouse",
      },
      {
        src: "/pictures/2026/humanoid-demo-highlights.mp4",
        poster: "/pictures/2026/humanoid-demo-highlights.jpg",
        width: 1280,
        height: 720,
        title: "Humanoid robot demonstration highlights",
      },
    ],
    photos: [
      {
        src: "/pictures/2026/ricra2026-group.jpg",
        width: 1600,
        height: 1200,
        id: "ricra2026",
        alt: "Group photo of RCI Lab members in front of the RICRA 2026 title slide",
        caption: "RICRA 2026 (RCI Internal Conference on Robotics and Automation, 2026.12.30) 단체 사진. 한 해의 연구를 발표하고 토론하는 연구실 자체 학술대회입니다.",
      },
      {
        src: "/pictures/2026/ricra2026-poster-session.jpg",
        width: 1600,
        height: 1200,
        id: "ricra2026-poster-session",
        alt: "RCI Lab members discussing research posters during the RICRA 2026 poster session",
        caption: "RICRA 2026 포스터 세션 (2026.12.30).",
      },
      {
        src: "/pictures/2026/dongkwangwon-donation.jpg",
        width: 1600,
        height: 1010,
        id: "dongkwangwon-donation",
        alt: "RCI Lab members and a Dong Kwang Won staff member with wrapped Christmas gifts in front of Dong Kwang Won",
        caption: "사회복지법인 동광원 후원물품 전달식 (2026.12.24). RCI Lab 일동이 동광원 아동들에게 크리스마스 선물 44개(약 400만 원 상당)를 전달했습니다.",
      },
      {
        src: "/pictures/2026/drama-consultation-credits.png",
        width: 1142,
        height: 674,
        id: "drama-consultation",
        alt: "End credits of the drama 연애박사 listing Prof. Sanghyun Kim and RCI Lab members as advisors",
        caption: "드라마 「연애박사」 자문 참여 및 연구실 로봇 출연. 엔딩 크레딧에 김상현 교수와 강민형·박수환·박다움·조현호의 이름이 소개되었습니다.",
      },
      { src: "/pictures/2026/01.jpg", width: 1280, height: 1711 },
      { src: "/pictures/2026/02.jpg", width: 1280, height: 1107 },
      { src: "/pictures/2026/03.jpg", width: 1280, height: 960 },
      { src: "/pictures/2026/04.jpg", width: 1280, height: 949 },
      { src: "/pictures/2026/05.jpg", width: 1280, height: 960 },
      { src: "/pictures/2026/06.jpg", width: 1600, height: 1200 },
      { src: "/pictures/2026/07.jpg", width: 1600, height: 1200 },
    ],
  },
  {
    year: "2025",
    photos: [
      { src: "/pictures/2025/01.jpg", width: 1280, height: 1916 },
      { src: "/pictures/2025/02.jpg", width: 1280, height: 960 },
      { src: "/pictures/2025/03.jpg", width: 1280, height: 960 },
      { src: "/pictures/2025/04.jpg", width: 1280, height: 1707 },
      { src: "/pictures/2025/05.jpg", width: 1280, height: 961 },
      { src: "/pictures/2025/06.jpg", width: 1280, height: 960 },
      { src: "/pictures/2025/07.jpg", width: 1280, height: 960 },
      { src: "/pictures/2025/08.jpg", width: 1280, height: 652 },
      { src: "/pictures/2025/09.jpg", width: 1280, height: 960 },
      { src: "/pictures/2025/10.jpg", width: 1280, height: 1707 },
      { src: "/pictures/2025/11.jpg", width: 1280, height: 960 },
      { src: "/pictures/2025/12.jpg", width: 1280, height: 960 },
      { src: "/pictures/2025/13.jpg", width: 1280, height: 1007 },
      { src: "/pictures/2025/15.jpg", width: 1280, height: 881 },
      { src: "/pictures/2025/16.jpg", width: 1280, height: 693 },
      { src: "/pictures/2025/17.jpg", width: 1280, height: 1280 },
      { src: "/pictures/2025/18.jpg", width: 1280, height: 804 },
      { src: "/pictures/2025/19.jpg", width: 1280, height: 803 },
      { src: "/pictures/2025/20.jpg", width: 1280, height: 768 },
      { src: "/pictures/2025/21.jpg", width: 1280, height: 1551 },
      { src: "/pictures/2025/22.jpg", width: 1080, height: 1309 },
      { src: "/pictures/2025/23.jpg", width: 1280, height: 923 },
      { src: "/pictures/2025/24.jpg", width: 1256, height: 818 },
      { src: "/pictures/2025/25.jpg", width: 1280, height: 833 },
      { src: "/pictures/2025/26.jpg", width: 1280, height: 1707 },
      { src: "/pictures/2025/27.jpg", width: 1280, height: 864 },
      { src: "/pictures/2025/28.jpg", width: 1280, height: 864 },
      { src: "/pictures/2025/29.jpg", width: 1280, height: 861 },
      { src: "/pictures/2025/30.jpg", width: 1280, height: 861 },
      { src: "/pictures/2025/31.jpg", width: 1280, height: 868 },
    ],
  },
  {
    year: "2024",
    photos: [
      { src: "/pictures/2024/01.jpg", width: 1280, height: 961 },
      { src: "/pictures/2024/02.jpg", width: 1280, height: 960 },
    ],
  },
  {
    year: "2023",
    photos: [
      { src: "/pictures/2023/01.jpg", width: 1280, height: 718 },
    ],
  },
];
