import { startApp } from "./app.js";
import { preloadImages, preloadKisekiImages } from "./preload.js";

const PRELOAD_IMAGES = [
    // 背景素材
    "./assets/images/backgrounds/backA1.png",
    "./assets/images/backgrounds/backA1_1.png",
    "./assets/images/backgrounds/backB2.png",

    // フレーム素材：ひみつ
    "./assets/images/frames/frameA1.png",
    "./assets/images/frames/frameA2.png",
    "./assets/images/frames/frameA3.png",

    // フレーム素材：ひみつ（★4）
　　"./assets/images/frames/frameA1_4.png",
　　"./assets/images/frames/frameA2_4.png",
　　"./assets/images/frames/frameA3_4.png",

    // フレーム素材：おねがい
    "./assets/images/frames/frameB1_2.png",
    "./assets/images/frames/frameB2_2.png",
    "./assets/images/frames/frameB3_2.png",
    "./assets/images/frames/frameB4_2.png",
    "./assets/images/frames/frameB5_2.png",
    "./assets/images/frames/frameB6_2.png",

     // フレーム素材：おねがい(★４）
    "./assets/images/frames/frameB1_3.png",
    "./assets/images/frames/frameB2_3.png",
    "./assets/images/frames/frameB3_3.png",
    "./assets/images/frames/frameB4_3.png",
    "./assets/images/frames/frameB5_3.png",
    "./assets/images/frames/frameB6_3.png",
    
    // レアリティ素材：ひみつ
    "./assets/images/rarity/A_rank2.png",
    "./assets/images/rarity/A_rank3.png",
    "./assets/images/rarity/A_rank4.png",
    

    // 属性素材：ひみつ
    "./assets/images/attributes/attributeA_1.png",
    "./assets/images/attributes/attributeA_2.png",
    "./assets/images/attributes/attributeA_3.png",
    "./assets/images/attributes/attributeA_4.png",
    "./assets/images/attributes/attributeA_5.png",
    "./assets/images/attributes/attributeA_6.png",
    "./assets/images/attributes/attributeA_7.png",
    "./assets/images/attributes/attributeA_8.png",
    "./assets/images/attributes/attributeA_9.png",
    "./assets/images/attributes/attributeA_10.png",

        // ☆4属性素材：ひみつ
    "./assets/images/attributes/attributeA2_4.png",
    "./assets/images/attributes/attributeA2_5.png",
    "./assets/images/attributes/attributeA2_6.png",
    "./assets/images/attributes/attributeA2_7.png",
    "./assets/images/attributes/attributeA2_8.png",
    "./assets/images/attributes/attributeA2_9.png",
    "./assets/images/attributes/attributeA2_10.png",

    // バズパワー素材：ひみつ
    "./assets/images/buzz-power/A900.png",
    "./assets/images/buzz-power/A950.png",
    "./assets/images/buzz-power/A1000.png",
    "./assets/images/buzz-power/A1050.png",
    "./assets/images/buzz-power/A1100.png",
    "./assets/images/buzz-power/A1150.png",
    "./assets/images/buzz-power/A1200.png",
    "./assets/images/buzz-power/A1250.png",
    "./assets/images/buzz-power/A1300.png",
    "./assets/images/buzz-power/A1320.png",
    "./assets/images/buzz-power/A1350.png",
    "./assets/images/buzz-power/A1400.png",

    // バズパワー素材：ひみつ（★4）
　　"./assets/images/buzz-power/A2_900.png",
　　"./assets/images/buzz-power/A2_950.png",
　　"./assets/images/buzz-power/A2_1000.png",
　　"./assets/images/buzz-power/A2_1050.png",
　　"./assets/images/buzz-power/A2_1100.png",
　　"./assets/images/buzz-power/A2_1150.png",
　　"./assets/images/buzz-power/A2_1200.png",
　　"./assets/images/buzz-power/A2_1250.png",
　　"./assets/images/buzz-power/A2_1300.png",
　　"./assets/images/buzz-power/A2_1320.png",
　　"./assets/images/buzz-power/A2_1350.png",
　　"./assets/images/buzz-power/A2_1400.png",

    // バズパワー素材：おねがい（すき）
    "./assets/images/buzz-power/B_suki_900.png",
    "./assets/images/buzz-power/B_suki_950.png",
    "./assets/images/buzz-power/B_suki_1000.png",
    "./assets/images/buzz-power/B_suki_1050.png",
    "./assets/images/buzz-power/B_suki_1100.png",
    "./assets/images/buzz-power/B_suki_1150.png",
    "./assets/images/buzz-power/B_suki_1200.png",
    "./assets/images/buzz-power/B_suki_1250.png",
    "./assets/images/buzz-power/B_suki_1300.png",
    "./assets/images/buzz-power/B_suki_1350.png",
    "./assets/images/buzz-power/B_suki_1400.png",

    // バズパワー素材：おねがい（ゆうじょう）
    "./assets/images/buzz-power/B_yujo_900.png",
    "./assets/images/buzz-power/B_yujo_950.png",
    "./assets/images/buzz-power/B_yujo_1000.png",
    "./assets/images/buzz-power/B_yujo_1050.png",
    "./assets/images/buzz-power/B_yujo_1100.png",
    "./assets/images/buzz-power/B_yujo_1150.png",
    "./assets/images/buzz-power/B_yujo_1200.png",
    "./assets/images/buzz-power/B_yujo_1250.png",
    "./assets/images/buzz-power/B_yujo_1300.png",
    "./assets/images/buzz-power/B_yujo_1350.png",
    "./assets/images/buzz-power/B_yujo_1400.png",

    // バズパワー素材：おねがい（ゆうき）
    "./assets/images/buzz-power/B_yuki_900.png",
    "./assets/images/buzz-power/B_yuki_950.png",
    "./assets/images/buzz-power/B_yuki_1000.png",
    "./assets/images/buzz-power/B_yuki_1050.png",
    "./assets/images/buzz-power/B_yuki_1100.png",
    "./assets/images/buzz-power/B_yuki_1150.png",
    "./assets/images/buzz-power/B_yuki_1200.png",
    "./assets/images/buzz-power/B_yuki_1250.png",
    "./assets/images/buzz-power/B_yuki_1300.png",
    "./assets/images/buzz-power/B_yuki_1350.png",
    "./assets/images/buzz-power/B_yuki_1400.png",

     // バズパワー素材：おねがい（じょうねつ）
    "./assets/images/buzz-power/B_jounetu_900.png",
    "./assets/images/buzz-power/B_jounetu_950.png",
    "./assets/images/buzz-power/B_jounetu_1000.png",
    "./assets/images/buzz-power/B_jounetu_1050.png",
    "./assets/images/buzz-power/B_jounetu_1100.png",
    "./assets/images/buzz-power/B_jounetu_1150.png",
    "./assets/images/buzz-power/B_jounetu_1200.png",
    "./assets/images/buzz-power/B_jounetu_1250.png",
    "./assets/images/buzz-power/B_jounetu_1300.png",
    "./assets/images/buzz-power/B_jounetu_1350.png",
    "./assets/images/buzz-power/B_jounetu_1400.png",

     // バズパワー素材：おねがい（きぼう）
    "./assets/images/buzz-power/B_kibou_900.png",
    "./assets/images/buzz-power/B_kibou_950.png",
    "./assets/images/buzz-power/B_kibou_1000.png",
    "./assets/images/buzz-power/B_kibou_1050.png",
    "./assets/images/buzz-power/B_kibou_1100.png",
    "./assets/images/buzz-power/B_kibou_1150.png",
    "./assets/images/buzz-power/B_kibou_1200.png",
    "./assets/images/buzz-power/B_kibou_1250.png",
    "./assets/images/buzz-power/B_kibou_1300.png",
    "./assets/images/buzz-power/B_kibou_1350.png",
    "./assets/images/buzz-power/B_kibou_1400.png",

    // バズパワー素材：おねがい（ゆめ）
    "./assets/images/buzz-power/B_yume_900.png",
    "./assets/images/buzz-power/B_yume_950.png",
    "./assets/images/buzz-power/B_yume_1000.png",
    "./assets/images/buzz-power/B_yume_1050.png",
    "./assets/images/buzz-power/B_yume_1100.png",
    "./assets/images/buzz-power/B_yume_1150.png",
    "./assets/images/buzz-power/B_yume_1200.png",
    "./assets/images/buzz-power/B_yume_1250.png",
    "./assets/images/buzz-power/B_yume_1300.png",
    "./assets/images/buzz-power/B_yume_1350.png",
    "./assets/images/buzz-power/B_yume_1400.png"
];

