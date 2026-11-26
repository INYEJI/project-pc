<?php

// ========================================
// 기본 설정
// ========================================

header('Content-Type: application/json; charset=utf-8');

error_reporting(E_ALL);
ini_set('display_errors', '0');


// ========================================
// 1. 프론트에서 받은 값
// ========================================

$corp_code  = $_GET['corp_code'] ?? '';
$bgn_de     = $_GET['bgn_de'] ?? '';
$end_de     = $_GET['end_de'] ?? '';
$page_no    = $_GET['page_no'] ?? 1;
$page_count = $_GET['page_count'] ?? 10;
$pblntf_ty  = $_GET['pblntf_ty'] ?? '';


// ========================================
// 2. DART API KEY
// ========================================

$config = require __DIR__ . '/config.php';

$key = $config['DART_API_KEY'];


// ========================================
// 3. 필수값 확인
// ========================================

if (!$corp_code || !$bgn_de || !$end_de) {

    http_response_code(400);

    echo json_encode([
        'error' => '필수 파라미터가 누락되었습니다.'
    ], JSON_UNESCAPED_UNICODE);

    exit;
}


// ========================================
// 4. DART API 호출 함수
// ========================================

function fetchDart($url) {

    $ch = curl_init();

    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

    // OpenDART 요청에 필요
    curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/5.0');

    curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 10);
    curl_setopt($ch, CURLOPT_TIMEOUT, 20);

    $response = curl_exec($ch);

    if ($response === false) {

        $error = curl_error($ch);

        curl_close($ch);

        throw new Exception($error);
    }

    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);

    curl_close($ch);


    if ($httpCode !== 200) {
        throw new Exception(
            'DART HTTP 오류: ' . $httpCode
        );
    }


    $data = json_decode($response, true);

    if ($data === null) {
        throw new Exception(
            'DART JSON 변환에 실패했습니다.'
        );
    }


    return $data;
}


// ========================================
// 5. DART API 주소 만들기
// ========================================

$url =
    'https://opendart.fss.or.kr/api/list.json'
    . '?crtfc_key=' . urlencode($key)
    . '&corp_code=' . urlencode($corp_code)
    . '&bgn_de=' . urlencode($bgn_de)
    . '&end_de=' . urlencode($end_de)
    . '&page_no=' . urlencode($page_no)
    . '&page_count=' . urlencode($page_count);


// 특정 탭인 경우
if ($pblntf_ty) {

    $url .=
        '&pblntf_ty='
        . urlencode($pblntf_ty);
}


// ========================================
// 여기부터 실제 실행
// ========================================

try {


    // ========================================
    // 6. 기본 공시 데이터 가져오기
    // ========================================

    $data = fetchDart($url);


    // ========================================
    // 7. 조회 결과 없음
    // ========================================

    if (($data['status'] ?? '') === '013') {

        echo json_encode([
            'list' => [],
            'page_no' => (int)$page_no,
            'page_count' => (int)$page_count,
            'total_count' => 0,
            'total_page' => 0
        ], JSON_UNESCAPED_UNICODE);

        exit;
    }


    // ========================================
    // 8. DART API 오류
    // ========================================

    if (($data['status'] ?? '') !== '000') {

        http_response_code(502);

        echo json_encode([
            'error' =>
                'DART API 오류: '
                . ($data['message'] ?? '알 수 없는 오류')
        ], JSON_UNESCAPED_UNICODE);

        exit;
    }


    // ========================================
    // 9. 특정 탭 조회
    // ========================================

    if ($pblntf_ty) {

        foreach ($data['list'] as &$item) {

            $item['pblntf_ty'] = $pblntf_ty;

        }

        unset($item);


        echo json_encode(
            $data,
            JSON_UNESCAPED_UNICODE
        );

        exit;
    }


    // ========================================
    // 10. 전체 탭
    // ========================================

    $types = [
        'A',
        'B',
        'C',
        'D',
        'E',
        'F',
        'G',
        'H',
        'I',
        'J'
    ];


    // 현재 페이지에 출력되는 공시번호 저장
    $targetNumbers = [];

    foreach ($data['list'] as $item) {

        $targetNumbers[$item['rcept_no']] = true;

    }


    // 공시번호 → 유형 저장
    $typeMap = [];


    // ========================================
    // 11. A ~ J 병렬 요청 준비
    // ========================================

    $multiHandle = curl_multi_init();

    $handles = [];


    foreach ($types as $type) {

        $typeUrl =
            'https://opendart.fss.or.kr/api/list.json'
            . '?crtfc_key=' . urlencode($key)
            . '&corp_code=' . urlencode($corp_code)
            . '&bgn_de=' . urlencode($bgn_de)
            . '&end_de=' . urlencode($end_de)
            . '&page_no=1'
            . '&page_count=100'
            . '&pblntf_ty=' . urlencode($type);


        $ch = curl_init();

        curl_setopt($ch, CURLOPT_URL, $typeUrl);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

        // 아까 테스트에서 확인한 핵심
        curl_setopt(
            $ch,
            CURLOPT_USERAGENT,
            'Mozilla/5.0'
        );

        curl_setopt($ch, CURLOPT_CONNECTTIMEOUT, 10);
        curl_setopt($ch, CURLOPT_TIMEOUT, 20);


        curl_multi_add_handle(
            $multiHandle,
            $ch
        );


        $handles[$type] = $ch;
    }


    // ========================================
    // 12. A ~ J 병렬 실행
    // ========================================

    do {

        $status =
            curl_multi_exec(
                $multiHandle,
                $active
            );

        if ($active) {

            curl_multi_select(
                $multiHandle
            );

        }

    } while (
        $active &&
        $status === CURLM_OK
    );


    // ========================================
    // 13. 각 유형 결과 확인
    // ========================================

    foreach ($handles as $type => $ch) {

        $response =
            curl_multi_getcontent($ch);

        $typeData =
            json_decode($response, true);


        if (
            ($typeData['status'] ?? '') === '000'
            && isset($typeData['list'])
        ) {

            foreach ($typeData['list'] as $item) {

                $rceptNo =
                    $item['rcept_no'];


                // 현재 페이지에 있는 공시라면
                if (
                    isset(
                        $targetNumbers[$rceptNo]
                    )
                ) {

                    $typeMap[$rceptNo] =
                        $type;

                }

            }

        }


        curl_multi_remove_handle(
            $multiHandle,
            $ch
        );

        curl_close($ch);
    }


    curl_multi_close($multiHandle);


    // ========================================
    // 14. 전체 목록에 공시 유형 붙이기
    // ========================================

    foreach ($data['list'] as &$item) {

        $rceptNo =
            $item['rcept_no'];


        $item['pblntf_ty'] =
            $typeMap[$rceptNo]
            ?? 'ETC';

    }

    unset($item);


    // ========================================
    // 15. 프론트로 최종 데이터 전달
    // ========================================

    echo json_encode(
        $data,
        JSON_UNESCAPED_UNICODE
    );


} catch (Throwable $err) {


    // ========================================
    // 서버 오류
    // ========================================

    http_response_code(500);

    echo json_encode([
        'error' =>
            '서버 내부 오류가 발생했습니다.'
    ], JSON_UNESCAPED_UNICODE);

}
?>