$(function(){

    // ========================================
    // 1. URL에서 검색어 가져오기
    // ========================================

    const params = new URLSearchParams(window.location.search);

    let keyword = (params.get('keyword') || '').trim();

    let allProducts = [];
    let resultProducts = [];

    let currentPage = 1;
    const itemsPerPage = 12;

    // ========================================
    // 2. 전체 상품 데이터 불러오기
    // ========================================

    async function init(){

        allProducts = await loadAllProducts();

        console.log('전체 상품:', allProducts.length);

        searchProducts(keyword);
    }


    // ========================================
    // 3. 상품 검색
    // ========================================

    function searchProducts(word){

        keyword = word.trim();

        $('.result_search_input').val(keyword);

        // 띄어쓰기 기준으로 검색어 분리
        const keywords = keyword
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean);


        // ========================================
        // 상품 검색
        // ========================================

        resultProducts = keyword
            ? allProducts.filter(function(product){

                // 상품명
                const productName =
                    (product.name || '').toLowerCase();

                // 브랜드명
                const brandName =
                    (BRAND_NAME[product.brand] || '').toLowerCase();

                // 검색 대상 문자열
                const searchText =
                    productName + ' ' + brandName;


                // 검색한 모든 단어가 들어있는지 확인
                return keywords.every(function(word){

                    return searchText.includes(word);

                });

            })
            : [];


        // ========================================
        // 검색 결과 표시
        // ========================================

        $('.search_word').text("'" + keyword + "' ");
        $('.total').text(resultProducts.length);


        // 첫 페이지로 초기화
        currentPage = 1;

        // 상품 및 페이지네이션 출력
        printProducts(resultProducts, currentPage);
        createPagination(resultProducts);

        printRelatedBrands(resultProducts);
        printRelatedTech(resultProducts);
    }


// ========================================
// 4. 검색 결과 상품 출력
// ========================================

function printProducts(products, page){

    const $list = $('.result_page_products ul');

    $list.empty();

    if(products.length === 0){

        $list.append(
            $('<li>').text('검색 결과가 없습니다.')
        );

        return;
    }

    // 현재 페이지의 시작 / 끝 인덱스
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    // 현재 페이지에 해당하는 12개 상품
    const pageProducts = products.slice(start, end);

    pageProducts.forEach(function(product){

        const $li = $('<li>');

        const $a = $('<a>', {
            href: product.productUrl || '#'
        });

        const $img = $('<img>', {
            src: product.image,
            alt: product.name,
            loading: 'lazy'
        });

        const $name = $('<strong>').text(product.name);

        $a.append($img, $name);
        $li.append($a);

        $list.append($li);

    });

}

// ========================================
// 관련 성분 기술 출력
// ========================================
function printRelatedTech(products){
    
    //일단 tech 숨기고
    $('.tech').hide();

    if(products.length === 0){
        $('.tech').hide();
    }else{
        $('.tech').show();
    }
}



// ========================================
// 관련 브랜드 출력
// ========================================

function printRelatedBrands(products){

    // 일단 모든 브랜드 숨기기
    $('.brand_item').hide();

    // 검색 결과 상품들의 브랜드만 가져오기
    const relatedBrands = [
        ...new Set(
            products.map(function(product){
                return product.brand;
            })
        )
    ];

    console.log('관련 브랜드:', relatedBrands);

    // 해당 브랜드만 보여주기
    relatedBrands.forEach(function(brand){

        $('.brand_item[data-brand="' + brand + '"]').show();

    });

    // 관련 브랜드가 하나도 없으면
    // 브랜드 영역 전체 숨기기
    if(relatedBrands.length === 0){
        $('.brand').hide();
    }else{
        $('.brand').show();
    }
}




// ========================================
// 5. 페이지네이션 생성
// ========================================

function createPagination(products){

    const $pagination = $('.result_pagination');

    $pagination.empty();

    // 전체 페이지 수
    const totalPages = Math.ceil(
        products.length / itemsPerPage
    );

    // 1페이지밖에 없으면 페이지네이션 출력 X
    if(totalPages <= 1) return;


    // ========================================
    // 페이지 번호 10개씩 묶기
    // ========================================

    const pageGroupSize = 10;

    // 현재 페이지가 속한 그룹
    // 1~10  → 0
    // 11~20 → 1
    // 21~30 → 2
    const currentGroup = Math.floor(
        (currentPage - 1) / pageGroupSize
    );

    // 현재 그룹의 시작 페이지
    const startPage =
        currentGroup * pageGroupSize + 1;

    // 현재 그룹의 마지막 페이지
    const endPage = Math.min(
        startPage + pageGroupSize - 1,
        totalPages
    );


    // ========================================
    // 이전 버튼
    // ========================================

    const $prev = $('<button>', {
        type: 'button',
        class: 'page_prev',
        text: '〈',
        disabled: currentPage === 1
    });

    $pagination.append($prev);


    // ========================================
    // 페이지 번호
    // ========================================

    for(let i = startPage; i <= endPage; i++){

        const $button = $('<button>', {
            type: 'button',
            class: 'page_num',
            text: i
        });

        if(i === currentPage){
            $button.addClass('active');
            $button.attr('aria-current', 'page');
        }

        $pagination.append($button);
    }


    // ========================================
    // 다음 버튼
    // ========================================

    const $next = $('<button>', {
        type: 'button',
        class: 'page_next',
        text: '〉',
        disabled: currentPage === totalPages
    });

    $pagination.append($next);
}

// ========================================
// 페이지네이션 클릭 이벤트
// ========================================

// 숫자 버튼
$(document).on('click', '.result_pagination .page_num', function(){

    currentPage = Number($(this).text());

    updatePage();

});


// 이전 페이지
$(document).on('click', '.result_pagination .page_prev', function(){

    if(currentPage > 1){
        currentPage--;
        updatePage();
    }

});


// 다음 페이지
$(document).on('click', '.result_pagination .page_next', function(){

    const totalPages = Math.ceil(
        resultProducts.length / itemsPerPage
    );

    if(currentPage < totalPages){
        currentPage++;
        updatePage();
    }

});

// ========================================
// 페이지 변경 시 공통 실행
// ========================================

function updatePage(){

    printProducts(resultProducts, currentPage);
    createPagination(resultProducts);

    // 상품 목록 상단으로 스크롤
    $('html, body').stop().animate({
        scrollTop: $('.result_product_list').offset().top - 100
    }, 400);

}


    // ========================================
    // 5. 다시 검색하기
    // ========================================

    $('#result_search_form').on('submit', function(e){

        e.preventDefault();

        const newKeyword = $('.result_search_input').val().trim();

        if(!newKeyword) return;

        // URL 변경 (새로고침 없이)
        const url = new URL(window.location.href);

        url.searchParams.set('keyword', newKeyword);

        window.history.pushState({}, '', url);

        // 새로운 검색어로 재검색
        searchProducts(newKeyword);

    });


    // ========================================
    // 6. 브라우저 뒤로가기 / 앞으로가기
    // ========================================

    $(window).on('popstate', function(){

        const params = new URLSearchParams(window.location.search);

        const word = params.get('keyword') || '';

        searchProducts(word);

    });


    // ========================================
    // 7. 최초 실행
    // ========================================

    init();

});
