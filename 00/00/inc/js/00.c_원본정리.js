/* ──────────────────────────────────────────────────────
/*
/*
//* 2025-10-01 11:17:15 - JGY : 입력처리( + 입력줄 제한)
/*
/*
/* ────────────────────────────────────────────────────── */

// 리네이밍 및 기능 분석

/*
메서드별 역할 추정
restrictInput()	    input 태그의 폭을 넘는 글자 입력을 막음
restrictTextarea()	textarea에서 높이를 넘는 줄바꿈/붙여넣기 입력을 제한함
checkLimit()	    실제 요소의 scrollHeight를 비교해 넘친 경우 마지막 글자 삭제
                    한글 조합 입력 시 폭/높이 제한을 자연스럽게 유지하려는 목적으로 작성
*/

class m {

    // <input/>에서 글자가 넘치지 않게 제한하는 클래스 메서드들
    restrictInput() {
        // 가상의 div 요소를 만들어 input의 스타일과 동일하게 설정
        let copy = document.createElement("div");
        copy.classList.add("copy-input");

        // 루트 요소 찾기
        let root = document.querySelector(".root");
        if (!root) throw Error("Root element not found");

        // 루트에 가상 div 추가
        root.appendChild(copy);

        // input과 동일한 스타일 복사
        copy.style.fontFamily = h(this.input, "font-family");
        copy.style.fontSize = h(this.input, "font-size");
        copy.style.lineHeight = h(this.input, "line-height");
        copy.style.textAlign = h(this.input, "text-align");
        copy.style.padding = h(this.input, "padding");
        copy.style.letterSpacing = h(this.input, "letter-spacing");
        copy.style.textIndent = h(this.input, "text-indent");

        // 입력 이벤트 감지
        this.input.addEventListener("input", () => {
            copy.innerText = this.input.value;

            // copy div의 너비와 실제 input의 너비 비교
            let copyWidth = copy.clientWidth;
            let inputWidth = this.input.offsetWidth;
            let cursorPos = this.input.selectionStart;

            // 내용이 input보다 커지면 직전 글자 삭제
            if (inputWidth < copyWidth && cursorPos) {
                let before = this.input.value.slice(0, cursorPos - 1);
                let after = this.input.value.slice(cursorPos);
                this.input.value = before.concat(after);
                copy.innerText = this.input.value;
            }
        });
    }

    // <textarea/>에서 글자가 넘치지 않게 제한하는 클래스 메서드들
    restrictTextarea() {
        // line-height와 font-size 값 계산
        let lineHeight = parseFloat(h(this.input, "line-height").replace("px", ""));
        let fontSize = parseFloat(h(this.input, "font-size").replace("px", ""));
        console.log("font size :: ", fontSize, ", line height :: ", lineHeight);

        // 줄 간격(line-height - font-size)이 양수라면 높이 보정
        let diff = lineHeight - fontSize;
        if (diff > 0) {
            let currentHeight = this.input.getBoundingClientRect().height / window.bound.scale;
            this.input.style.height = `${currentHeight + diff / 2}px`;
        }

        // 입력 전(beforeinput) 이벤트 감시 (줄바꿈/공백 입력 감지)
        this.input.addEventListener("beforeinput", e => {
            if (e.inputType === "insertLineBreak") {
                this.filter = e.inputType;
            } else if (e.data === " ") {
                this.filter = e.data;
            }
        });

        // 입력 이벤트 (textarea 내용 제한)
        this.input.addEventListener("input", e => {
            if (e.inputType === "insertFromPaste") {
                // 붙여넣기 시 한 글자씩 확인하며 제한 검사
                let temp = "";
                let text = this.input.value;

                for (let i = 0; i < text.length; ++i) {
                    this.input.value = "";
                    let char = text.charAt(i);
                    temp = temp.concat(char);
                    this.input.value = temp;
                    if (this.checkLimit(lineHeight, e)) break;
                }
            } else {
                // 일반 입력 시 제한 검사
                this.checkLimit(lineHeight, e);
            }
        });
    }

    // 현재 textarea의 높이와 실제 내용 높이 비교
    checkLimit(lineHeight, e) {
        let inputHeight = this.input.offsetHeight;
        let scrollHeight = this.input.scrollHeight;
        let cursorPos = this.input.selectionStart;

        // 공백이 2개 이상 연속되면 하나로 축소
        this.input.value = this.input.value.replace(/ {2,}/g, " ");

        // 내용이 영역을 넘으면 마지막 글자 제거
        if (inputHeight < scrollHeight && cursorPos) {
            let before = this.input.value.slice(0, cursorPos - 1);
            let after = this.input.value.slice(cursorPos);
            this.input.value = before.concat(after);
            return true;
        }

        return false;
    }


    constructor(e) {

        // 초기화
        this.input = undefined;
        this.filter = undefined;
        this.prevValue = undefined;

        // 할당
        this.input = e;
        this.filter = "";
        this.prevValue = "";

        // input 요소라면 입력 제한 함수 호출
        if (this.input instanceof HTMLInputElement) {
            this.restrictInput();
        }
        // textarea 요소라면 별도로 처리할 코드
        // 예: this.restrictTextArea(); (필요하면 정의)
        else if (this.input instanceof HTMLTextAreaElement) {


        }
        // 그 외 다른 요소가 들어왔을 때 처리
        else {

        }
        this.input.setAttribute("autocomplete", "off");
        this.input.setAttribute("spellcheck", "false");
    }
}
