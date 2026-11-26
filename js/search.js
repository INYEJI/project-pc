// ========================================
// search.js
// 헤더 전체검색
// ========================================


// ==============================
// 0. 검색패널 창 열기/닫기
// ==============================


// 검색패널 열기
$(document).on('click', '.search', function(e) {

    e.preventDefault();


    $('.result').hide();

    $('.search_brand').show();

    $('.search_term').show();


    $('.search_dim')
        .addClass('search_open');


    $('.search_panel')
        .slideDown('slow');


    // 최근검색어 출력
    renderRecentSearches();

});



// 배경 클릭 → 닫기
$(document).on('click', '.search_dim', function(e) {

    e.preventDefault();


    $('.search_dim')
        .removeClass('search_open');


    $('.search_panel')
        .slideUp(500);

});



// 닫기 버튼
$(document).on('click', '.close_btn', function(e) {

    e.preventDefault();


    $('.search_dim')
        .removeClass('search_open');


    $('.search_panel')
        .slideUp(500);

});



// ==============================
// 1. 전체검색 기본 설정
// ==============================

let allProducts = [];



// 브랜드 이름
const SEARCH_BRAND_NAME = {
    AT: '아토팜 ATOPALM',
    ZR: '제로이드 ZEROID',
    RB: '리얼베리어 REAL BARRIER',
    DB: '더마비 DERMA:B'
};



// 브랜드별 카테고리
const SEARCH_CATEGORY_MAP = {

    // 아토팜
    AT: {
        43: 'BABY',
        48: 'LIFE',
        51: 'KIDS',
        89: 'MATERNITY',
        216: 'MOM'
    },


    // 제로이드
    ZR: {
        307: 'INTENSIVE',
        308: 'SOOTHING',
        309: 'PIMPROVE',
        310: 'ROOTHEAL',
        311: 'DERMANEWAL',
        312: 'SUNCARE',
        313: 'MD',
        347: 'SURGIANGELPLUS'
    },


    // 리얼베리어
    RB: {
        43: 'EXTREME',
        44: 'HYALAQUA',
        45: 'BRIGHTENING',
        46: 'TROUBLE',
        47: 'FIRMING',
        48: 'CLEANSING',
        49: 'SUNCARE',
        50: 'MASK'
    },


    // 더마비
    DB: {
        daily: 'DAILY',
        repair: 'REPAIR',
        ac: 'AC'
    }

};



// ==============================
// 2. 전체 상품 데이터 불러오기
// product-data.js 사용
// ==============================

loadAllProducts()
    .then(function(data) {

        allProducts = data;


        console.log(
            '헤더 전체검색 상품 수:',
            allProducts.length
        );


        console.log(
            '헤더 전체검색 상품:',
            allProducts
        );

    });



// ==============================
// 3. 검색 중
// ==============================

