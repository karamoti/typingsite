const $ = (id) => document.getElementById(id);

const list = ["猿も木から落ちる", "犬も棒に当たる", "豚に真珠"];

let i = 0; // 現在のリストインデックス

//id取得
const wordDisplay = $("word-display");
const typingInput = $("typing-input");
const resultDisplay = $("result-display");

document.addEventListener("DOMContentLoaded", () => {
    // ゲーム開始
    displayWord();

    // 入力エリアに文字が入力されるたび（キーを離すたび）に checkAnswer 関数を実行する
    typingInput.addEventListener("keyup", checkAnswer);
});

function displayWord() {
    wordDisplay.textContent = list[i];
    typingInput.value = "";

}

function checkAnswer() {
    const currentWord = list[i];
    const userInput = typingInput.value;

    if (currentWord === userInput) {
        resultDisplay.textContent = "正解です！";
        // 1秒後に次の単語を表示
        setTimeout(displayWord, 1000);
        i++;
    } else if (userInput != currentWord) {
        resultDisplay.textContent = "";
    }
}

