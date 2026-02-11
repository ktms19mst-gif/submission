// ボタンとメッセージの要素を取得
const button = document.getElementById('btn');
const message = document.getElementById('message');

// ボタンがクリックされた時の処理
button.addEventListener('click', () => {
    message.textContent = 'ボタンが押されました！すごい！';
    message.style.color = 'red';
    message.style.fontWeight = 'bold';
});