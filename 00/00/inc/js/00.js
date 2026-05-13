// preload image
/* (function () {
    const url = `inc/images/00/`;
    imgPreLoad([
        `${url}image.png`,
    ], true);
})(); */

// preload audio
/* audioPreLoad(['00_01', '00_02', '00_03'], function () {
}); */
//-----------------------

// next, prev, dot 클릭
/*
$(document).on('click', '.navigation .prev, .navigation .next, .navigation .dot', function () {
    var idx = pageCon1.currentPage;
    var page = pageCon1.wrap.find('.page').eq(idx);
    contentScript(idx, page);
});
*/

this.initContentsIn = function () {
};

this.resetPopIn = function () {
};

this.resetContentsIn = function () {
};

function contentScript(_idx, _page) {
    if (typeof (videoCon) !== 'undefined') { videoCon.stop(); }
    if (typeof (resetPopIn) !== 'undefined') { resetPopIn(); }
    if (typeof (resetContentsIn) !== 'undefined') { resetContentsIn(); }

    switch (contentsIdx) {
        case 0:
            let id = -1;
            id = setInterval(function () {
                getScale();
                const factor = FORTEACHERCD.responsive.baseContainerSize.zoom;
                if (factor !== 0) {
                    clearInterval(id);
                    run();
                }
            }, 1000 / 60);
            break;
        case 1:
            break;
        case 2:
            break;
    }
}


function run() {
    initElement();
}


function initElement() {
    const inputs = contents.find('.input');
    inputs.each(function () {
        const input = this;
        let inputCon = new InputContents(input);
        inputCon.init();
    });

    const textAreas = contents.find('.textarea');
    textAreas.each(function () {
        const textarea = this;
        let inputCon = new InputContents(textarea);
        inputCon.init();
    });
}

