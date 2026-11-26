// ========================================
// 1. 기본 설정
// ========================================

// 현재 선택된 공시 유형
// '' = 전체
let currentType = '';


// DART 공시 유형 이름
const TYPE_NAME = {
    A: '정기공시',
    B: '주요사항보고',
    C: '발행공시',
    D: '지분공시',
    E: '기타공시',
    F: '외부감사',
    G: '펀드공시',
    H: '자산유동화',
    I: '거래소공시',
    J: '공정위공시'
};


// 배지 CSS 클래스
const BADGE = {
    A: 'badge_regular',
    B: 'badge_major',
    I: 'badge_krx'
};


// ========================================
// 2. 오늘 날짜 구하기
// ========================================
// 예: 2026-09-22 → 20260922
// ========================================

function getToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        today.getDate()
    ).padStart(2, '0');


    return `${year}${month}${day}`;
}


// ========================================
// 3. 공시 데이터 불러오기
// ========================================

async function loadDisclosures(page = 1, type = '') {

    const container =
        document.querySelector('.disclosure_list');

    try {

        // ========================================
        // API 주소 만들기
        // ========================================

        const corpCode = '00551920';

        // 2025년부터 조회
        const beginDate = '20250101';

        // 오늘 날짜까지 조회
        const endDate = getToday();


        let apiUrl =
            `/api/dart.php` +
            `?corp_code=${corpCode}` +
            `&bgn_de=${beginDate}` +
            `&end_de=${endDate}` +
            `&page_no=${page}` +
            `&page_count=10`;


        // 전체 탭이 아닐 경우
        // A / B / I 등의 유형 추가
        if (type) {

            apiUrl +=
                `&pblntf_ty=${type}`;

        }


        // ========================================
        // DART 데이터 가져오기
        // ========================================

        const res =
            await fetch(apiUrl);

        const data =
            await res.json();


        // 개발 확인용
        console.log(
            '현재 선택한 타입:',
            type
        );

        console.log(
            '받아온 데이터:',
            data
        );

        console.log(
            '공시 목록:',
            data.list
        );


        // ========================================
        // API 에러 처리
        // ========================================

        if (!res.ok) {

            console.log(
                'API 에러:',
                data
            );


            container.innerHTML = `
                <tr>
                    <td colspan="6">
                        에러가 발생했습니다.
                    </td>
                </tr>
            `;

            return;
        }


        // ========================================
        // 공시가 없을 경우
        // ========================================

        if (
            !data.list ||
            data.list.length === 0
        ) {

            container.innerHTML = `
                <tr>
                    <td colspan="6">
                        해당 기간에 공시가 없습니다.
                    </td>
                </tr>
            `;


            // 페이지네이션 비우기
            document.querySelector(
                '.pagination'
            ).innerHTML = '';


            return;
        }


        // ========================================
        // 공시 목록 만들기
        // ========================================

        const html =
            data.list.map(
                (item, index) => {


                    // -------------------------
                    // 날짜
                    // -------------------------

                    const date =
                        item.rcept_dt;


                    const formatDate =
                        date.substring(0, 4) +
                        '.' +
                        date.substring(4, 6) +
                        '.' +
                        date.substring(6, 8);


                    // -------------------------
                    // 게시글 번호
                    // -------------------------

                    const number =
                        data.total_count -
                        (
                            (data.page_no - 1)
                            * data.page_count
                        ) -
                        index;


                    // -------------------------
                    // 공시 구분
                    // -------------------------

                    const itemType =
                        item.pblntf_ty;


                    const typeName =
                        TYPE_NAME[itemType]
                        || '기타공시';


                    const badgeClass =
                        BADGE[itemType]
                        || 'badge_etc';


                    // -------------------------
                    // DART 원문 주소
                    // -------------------------

                    const url =
                        `https://dart.fss.or.kr/dsaf001/main.do?rcpNo=${item.rcept_no}`;


                    // -------------------------
                    // HTML 출력
                    // -------------------------

                    return `
                        <tr>

                            <td>
                                ${number}
                            </td>


                            <td class="type">

                                <span class="badge ${badgeClass}">
                                    ${typeName}
                                </span>

                            </td>


                            <td class="report">

                                <a
                                    href="${url}"
                                    target="_blank"
                                    rel="noopener"
                                    title="새창으로 열림"
                                >
                                    ${item.report_nm.trim()}
                                </a>

                            </td>


                            <td>
                                ${item.flr_nm}
                            </td>


                            <td class="date">
                                ${formatDate}
                            </td>


                            <td class="origin">

                                <a
                                    href="${url}"
                                    class="btn_origin"
                                    target="_blank"
                                    rel="noopener"
                                    title="DART 원문 새창으로 열림"
                                >

                                    DART

                                    <span aria-hidden="true">
                                        ↗
                                    </span>

                                </a>

                            </td>

                        </tr>
                    `;

                }

            ).join('');


        // ========================================
        // 화면에 출력
        // ========================================

        container.innerHTML =
            html;


        // ========================================
        // 페이지네이션 출력
        // ========================================

        createPagination(
            Number(data.page_no),
            Number(data.total_page)
        );


    } catch (error) {

        // ========================================
        // 예상하지 못한 오류
        // ========================================

        console.error(
            '공시 불러오기 실패:',
            error
        );


        container.innerHTML = `
            <tr>
                <td colspan="6">
                    에러가 발생했습니다.
                </td>
            </tr>
        `;

    }
}



