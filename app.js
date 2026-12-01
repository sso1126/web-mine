
// app.js : 애니메이션 영화 보드 기능 / 전소영(26학번)


// 1. 찜 목록 저장 및 불러오기
// 브라우저에 저장된 찜 목록 불러오기
const liked = JSON.parse(localStorage.getItem("liked") || "[]");

// 찜 목록 저장
function saveLiked() {
    localStorage.setItem("liked", JSON.stringify(liked));
}

// 찜한 영화 개수 표시
function updateLikeCount() {
    const likeCount = document.getElementById("likeCount");

    if (likeCount) {
        likeCount.textContent = liked.length;
    }
}


// 2. 영화 배열을 다루는 기본 함수
// 1. average : 영화 배열의 평균 평점 계산
function average(list) {
    if (list.length === 0) return 0;

    let sum = 0;

    for (const m of list) {
        sum += m.rating;
    }

    return sum / list.length;
}


// 2. best : 가장 평점이 높은 영화 찾기
function best(list) {
    if (list.length === 0) return null;

    let top = list[0];

    for (const m of list) {
        if (m.rating > top.rating) {
            top = m;
        }
    }

    return top;
}


// 3. filterByRating : 특정 평점 이상의 영화 찾기
function filterByRating(list, min) {
    return list.filter(m => m.rating >= min);
}


// 4. sortBy : 영화 배열 정렬하기
function sortBy(list, key, desc = false) {
    const copy = [...list];

    copy.sort((a, b) => {
        if (typeof a[key] === "string") {
            return a[key].localeCompare(b[key], "ko");
        }

        return a[key] - b[key];
    });

    if (desc) {
        copy.reverse();
    }

    return copy;
}


// 5. yearsSince : 영화가 개봉한 지 몇 년 지났는지 계산
function yearsSince(dateStr) {
    const releaseYear = new Date(dateStr).getFullYear();

    return new Date().getFullYear() - releaseYear;
}


// 6. posterUrl : TMDB 영화 포스터 주소 만들기
function posterUrl(path, size = "w342") {
    if (!path) return "";

    return "https://image.tmdb.org/t/p/" + size + path;
}


// 3. 영화 검색 기능
// search : 영화 제목에 검색어가 포함된 영화 찾기
function search(list, keyword) {
    return list.filter(m =>
        m.title.toLowerCase().includes(keyword.toLowerCase())
    );
}


// 4. 영화 카드 화면에 출력
function renderCards(list) {

    const board = document.querySelector(".board");

    if (!board) return;

    // 기존 영화 카드 삭제
    board.innerHTML = "";

    // 영화 카드 생성
    for (const m of list) {

        const card = document.createElement("article");

        card.className = "card";

        // 평점이 8점 이상이면 hot 클래스 추가
        if (m.rating >= 8) {
            card.classList.add("hot");
        }

        // 영화 제목 저장
        card.setAttribute("data-title", m.title);


        // 포스터가 있는 경우
        let posterHTML = "";

        if (m.poster) {

            posterHTML = `
                <img
                    class="poster"
                    src="${posterUrl(m.poster, "w342")}"
                    alt="${m.title} 포스터"
                >
            `;

        } else {

            // 포스터가 없는 경우
            card.classList.add("no-poster");

            posterHTML = `
                <div class="poster-fallback">
                    ${m.title}
                </div>
            `;
        }


        // 찜한 영화인지 확인
        const isLiked = liked.includes(m.title);


        // 영화 카드 내용
        card.innerHTML = `
            ${posterHTML}

            <span class="badge">${m.rating}</span>

            <div class="info">

                <h3>${m.title}</h3>

                <p class="year">${m.year}</p>

                <button
                    class="like ${isLiked ? "liked" : ""}"
                    type="button"
                    aria-label="${isLiked ? "찜 취소" : "찜하기"}"
                >
                    ♥
                </button>

            </div>
        `;

        // 보드에 카드 추가
        board.appendChild(card);
    }


    // 영화가 없을 때 안내 문구 표시
    if (list.length === 0) {

        board.classList.add("is-empty");

    } else {

        board.classList.remove("is-empty");
    }


    // 별도의 빈 화면 안내 문구가 있다면 표시
    const emptyMessage = document.querySelector(".state-empty");

    if (emptyMessage) {
        emptyMessage.hidden = list.length !== 0;
    }


    // 영화 개수 표시
    const count = document.querySelector("#count");

    if (count) {
        count.textContent = list.length + "편";
    }

    // 찜 개수 갱신
    updateLikeCount();
}


