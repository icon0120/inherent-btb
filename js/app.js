// ============================================================
//  INHERENT B2B — 애플리케이션 로직
//  제품 데이터는 data.js 를 수정하세요.
// ============================================================

let exchangeRate = 1350;

// ── 환율 가져오기 ─────────────────────────────────────────────
async function fetchRate() {
    try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await res.json();
        exchangeRate = data.rates.KRW;
        document.getElementById('rate-display').innerText = `1 USD = ${exchangeRate.toLocaleString()} KRW (LIVE)`;
        updateTotals();
    } catch (e) {
        document.getElementById('rate-display').innerText = `1 USD = 1,350 KRW (FIXED)`;
    }
}

// ── 주문 테이블 렌더링 ────────────────────────────────────────
function renderRows() {
    const body = document.getElementById('order-tbody');
    let curCat = "";

    products.forEach((p, idx) => {
        // 카테고리 구분선
        if (curCat !== p.cat) {
            const group = document.createElement('tr');
            group.innerHTML = `<td colspan="11" class="bg-gray-100 p-3 px-6 text-[10px] font-bold text-gray-400 uppercase tracking-widest">${p.cat}</td>`;
            body.appendChild(group);
            curCat = p.cat;
        }

        const tr = document.createElement('tr');
        tr.className = "hover:bg-blue-50/40 transition-colors row-item";
        tr.dataset.price = p.price;
        tr.dataset.name  = p.name;
        tr.dataset.hs    = p.hs;
        tr.dataset.img   = p.img;

        const optsHtml = p.opts.map(o => {
            const isSoldOut = soldOutItems[p.name] && soldOutItems[p.name].includes(o);
            const colorClass = colorPalette[o] || 'c-white';

            if (isSoldOut) {
                const textClass = darkColorNames.has(o) ? "text-white" : "text-black";
                return `
                    <div class="flex flex-col items-center opacity-60">
                        <span class="text-[7px] text-gray-400 mb-1 font-bold line-through">${o}</span>
                        <input type="text" value="SOLD OUT" disabled
                            class="w-[44px] h-[28px] rounded-[4px] text-center text-[6px] border border-gray-200 ${colorClass} font-black ${textClass} cursor-not-allowed p-0 m-0">
                    </div>`;
            } else {
                return `
                    <div class="flex flex-col items-center">
                        <span class="text-[7px] text-gray-400 mb-1 font-bold">${o}</span>
                        <input type="number" min="0" value="0" class="qty-input ${colorClass}" data-opt="${o}" oninput="updateTotals()">
                    </div>`;
            }
        }).join('');

        tr.innerHTML = `
            <td class="p-4 border-r text-center font-bold text-gray-300 text-[12px]">${idx + 1}</td>
            <td class="p-4 border-r text-center"><img src="${p.img}" class="product-img mx-auto shadow-sm"></td>
            <td class="p-4 border-r font-bold text-[13px] text-gray-900">${p.name}</td>
            <td class="p-4 border-r text-center text-[10px] font-mono text-gray-500">${p.hs}</td>
            <td class="p-4 border-r text-[10px] text-gray-500 italic leading-snug">${p.desc || '-'}</td>
            <td class="p-4 border-r"><div class="flex flex-wrap gap-2 justify-center">${optsHtml}</div></td>
            <td class="p-4 border-r text-center font-black text-[13px] row-sum text-gray-300 italic">0</td>
            <td class="p-4 border-r text-right text-[12px] font-bold text-gray-500">$ ${p.price.toFixed(2)}</td>
            <td class="p-4 border-r text-right font-black text-[13px] text-indigo-600">$ <span class="row-usd">0.00</span></td>
            <td class="p-4 text-right font-black text-[13px] text-green-600 italic">₩ <span class="row-krw">0</span></td>
        `;
        body.appendChild(tr);
    });
}