// ========================================
// 4. 페이지 번호 생성
// ========================================

function createPagination(
    currentPage,
    totalPage
) {

    const pagination =
        document.querySelector(
            '.pagination'
        );


    let html = '';


    // ========================================
    // 이전 버튼
    // ========================================

    html += `
        <button
            type="button"
            class="page_btn prev"
            data-page="${currentPage - 1}"
            ${currentPage === 1
                ? 'disabled'
                : ''}
        >
            &lt;
        </button>
    `;


    // ========================================
    // 페이지 번호
    // ========================================

    for (
        let i = 1;
        i <= totalPage;
        i++
    ) {

        html += `
            <button
                type="button"
                class="page_btn ${
                    i === currentPage
                    ? 'active'
                    : ''
                }"
                data-page="${i}"
            >
                ${i}
            </button>
        `;

    }


    // ========================================
    // 다음 버튼
    // ========================================

    html += `
        <button
            type="button"
            class="page_btn next"
            data-page="${currentPage + 1}"
            ${currentPage === totalPage
                ? 'disabled'
                : ''}
        >
            &gt;
        </button>
    `;


    // ========================================
    // 화면 출력
    // ========================================

    pagination.innerHTML =
        html;
}



// ========================================
// 5. 페이지 버튼 클릭
// ========================================

document
    .querySelector('.pagination')
    .addEventListener(
        'click',
        function (e) {


            if (
                e.target.classList.contains(
                    'page_btn'
                )
            ) {

                // disabled 버튼은 실행하지 않음
                if (e.target.disabled) {
                    return;
                }


                const page =
                    Number(
                        e.target.dataset.page
                    );


                // 현재 선택된 탭을 유지하면서
                // 해당 페이지 불러오기
                loadDisclosures(
                    page,
                    currentType
                );

            }

        }
    );



// ========================================
// 6. 분류 탭 버튼 클릭
// ========================================

document
    .querySelector('.disclosure_tab')
    .addEventListener(
        'click',
        function (e) {


            const tab =
                e.target.closest('a');


            if (!tab) {
                return;
            }


            e.preventDefault();


            // ========================================
            // 기존 active 제거
            // ========================================

            document
                .querySelectorAll(
                    '.disclosure_tab a'
                )
                .forEach(
                    function (item) {

                        item.classList.remove(
                            'active'
                        );

                    }
                );


            // ========================================
            // 클릭한 탭 active
            // ========================================

            tab.classList.add(
                'active'
            );


            // ========================================
            // 클릭한 탭의 DART 유형값
            // ========================================

            const type =
                tab.dataset.type;


            // 현재 선택한 유형 저장
            currentType =
                type || '';


            // ========================================
            // 새로운 탭은 항상
            // 1페이지부터 불러오기
            // ========================================

            loadDisclosures(
                1,
                currentType
            );

        }
    );



// ========================================
// 7. 처음 페이지 접속
// ========================================

// 전체 탭 선택
currentType = '';


// 첫 페이지 불러오기
loadDisclosures(1, currentType);