$(document).on(
    'input',
    '#product_name',
    function() {

        const searchWord =
            $(this)
                .val()
                .trim()
                .toLowerCase();


        // ==============================
        // 3-1. 검색어 없음
        // ==============================

        if (searchWord === '') {

            $('.result').hide();

            $('.recent_term').show();

            $('.popularity_term').show();

            $('.search_brand').show();


            // 이전 검색결과 제거
            $('.suggest_term .result_list')
                .empty();


            $('.result_product_list')
                .empty();


            // 결과없음 문구 초기화
            $('.suggest_term .no_result')
                .hide();


            $('.result_product .no_result')
                .hide();


            return;

        }


        // ==============================
        // 3-2. 검색 중 화면
        // ==============================

        $('.recent_term').hide();

        $('.popularity_term').hide();

        $('.search_brand').hide();

        $('.result').show();



        // 띄어쓰기 기준으로 검색어 분리
        const searchWords =
            searchWord.split(/\s+/);



        // ==============================
        // 3-3. 전체 상품 검색
        // ==============================

        let filteredProducts =
            allProducts.filter(
                function(product) {

                    // 상품명
                    const productName =
                        (product.name || '')
                            .toLowerCase();


                    // 브랜드명
                    const brandName =
                        (
                            SEARCH_BRAND_NAME[
                                product.brand
                            ] || ''
                        )
                        .toLowerCase();


                    // 카테고리명
                    const categoryName =
                        (
                            SEARCH_CATEGORY_MAP[
                                product.brand
                            ]?.[product.category] || ''
                        )
                        .toLowerCase();


                    // 검색 대상
                    const searchTarget =
                        productName + ' ' +
                        brandName + ' ' +
                        categoryName;


                    // 입력한 단어가 모두 포함되는지
                    return searchWords.every(
                        function(word) {

                            return searchTarget
                                .includes(word);

                        }
                    );

                }
            );



        // ==============================
        // 3-4. 검색 정확도 점수
        // ==============================

        filteredProducts =
            filteredProducts.map(
                function(product) {

                    const productName =
                        (product.name || '')
                            .toLowerCase();


                    const brandName =
                        (
                            SEARCH_BRAND_NAME[
                                product.brand
                            ] || ''
                        )
                        .toLowerCase();


                    const categoryName =
                        (
                            SEARCH_CATEGORY_MAP[
                                product.brand
                            ]?.[product.category] || ''
                        )
                        .toLowerCase();


                    let score = 0;


                    // 검색어 전체가 상품명에 있으면 +10
                    if (
                        productName.includes(
                            searchWord
                        )
                    ) {

                        score += 10;

                    }


                    // 각각의 검색 단어 점수
                    searchWords.forEach(
                        function(word) {

                            // 상품명
                            if (
                                productName.includes(
                                    word
                                )
                            ) {

                                score += 2;

                            }


                            // 브랜드명
                            if (
                                brandName.includes(
                                    word
                                )
                            ) {

                                score += 1;

                            }


                            // 카테고리
                            if (
                                categoryName.includes(
                                    word
                                )
                            ) {

                                score += 1;

                            }

                        }
                    );


                    return {
                        ...product,
                        searchScore: score
                    };

                }
            );



        // ==============================
        // 3-5. 점수 높은 순 정렬
        // ==============================

        filteredProducts.sort(
            function(a, b) {

                return (
                    b.searchScore -
                    a.searchScore
                );

            }
        );



        // ==============================
        // 3-6. 상위 4개
        // ==============================

        const previewProducts =
            filteredProducts.slice(0, 4);



        // ==============================
        // 3-7. 연관검색어
        // ==============================

        const $suggestList =
            $('.suggest_term .result_list');


        const $suggestNoResult =
            $('.suggest_term .no_result');


        $suggestList.empty();



        // 검색 결과 없음
        if (filteredProducts.length === 0) {

            $suggestList.hide();

            $suggestNoResult.show();


            $suggestNoResult
                .find('.search_word')
                .text(searchWord);

        }


        // 검색 결과 있음
        else {

            $suggestNoResult.hide();

            $suggestList.show();


            previewProducts.forEach(
                function(product) {

                    const highlightedName =
                        highlightSearchWord(
                            product.name,
                            searchWords
                        );


                    $suggestList.append(`
                        <li>
                            <a
                                href="#"
                                class="suggest_word">
                                ${highlightedName}
                            </a>
                        </li>
                    `);

                }
            );

        }



        // ==============================
        // 3-8. 상품 결과
        // ==============================

        const $productList =
            $('.result_product_list');


        const $productNoResult =
            $('.result_product .no_result');


        $productList.empty();



        // 상품 없음
        if (filteredProducts.length === 0) {

            $productList.hide();

            $productNoResult.show();


            $productNoResult
                .find('.search_word')
                .text(searchWord);

        }


        // 상품 있음
        else {

            $productNoResult.hide();

            $productList.show();


            previewProducts.forEach(
                function(product) {

                    const brandName =
                        SEARCH_BRAND_NAME[
                            product.brand
                        ] || '';

                    $productList.append(`
                        <li>
                            <a href="${product.productUrl}">
                                <div class="product_img">
                                    <img
                                        src="${product.image}"
                                        alt="${product.name}"
                                    >
                                </div>

                                <div class="product_info">
                                    <span class="product_brand">
                                        ${brandName}
                                    </span>

                                    <strong>
                                        ${product.name}
                                    </strong>
                                </div>
                            </a>
                        </li>
                    `);

                }
            );

        }

    }
);



