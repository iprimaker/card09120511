import { getCanvas } from "./canvas.js";
import { sortLayers } from "./layer.js";

let saving = false;

export function initSave() {

    const saveButton = document.getElementById("saveButton");

    if (!saveButton) {
        console.error("保存ボタンが見つかりません");
        return;
    }

    saveButton.onclick = () => {
        if (saving) return;
        const message = "作成したカードは個人でお楽しみください。\nX（旧Twitter）などのSNSへの投稿や、インターネット上での公開はお控えください。";
        if (typeof HTMLDialogElement === "undefined" || typeof HTMLDialogElement.prototype.showModal !== "function") {
            if (window.confirm(message)) void saveImage();
            return;
        }
        let dialog = document.getElementById("saveNoticeDialog");
        if (!dialog) {
            dialog = document.createElement("dialog");
            dialog.id = "saveNoticeDialog";
            dialog.setAttribute("aria-labelledby", "saveNoticeTitle");
            dialog.setAttribute("aria-describedby", "saveNoticeMessage");
            dialog.innerHTML = '<h2 id="saveNoticeTitle">保存前のご確認</h2><div id="saveNoticeMessage"><p>作成したカードは個人でお楽しみください。</p><p>X（旧Twitter）などのSNSへの投稿や、インターネット上での公開はお控えください。</p></div><div class="saveNoticeActions"><button type="button" id="saveNoticeCancel" autofocus>キャンセル</button><button type="button" id="saveNoticeConfirm">確認して保存</button></div>';
            const style = document.createElement("style");
            style.textContent = "#saveNoticeDialog{box-sizing:border-box;width:min(420px,calc(100% - 32px));max-height:calc(100% - 32px);overflow:auto;margin:auto;padding:24px;border:0;border-radius:20px;background:#fff;color:#444;box-shadow:0 20px 50px rgba(0,0,0,.22);text-align:center}#saveNoticeDialog::backdrop{background:rgba(0,0,0,.45)}#saveNoticeDialog h2{margin:0 0 16px;font-size:19px;line-height:1.5}#saveNoticeMessage p{margin:0 0 12px;font-size:14px;line-height:1.8}#saveNoticeDialog .saveNoticeActions{display:flex;gap:10px;margin-top:20px}#saveNoticeDialog button{flex:1;min-width:0;min-height:44px;padding:10px 6px;border:1px solid #e5dfe4;border-radius:12px;background:#f7f5f6;color:#514650;font:inherit;font-size:14px;font-weight:700;cursor:pointer}#saveNoticeDialog #saveNoticeConfirm{background:#c94b79;border-color:#c94b79;color:#fff}#saveNoticeDialog button:focus-visible{outline:3px solid #9c4380;outline-offset:2px}";
            document.head.appendChild(style);
            document.body.appendChild(dialog);
            dialog.querySelector("#saveNoticeCancel").onclick = () => dialog.close();
            dialog.querySelector("#saveNoticeConfirm").onclick = () => {
                if (!dialog.open || saving) return;
                dialog.close();
                void saveImage();
            };
        }
        if (!dialog.open) dialog.showModal();
    };
}

async function saveImage() {

    if (saving) return;

    const canvas = getCanvas();

    if (!canvas) {
        console.error("Canvasが取得できません");
        return;
    }

    saving = true;
    setSaveButtonState(true);

    try {

        canvas.discardActiveObject();

        sortLayers();
        canvas.requestRenderAll();

        await waitForRender();

        const isMobile = /iPhone|iPad|iPod|Android/i.test(
            navigator.userAgent
        );

        const dataUrl = createHighQualityImage(canvas, isMobile);

        const blob = await dataUrlToBlob(dataUrl);

        if (!blob) {
            throw new Error("Blobの作成に失敗しました");
        }

        const fileName = "ipricard.png";

        // スマホは共有画面を開く
        if (
            isMobile &&
            navigator.share &&
            navigator.canShare
        ) {

            const file = new File(
                [blob],
                fileName,
                {
                    type: "image/png"
                }
            );

            if (navigator.canShare({ files: [file] })) {

                await navigator.share({
                    files: [file]
                });

                return;
            }
        }

        // PC・共有非対応
        downloadBlob(blob, fileName);

    } catch (error) {

        if (error.name === "AbortError") {
            return;
        }

        console.error(error);

        alert(
            "保存に失敗しました。\nもう一度お試しください。"
        );

    } finally {

        saving = false;
        setSaveButtonState(false);
    }
}

function createHighQualityImage(canvas, isMobile) {

    const multipliers = isMobile
        ? [3, 2, 1]
        : [3];

    for (const multiplier of multipliers) {

        try {

            console.log(
                `${multiplier}倍で画像生成`
            );

            const dataUrl = canvas.toDataURL({
                format: "png",
                quality: 1,
                multiplier,
                enableRetinaScaling: true
            });

            if (
                typeof dataUrl === "string" &&
                dataUrl.startsWith("data:image/png")
            ) {
                return dataUrl;
            }

        } catch (e) {

            console.warn(
                `${multiplier}倍失敗`,
                e
            );
        }
    }

    throw new Error("画像生成に失敗しました");
}

async function dataUrlToBlob(dataUrl) {

    const response = await fetch(dataUrl);

    return await response.blob();
}

function downloadBlob(blob, fileName) {

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);
}

function waitForRender() {

    return new Promise(resolve => {

        requestAnimationFrame(() => {

            requestAnimationFrame(resolve);

        });

    });
}

function setSaveButtonState(disabled) {

    const saveButton =
        document.getElementById("saveButton");

    if (!saveButton) return;

    saveButton.disabled = disabled;

    saveButton.textContent = disabled
        ? "保存中…"
        : "保存";
}