const InputContents = function InputContents(wrap, data) {
    let self = this;
    this.wrap = wrap;
    this.root = undefined;

    // let value = data.value || 0;

    const defaults = {
        value: 0,
    };
    data = $.extend(true, {}, defaults, data);

    this.elements = {
    };

    const timeoutId = {};

    const intervalId = {};

    this.input = undefined;
    this.filter = undefined;
    this.preValue = undefined;
    this.$input = undefined;

    this.init = function () {
        self.makeUI();

        self.reset();
        addEvent();

        //*---------------------

        // <input/>
        if (self.input instanceof HTMLInputElement) {
            restrictInput();
        }
        // <textArea/>
        else if (self.input instanceof HTMLTextAreaElement) {
            restrictTextarea();
        }
        else {

        }
    };

    this.makeUI = function () {
        /* self.wrap.empty();
        let html = `
        `;
        self.wrap.append(html); */
        /* self.wrap.find('.listWrap li').remove();

        self.elements.menuWrap = self.wrap.find('.menuWrap'); */

        self.input = wrap;
        self.filter = '';
        self.preValue = '';
        self.$input = $(self.input);

        self.$input.attr({
            'autocomplete': 'off',
            'spellcheck': 'false',
            'ariaLabel': self.$input.attr('ariaLabel') || '입력 칸',
        });

        self.$input.on('focus', function () {
            self.$input.parent().addClass('hide-placeholder');
        });
        self.$input.on('blur', function () {
            updatePlaceholder(self.$input);
        });
    };

    this.reset = function () {
        for (let prop in timeoutId) {
            clearTimeout(timeoutId[prop]);
        }
        for (let prop in intervalId) {
            clearTimeout(intervalId[prop]);
        }
    };

    const addEvent = function () {
    };

    //*---------------------


    const updatePlaceholder = function ($input) {
        let bool = $input.val().length > 0;
        if (bool) {
            $input.parent().addClass('hide-placeholder');
        }
        else {
            $input.parent().removeClass('hide-placeholder');
        }
    };


    // <input/>에서 글자가 넘치지 않게 제한
    const restrictInput = function () {

        // 가상의 div 요소를 만들어 input의 스타일과 동일하게 설정
        let html = `
            <div class="copy-input"></div>
        `;

        let $copyInput = $(html);

        let $wrap = wrapTop;
        if ($wrap.length > 1) {
            throw Error('#wrap element not found!');
        }
        if ($wrap.find('.copyInputWrap').length === 0) {
            $wrap.append('<div class="copyInputWrap"></div>');
        }

        let $copyInputWrap = $wrap.find('.copyInputWrap');
        $copyInputWrap.append($copyInput);

        // input과 동일한 스타일 복사
        $copyInput.css({
            'fontFamily': self.$input.css('font-family'),
            'fontSize': self.$input.css('font-size'),
            'lineHeight': self.$input.css('line-height'),
            'textAlign': self.$input.css('text-align'),
            'padding': self.$input.css('padding'),
            'letterSpacing': self.$input.css('letter-spacing'),
            'textIndent': self.$input.css('text-indent'),
        });

        // 입력 이벤트 (<input/> 내용 제한)
        self.$input.on('input', function (e) {
            // 붙여넣기 시 한 글자씩 확인하며 제한 검사
            if (e.originalEvent.inputType === 'insertFromPaste') {
                let temp = '';
                let text = self.$input.val();

                for (let i = 0; i < text.length; ++i) {
                    self.$input.val('');

                    let char = text.charAt(i);
                    temp = temp.concat(char);
                    self.$input.val(temp);

                    // console.log(i, temp);

                    if (checkLimitInput($copyInput) === true) break;
                }
            }
            // 일반 입력시 제한 검사
            else {
                checkLimitInput($copyInput);
            }
        });
    };

    const checkLimitInput = function ($copyInput) {
        let copyInput = $copyInput[0];

        $copyInput.text(self.$input.val());

        //----------------------- copy div의 너비와 실제 input의 너비 비교

        // copy div의 너비
        let copyWidth = copyInput.clientWidth;
        // 실제 input의 너비
        let inputWidth = self.input.offsetWidth;
        // 커서가 있는 위치
        let cursorPos = self.input.selectionStart;

        // 내용이 input보다 커지고, 커서 위치가 0보다 클 때 직전 글자 삭제
        if (inputWidth < copyWidth && cursorPos > 0) {
            let before = self.$input.val().slice(0, cursorPos - 1);
            let after = self.$input.val().slice(cursorPos);
            self.$input.val(before.concat(after));
            $copyInput.val(self.$input.val());

            return true;
        }

        return false;
    };

    // <textarea/>에서 글자가 넘치지 않게 제한
    const restrictTextarea = function () {
        let lineHeight = parseFloat(self.$input.css('line-height').replace('px', ''));
        let fontSize = parseFloat(self.$input.css('font-size').replace('px', ''));
        // console.log('font size :: ', fontSize, ', line height :: ', lineHeight);

        // 줄 간격(line-height - font-size)이 fontSize보다 크면 높이 보정
        const diff = lineHeight - fontSize;
        if (diff > 0) {
            getScale();
            const factor = FORTEACHERCD.responsive.baseContainerSize.zoom;

            let currentHeight = self.input.getBoundingClientRect().height / factor;
            self.$input.css('height', `${currentHeight + (diff / 2)}px`);
        }

        // 입력 전(beforeinput) 이벤트 감시 (줄바꿈, 공백 입력 감지)
        self.$input.on('beforeinput', function (e) {
            // 줄바꿈
            if (e.originalEvent.inputType === 'insertLineBreak') {
                self.filter = e.originalEvent.inputType;
            }
            // 공백 입력 감지
            else if (e.originalEvent.data === ' ') {
                self.filter = e.originalEvent.data;
            }
        });

        // 입력 이벤트 (<textarea/> 내용 제한)
        self.$input.on('input', function (e) {
            // 붙여넣기 시 한 글자씩 확인하며 제한 검사
            if (e.originalEvent.inputType === 'insertFromPaste') {
                let temp = '';
                let text = self.$input.val();

                for (let i = 0; i < text.length; ++i) {
                    self.$input.val('');

                    let char = text.charAt(i);
                    temp = temp.concat(char);
                    self.$input.val(temp);

                    // console.log(i, temp);

                    if (checkLimitTextArea(lineHeight, e) === true) break;
                }
            }
            // 일반 입력시 제한 검사
            else {
                checkLimitTextArea(lineHeight, e);
            }
        });
    };


    const checkLimitTextArea = function (lineHeight, e) {
        // console.log(lineHeight, e);

        //----------------------- textarea의 높이와 실제 내용 높이 비교

        // textarea의 높이
        let inputHeight = self.input.offsetHeight;
        // 실제 내용 높이
        let scrollHeight = self.input.scrollHeight;
         // 커서가 있는 위치
        let cursorPos = self.input.selectionStart;
        // console.log(inputHeight, scrollHeight, cursorPos);

        // 공백이 2개 이상 연속되면 하나로 축소
        self.$input.val(self.$input.val().replace(/ {2,}/g, ' '));

        // 내용이 textarea보다 커지고, 커서 위치가 0보다 클 때 직전 글자 삭제
        if (inputHeight < scrollHeight && cursorPos > 0) {
            let before = self.$input.val().slice(0, cursorPos - 1);
            let after = self.$input.val().slice(cursorPos);
            self.$input.val(before.concat(after));

            return true;
        }

        return false;
    };
};