// ==============================
// 4. 검색어 강조
// ==============================

function highlightSearchWord(
    text,
    searchWords
) {

    let result = text;


    searchWords.forEach(
        function(word) {

            const regex =
                new RegExp(
                    `(${word})`,
                    'gi'
                );


            result =
                result.replace(
                    regex,
                    '<span class="search_word">$1</span>'
                );

        }
    );


    return result;

}



// ==============================
// 5. 검색 완료
// ==============================

$(document).on(
    'submit',
    '#search_form',
    function(e) {

        e.preventDefault();


        const searchWord =
            $('#product_name')
                .val()
                .trim()
                .toLowerCase();


        // 빈 검색어 저장 안 함
        if (searchWord === '') {

            return;

        }


        // 기존 최근검색어
        let recentSearches =
            JSON.parse(
                localStorage.getItem(
                    'recentSearches'
                )
            ) || [];


        // 중복 제거
        recentSearches =
            recentSearches.filter(
                function(word) {

                    return word !== searchWord;

                }
            );


        // 가장 앞에 추가
        recentSearches.unshift(
            searchWord
        );


        // 최대 6개
        recentSearches =
            recentSearches.slice(
                0,
                6
            );


        // 저장
        localStorage.setItem(
            'recentSearches',
            JSON.stringify(
                recentSearches
            )
        );


        // 화면 갱신
        renderRecentSearches();


        console.log(
            '검색 완료:',
            searchWord
        );

    }
);



// ==============================
// 6. 최근검색어 화면 출력
// ==============================

function renderRecentSearches() {

    let recentSearches =
        JSON.parse(
            localStorage.getItem(
                'recentSearches'
            )
        ) || [];


    const $recent =
        $('.recent');


    $recent.empty();



    // 최근검색어 존재
    if (recentSearches.length > 0) {

        $('.recent_term .no_result')
            .hide();

    }


    // 최근검색어 없음
    else {

        $('.recent_term .no_result')
            .show();

    }



    recentSearches.forEach(
        function(word) {

            $recent.append(`
                <li>

                    <button
                        type="button"
                        class="recent_word">
                        ${word}
                    </button>

                    <button
                        type="button"
                        class="recent_del"
                        aria-label="${word} 삭제">
                        &times;
                    </button>

                </li>
            `);

        }
    );

}



// ==============================
// 7. 최근검색어 개별 삭제
// ==============================

$(document).on(
    'click',
    '.recent_del',
    function() {

        const word =
            $(this)
                .siblings('.recent_word')
                .text()
                .trim();


        let recentSearches =
            JSON.parse(
                localStorage.getItem(
                    'recentSearches'
                )
            ) || [];


        recentSearches =
            recentSearches.filter(
                function(item) {

                    return item !== word;

                }
            );


        localStorage.setItem(
            'recentSearches',
            JSON.stringify(
                recentSearches
            )
        );


        renderRecentSearches();

    }
);



// ==============================
// 8. 최근검색어 전체 삭제
// ==============================

$(document).on(
    'click',
    '.recent_all_del',
    function() {

        localStorage.removeItem(
            'recentSearches'
        );


        renderRecentSearches();

    }
);



// ==============================
// 9. 최근검색어 클릭
// ==============================

$(document).on(
    'click',
    '.recent_word',
    function() {

        const word =
            $(this)
                .text()
                .trim();


        $('#product_name')
            .val(word)
            .trigger('input');

    }
);



// ==============================
// 10. 연관검색어 클릭
// ==============================

$(document).on(
    'click',
    '.suggest_word',
    function(e) {

        e.preventDefault();


        const word =
            $(this)
                .text()
                .trim();


        $('#product_name')
            .val(word)
            .trigger('input');

    }
);

// ==============================
// 11. 상품 더보기 버튼 클릭
// ==============================

$(document).on('click', '.gomore', function(e){
    e.preventDefault();

    const keyword = $('.search_input').val().trim();

    if (!keyword) return;

    const url = '/search/search_result.html?keyword='
        + encodeURIComponent(keyword);

    window.open(url, '_blank', 'noopener');
});