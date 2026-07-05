let courses = [
  {
    id: 1,
    img: "./imgs/Frame 125.svg",
    coursename: "Python — noldan professional darajagacha",
    name: "ST",
    teacher: "Sardor Toshmatov",
    score: "4.9",
    user: "449 000",
    oldprice: "449 000",
    price: "350 000",
    category: "dasturlash",
  },
  {
    id: 2,
    img: "./imgs/Frame 124.svg",
    coursename: "React.js + TypeScript: real loyihalar",
    name: "HN",
    teacher: "Hasanboy Nurmuhammedov",
    score: "4.9",
    user: "449 000",
    oldprice: "449 000",
    price: "229 000",
    category: "dasturlash",
  },
  {
    id: 3,
    img: "./imgs/Frame 126.svg",
    coursename: "UI/UX Design",
    name: "JH",
    teacher: "Jamshid Hasanov",
    score: "4.9",
    user: "449 000",
    oldprice: "449 000",
    price: "350 000",
    category: "dasturlash",
  },
  {
    id: 3,
    img: "./imgs/Frame 126.svg",
    coursename: "UI/UX Design",
    name: "JH",
    teacher: "Jamshid Hasanov",
    score: "4.9",
    user: "449 000",
    oldprice: "449 000",
    price: "350 000",
    category: "dizayn",
  },
];

function Yaratish(data = courses) {
  let cards = document.querySelector(".swiper-wrapper");
  if (!cards) return;
  let card = data.map((e) => {
    return `
     <div class="swiper-slide">
      <div 
        data-aos="zoom-in-up"
        data-aos-duration="1200" class="card delay-[1s] bg-[#111116] max-w-[400px] m-auto rounded-[20px]">
          <div class="card-img">
            <img src="${e.img}" alt="" />
          </div>
          <div class="py-[20px] px-[30px]">
            <h4 class="text-[#fff]">${e.coursename}</h4>
            <div class="name flex gap-[10px] mt-[20px] mb-[20px]">
              <div
                class="w-[25px] h-[25px] flex items-center justify-center rounded-full bg-[#242245] text-[13px] text-[#6C63FF] px-[5px] py-[5px]"
              >
                <h4>${e.name}</h4>
              </div>
              <h5 class="text-[#52525B]">${e.teacher}</h5>
            </div>
            <div class="flex justify-between">
              <div class="text-[#F59E0B]">
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-solid fa-star"> </i>
                <i class="fa-solid fa-star"></i>
                <i class="fa-regular fa-star"></i>
              </div>
              <h4 class="text-[#fff] text-[14px]">${e.score}
                <span class="text-[#52525B]">(${e.user})</span>
              </h4>
            </div>
            <div
              class="flex gap-20px text-[#52525B] text-[14px] mt-[20px] border-b-[1px] border-[#4D4D4D]"
            >
              <div class="flex gap-[5px]">
                <i class="fa-regular fa-clock"></i>
                <h4>32h</h4>
              </div>
              <div class="flex gap-[5px]">
                <i class="fa-solid fa-award"></i>
                <h4>Sertifikat</h4>
              </div>
            </div>
            <div class="flex justify-between mt-[30px]">
              <div class="price flex gap-[15px] items-center">
                <h5 class="text-[#52525B] text-[10px]">${e.oldprice}</h5>
                <div class="flex gap-[5px] items-center">
                  <h4 class="text-[#fff] text-[16px]">${e.price}</h4>
                  <span class="text-[#52525B] text-[10px]">so'm</span>
                </div>
              </div>
              <button
                class="py-[5px] px-[25px] bg-[#1E1D39] rounded-[5px] text-[#6B62FC] text-[14px]"
              >
                Yozilish
              </button>
            </div>
          </div>
    </div>
     </div>
   `;
  });
  cards.innerHTML = card.join("");
}
Yaratish();

function filterdate(category) {
  if (category == "all") {
    Yaratish(courses);
  } else {
    let filtered = courses.filter((item) => item.category == category);
    Yaratish(filtered);
  }
}

function search(value = "") {
  const searchcourses = courses.filter((e) =>
    e.coursename.toLowerCase().includes(value.toLowerCase()),
  );
  Yaratish(searchcourses);
}
let searchInput = document
  .getElementById("search-input")
  ?.addEventListener("input", (e) => {
    search(e.target.value);
  });
