console.log("Hello JS!")

// ==============================
// インフォメーションを閉じるプログラム
// ==============================

// インフォメーションブロックからid="close"を取得
const closeIcon = document.getElementById("close")
console.log(closeIcon)

// インフォメーションブロックからid="information"を取得
const information = document.getElementById("information")
console.log(information)

// ヘッダーブロックからid="header"を取得
const header = document.getElementById("header")
console.log(header)

// closeのクリックを検知したとき
closeIcon.addEventListener('click', () => {
  // informationにclass="display-off"を付与
  information.classList.add("display-off")
  // headerにclass="reset-margin"を付与
  header.classList.add("reset-margin")
})


// =================================
// プロダクトのカテゴリー切り替えプログラム
// =================================

// btn-roundedクラスを含む要素を全て取得
const buttons = document.querySelectorAll(".btn-rounded");
console.log(buttons);

// product-contentsクラスを含む要素を全て取得
const products = document.querySelectorAll(".product-contents");
console.log(products);

// buttonsに格納されたNodeListから各要素を抽出しbuttonに格納
buttons.forEach(button => {
  console.log(button);

  // クリックしたbuttonにイベントを発火
  button.addEventListener("click", () => {
    console.log("あなたがクリックしたのは");
    console.log(button);

    // ボタンの active 切り替え
    buttons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    // 商品表示切り替え
    products.forEach(product => product.classList.add("display-off"));
    // button.dataset.targetでbuttonに含まれるdata-targetを取得
    document.getElementById(button.dataset.target).classList.remove("display-off");
  });
});

// AOSの実行
AOS.init();

// jQuery
$(function () {
  console.log("jQuery");

  // JavaScriptのwindowオブジェクト
  // $("要素").height()で要素の高さが取得できる
  const heroHeight = $(".hero").height()
  console.log(heroHeight)
  

  // JavaScriptのwindowオブジェクト
  // $(window).scroll()でユーザーのスクロールを検知
  $(window).scroll(function () {

    // $(this).scrollTop()でユーザーのスクロール位置を取得
    console.log($(this).scrollTop());
    
    if ($(this).scrollTop() > heroHeight) {
      // ユーザーのスクロール位置がヒーローエリアの高さを超えているとき、ヘッダーにchange-backgroundクラスを付与する
      $('#header').addClass('change-background'); 
    } else {
      // ユーザーのスクロール位置がヒーローエリアの高さを超えていないとき、ヘッダーからchange-backgroundクラスを取り除く
      $('#header').removeClass('change-background'); 
    }
  })
})