// ── 합계 업데이트 ─────────────────────────────────────────────
function updateTotals() {
    let gQty = 0, gUsd = 0;

    document.querySelectorAll('.row-item').forEach(row => {
        const price = parseFloat(row.dataset.price);
        let rQty = 0;
        row.querySelectorAll('.qty-input').forEach(i => rQty += parseInt(i.value || 0));

        const rUsd = rQty * price;
        const rKrw = rUsd * exchangeRate;

        row.querySelector('.row-sum').innerText = rQty;
        row.querySelector('.row-usd').innerText = rUsd.toLocaleString(undefined, { minimumFractionDigits: 2 });
        row.querySelector('.row-krw').innerText = Math.round(rKrw).toLocaleString();

        if (rQty > 0) row.querySelector('.row-sum').classList.replace('text-gray-300', 'text-indigo-600');
        else          row.querySelector('.row-sum').classList.replace('text-indigo-600', 'text-gray-300');

        gQty += rQty;
        gUsd += rUsd;
    });

    document.getElementById('grand-qty').innerText = gQty.toLocaleString();
    document.getElementById('grand-usd').innerText = gUsd.toLocaleString(undefined, { minimumFractionDigits: 2 });
    document.getElementById('grand-krw').innerText = Math.round(gUsd * exchangeRate).toLocaleString();
}

