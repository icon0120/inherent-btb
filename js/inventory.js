// ============================================================
//  INHERENT B2B — 서버 재고 연동
//  서버(api/load.php)에서 재고를 불러와 soldOutItems 에 반영
//  서버 데이터가 없으면 data.js 의 기본값(soldOutItems)을 유지
// ============================================================

async function loadInventoryFromServer() {
    try {
        const stored = localStorage.getItem('inherent_inventory');
        if (!stored) return;

        const serverData = JSON.parse(stored);

        // 저장된 데이터가 있으면 soldOutItems 전체 교체
        if (serverData && Object.keys(serverData).length > 0) {
            Object.keys(soldOutItems).forEach(k => delete soldOutItems[k]);
            Object.assign(soldOutItems, serverData);
        }
        // 저장 데이터가 없으면 data.js 기본값 그대로 사용
    } catch (e) {
        console.warn('[Inventory] localStorage 읽기 실패 → data.js 기본값 사용');
    }
}