// 5. 검색 및 정렬 기능
// getView : 검색 → 정렬 → 찜 필터 적용
function getView() {

    // 검색어 가져오기
    const searchInput = document.querySelector("#q");

    const keyword = searchInput
        ? searchInput.value.trim()
        : "";


    // 정렬 기준 가져오기
    const sortSelect = document.querySelector("#sort");

    const key = sortSelect
        ? sortSelect.value
        : "rating";


    // 전체 영화에서 검색
    let result = search(movies, keyword);


    // 찜한 영화만 보기
    const likedOnly = document.querySelector("#likedOnly");

    if (likedOnly && likedOnly.checked) {

        result = result.filter(m => liked.includes(m.title));

    }


    // 정렬 적용
    if (key === "title") {

        // 제목순 : 가나다순
        result = sortBy(result, "title");

    } else if (key === "year") {

        // 개봉 연도순 : 최신순
        result = sortBy(result, "year", true);

    } else {

        // 평점순 : 높은 순
        result = sortBy(result, "rating", true);

    }

    return result;
}


// 6. 화면 새로고침
function refresh() {
    renderCards(getView());
}


// 7. 영화 상세 정보
function openDetail(title) {

    // 선택한 영화 찾기
    const m = movies.find(m => m.title === title);

    if (!m) return;


    // 상세창 가져오기
    const dialog = document.getElementById("detail");

    const detailBody = document.getElementById("detailBody");

    if (!dialog || !detailBody) return;


    // 포스터 표시
    const posterHTML = m.poster
        ? `
            <img
                src="${posterUrl(m.poster, "w342")}"
                alt="${m.title} 포스터"
                class="detail-poster"
            >
        `
        : `<div class="poster-fallback">${m.title}</div>`;


    // 상세 정보 출력
    detailBody.innerHTML = `

        ${posterHTML}

        <h2>${m.title}</h2>

        <p>개봉 연도 : ${m.year}년</p>

        <p>개봉일 : ${m.date}</p>

        <p>평점 : ⭐ ${m.rating}</p>

        <p>개봉한 지 : ${yearsSince(m.date)}년</p>

        <h3>줄거리</h3>

        <p class="overview">
            ${m.overview || "등록된 줄거리가 없습니다."}
        </p>

    `;


    // 상세창 열기
    if (!dialog.open) {
        dialog.showModal();
    }
}


// 8. 이벤트 리스너
// 검색창에 입력하면 화면 갱신
const searchInput = document.querySelector("#q");

if (searchInput) {
    searchInput.addEventListener("input", refresh);
}


// 정렬 기준을 변경하면 화면 갱신
const sortSelect = document.querySelector("#sort");

if (sortSelect) {
    sortSelect.addEventListener("change", refresh);
}


// 찜한 영화만 보기 체크박스
const likedOnly = document.querySelector("#likedOnly");

if (likedOnly) {
    likedOnly.addEventListener("change", refresh);
}


// 영화 카드 클릭 이벤트
const board = document.querySelector(".board");

if (board) {

    board.addEventListener("click", (e) => {

        // 클릭한 영화 카드 찾기
        const card = e.target.closest(".card");

        if (!card) return;


        // 영화 제목 가져오기
        const title = card.getAttribute("data-title");


        // 찜하기 버튼 클릭
        if (e.target.closest(".like")) {

            const i = liked.indexOf(title);


            // 찜하지 않은 영화라면 추가
            if (i === -1) {

                liked.push(title);

            }

            // 이미 찜한 영화라면 삭제
            else {

                liked.splice(i, 1);

            }


            // 찜 목록 저장
            saveLiked();


            // 화면 갱신
            refresh();

            return;
        }


        // 영화 카드를 클릭하면 상세 정보 열기
        openDetail(title);

    });

}


// 9. 상세창 닫기
const dialog = document.getElementById("detail");

const closeButton = document.getElementById("closeDetail");

if (dialog && closeButton) {

    closeButton.addEventListener("click", () => {
        dialog.close();
    });

}



// 10. 처음 화면 실행
console.log("영화 평균 평점:", average(movies).toFixed(2));

console.log("가장 높은 평점의 영화:", best(movies).title);

console.log("8점 이상인 영화:", filterByRating(movies, 8).length + "편");

console.log("첫 번째 영화 개봉 후:", yearsSince(movies[0].date) + "년");


// 처음 화면 출력
refresh();