// ── 인보이스 화면으로 전환 ─────────────────────────────────────
function goToInvoiceView() {
    // 필수 항목 유효성 검사
    let hasError = false;
    document.querySelectorAll('.req-field').forEach(input => {
        const errorMsg = input.nextElementSibling;
        if (!input.value.trim()) {
            input.classList.add('input-error');
            if (errorMsg && errorMsg.classList.contains('error-msg')) errorMsg.style.display = 'block';
            hasError = true;
        } else {
            input.classList.remove('input-error');
            if (errorMsg && errorMsg.classList.contains('error-msg')) errorMsg.style.display = 'none';
        }
    });

    if (hasError) { alert("Please fill in all required fields (Bill To / Ship To)."); return; }

    const totalQty = parseInt(document.getElementById('grand-qty').innerText.replace(/,/g, ''));
    if (totalQty === 0) { alert("Please select items first."); return; }

    // 인보이스 필드 채우기
    document.getElementById('p-inv-no').innerText       = document.getElementById('inv-no').value || 'N/A';
    document.getElementById('p-inv-date').innerText     = document.getElementById('date-picker').value || 'N/A';
    document.getElementById('p-bill-company').innerText = document.getElementById('bill-company').value || '-';
    document.getElementById('p-bill-phone').innerText   = document.getElementById('bill-phone').value || '-';
    document.getElementById('p-bill-email').innerText   = document.getElementById('bill-email').value || '-';
    document.getElementById('p-ship-name').innerText    = document.getElementById('ship-name').value || '-';
    document.getElementById('p-ship-address').innerText = document.getElementById('ship-address').value || '-';
    document.getElementById('p-ship-phone').innerText   = document.getElementById('ship-phone').value || '-';
    document.getElementById('p-ship-email').innerText   = document.getElementById('ship-email').value || '-';

    // 인보이스 테이블 채우기
    const pTbody = document.getElementById('p-tbody');
    pTbody.innerHTML = '';
    let totalUsd = 0;

    document.querySelectorAll('.row-item').forEach(row => {
        let colors = [], rowQty = 0;
        row.querySelectorAll('.qty-input').forEach(input => {
            const q = parseInt(input.value || 0);
            if (q > 0) {
                const colName  = input.dataset.opt;
                const colClass = colorPalette[colName] || 'c-white';
                colors.push(`<div class="color-badge"><span class="color-swatch ${colClass}"></span><span>${colName}</span><span class="ml-2 text-indigo-600">x${q}</span></div>`);
                rowQty += q;
            }
        });

        if (rowQty > 0) {
            const price = parseFloat(row.dataset.price);
            const amt   = rowQty * price;
            totalUsd   += amt;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="py-4 text-center"><img src="${row.dataset.img}" class="w-12 h-12 object-contain mx-auto border rounded"></td>
                <td class="py-4 px-4"><div class="font-black text-[11px] mb-1 text-black">${row.dataset.name}</div><div class="flex flex-wrap gap-1">${colors.join('')}</div></td>
                <td class="py-4 text-center font-mono text-[9px] text-gray-400">${row.dataset.hs}</td>
                <td class="py-4 text-center font-black text-base text-black">${rowQty}</td>
                <td class="py-4 text-right font-bold text-gray-500">$ ${price.toFixed(2)}</td>
                <td class="py-4 text-right font-black text-indigo-600 text-[12px]">$ ${amt.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
            `;
            pTbody.appendChild(tr);
        }
    });

    document.getElementById('p-total-qty').innerText = totalQty.toLocaleString();
    document.getElementById('p-total-usd').innerText = "$ " + totalUsd.toLocaleString(undefined, { minimumFractionDigits: 2 });
    document.getElementById('p-total-krw').innerText = "EST. ₩ " + Math.round(totalUsd * exchangeRate).toLocaleString();

    document.getElementById('order-form-view').style.display = 'none';
    document.getElementById('invoice-view').style.display    = 'block';
    window.scrollTo(0, 0);
}

// ── 주문 확정 & PDF 저장 ──────────────────────────────────────
async function handlePlaceOrder() {
    const btn     = document.getElementById('order-btn');
    const company = document.getElementById('bill-company').value || 'Customer';
    const invNo   = document.getElementById('inv-no').value || 'N/A';
    const fileName = `INHERENT_Order_${invNo}_${company}.pdf`;

    btn.innerText = "GENERATING PDF...";
    btn.disabled  = true;

    const element = document.getElementById('pdf-target');
    const images  = element.getElementsByTagName('img');
    await Promise.all(Array.from(images).map(img =>
        img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })
    ));

    try {
        const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff', useCORS: true, allowTaint: true });
        const { jsPDF } = window.jspdf;

        const pdf            = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
        const pageWidth      = pdf.internal.pageSize.getWidth();
        const pageHeight     = pdf.internal.pageSize.getHeight();
        const margin         = 10;
        const contentWidthMm  = pageWidth  - margin * 2;
        const contentHeightMm = pageHeight - margin * 2;
        const contentHeightPx = Math.floor(canvas.width * contentHeightMm / contentWidthMm);

        let srcY = 0, pageNum = 0;
        while (srcY < canvas.height) {
            if (pageNum > 0) pdf.addPage();

            const sliceHeight = Math.min(contentHeightPx, canvas.height - srcY);
            const tmpCanvas   = document.createElement('canvas');
            tmpCanvas.width   = canvas.width;
            tmpCanvas.height  = sliceHeight;
            const ctx = tmpCanvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, tmpCanvas.width, tmpCanvas.height);
            ctx.drawImage(canvas, 0, srcY, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);

            const sliceImgData  = tmpCanvas.toDataURL('image/jpeg', 0.95);
            const sliceHeightMm = sliceHeight * contentWidthMm / canvas.width;
            pdf.addImage(sliceImgData, 'JPEG', margin, margin, contentWidthMm, sliceHeightMm);

            srcY += contentHeightPx;
            pageNum++;
        }

        const pdfBlob = pdf.output('blob');

        // 로컬 다운로드
        const url  = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.download = fileName; link.href = url; link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);

        // 게시판 업로드
        const pdfFile    = new File([pdfBlob], fileName, { type: "application/pdf" });
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(pdfFile);

        const iframe    = document.getElementById('secret-board-frame');
        const iframeDoc = iframe.contentWindow.document;
        const form      = iframeDoc.getElementById('boardWriteForm') || iframeDoc.forms[0];

        if (form) {
            const fileInput = form.querySelector('input[type="file"]');
            if (fileInput) fileInput.files = dataTransfer.files;
            const subject  = iframeDoc.getElementById('subject');  if (subject)  subject.value  = `[B2B Order] ${company} - ${invNo}`;
            const writer   = iframeDoc.getElementById('writer');   if (writer)   writer.value   = company;
            const password = iframeDoc.getElementById('password'); if (password) password.value = '1234a!';
            const content  = iframeDoc.querySelector('textarea');  if (content)  content.value  = "B2B Wholesale Order Attachment (PDF) Received.";
            form.submit();
            alert("Order has been successfully placed as PDF!");
        } else {
            alert("PDF saved locally, but board submission failed. Please check login status.");
        }
    } catch (err) {
        console.error("Error:", err);
        alert("An error occurred. Please try again.");
    } finally {
        btn.innerText = "Place an order & Save PDF";
        btn.disabled  = false;
    }
}

// ── 초기화 ────────────────────────────────────────────────────
flatpickr("#date-picker", { dateFormat: "Y-m-d", defaultDate: "today" });

async function init() {
    await loadInventoryFromServer(); // 서버 재고 먼저 로드 후 렌더링
    renderRows();
    fetchRate();
}
init();