window.addEventListener("DOMContentLoaded", async () => {

    document.body.classList.add("isLoading");

    try{

        if(document.fonts){
            await document.fonts.ready;
        }

        await Promise.all([
            preloadImages(PRELOAD_IMAGES),
            preloadKisekiImages()
        ]);

    }catch(error){

        console.error(
            "メンテナンス画面を表示します",
            error
        );

        return;
    }

    startApp();

    document.body.classList.remove("isLoading");

    // ---------- 利用にあたって ----------
    const noticeButton =
        document.getElementById("noticeButton");

    const noticeModal =
        document.getElementById("noticeModal");

    const closeModal =
        document.getElementById("closeModal");

    if(noticeButton && noticeModal && closeModal){

        noticeButton.onclick = () => {
            openModal(noticeModal);
        };

        closeModal.onclick = () => {
            closeModalWindow(noticeModal);
        };
    }

    // ---------- お知らせ ----------
    const NEWS_VERSION = "2.18";

    const newsButton =
        document.getElementById("newsButton");

    const newsModal =
        document.getElementById("newsModal");

    const closeNewsModal =
        document.getElementById("closeNewsModal");

    if(newsButton && newsModal && closeNewsModal){

        const readVersion =
            localStorage.getItem("newsReadVersion");

        if(readVersion === NEWS_VERSION){
            newsButton.classList.add("read");
        }else{
            newsButton.classList.remove("read");
        }

        newsButton.onclick = () => {

            openModal(newsModal);

            localStorage.setItem(
                "newsReadVersion",
                NEWS_VERSION
            );

            newsButton.classList.add("read");
        };

        closeNewsModal.onclick = () => {
            closeModalWindow(newsModal);
        };
    }

    // ---------- 使い方 ----------
    const guideButton =
        document.getElementById("guideButton");

    const guideModal =
        document.getElementById("guideModal");

    const closeGuideModal =
        document.getElementById("closeGuideModal");

    if(guideButton && guideModal && closeGuideModal){

        if(localStorage.getItem("guideRead") !== "true"){
            openModal(guideModal);
        }

        guideButton.onclick = () => {
            openModal(guideModal);
        };

        closeGuideModal.onclick = () => {

            closeModalWindow(guideModal);

            localStorage.setItem(
                "guideRead",
                "true"
            );
        };
    }
});

function openModal(modal){

    if(!modal) return;

    modal.classList.add("show");
    document.body.classList.add("modalOpen");
}

function closeModalWindow(modal){

    if(!modal) return;

    modal.classList.remove("show");

    const openedModal =
        document.querySelector(".modal.show");

    if(!openedModal){
        document.body.classList.remove("modalOpen");
    }
}
