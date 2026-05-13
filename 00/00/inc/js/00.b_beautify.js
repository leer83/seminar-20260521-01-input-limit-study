class m {
    restrictInput() {
        let e = document.createElement("div");
        e.classList.add("copy-input");
        let t = document.querySelector(".root");
        if (!t) throw Error("Root element not found");
        t.appendChild(e), e.style.fontFamily = h(this.input, "font-family"), e.style.fontSize = h(this.input, "font-size"), e.style.lineHeight = h(this.input, "line-height"), e.style.textAlign = h(this.input, "text-align"), e.style.padding = h(this.input, "padding"), e.style.letterSpacing = h(this.input, "letter-spacing"), e.style.textIndent = h(this.input, "text-indent"), this.input.addEventListener("input", () => {
            e.innerText = this.input.value;
            let t = e.clientWidth,
                i = this.input.offsetWidth,
                s = this.input.selectionStart;
            if (i < t && s) {
                let t = this.input.value.slice(0, s - 1),
                    i = this.input.value.slice(s);
                this.input.value = t.concat(i), e.innerText = this.input.value
            }
        })
    }
    restrictTextarea() {
        let e = Number.parseFloat(h(this.input, "line-height").replace("px", "")),
            t = Number.parseFloat(h(this.input, "font-size").replace("px", ""));
        console.log("font size :: ", t, ", line height :: ", e);
        let i = e - t;
        if (i > 0) {
            let e = this.input.getBoundingClientRect().height / window.bound.scale;
            this.input.style.height = `${e + i / 2}px`
        }
        this.input.addEventListener("beforeinput", e => {
            "insertLineBreak" === e.inputType ? this.filter = e.inputType : " " === e.data && (this.filter = e.data)
        }), this.input.addEventListener("input", t => {
            if ("insertFromPaste" === t.inputType) {
                let i = "",
                    s = this.input.value;
                for (let o = 0; o < s.length; ++o) {
                    this.input.value = "";
                    let a = s.charAt(o);
                    if (i = i.concat(a), this.input.value = i, this.checkLimit(e, t)) break
                }
            } else this.checkLimit(e, t)
        })
    }
    checkLimit(e, t) {
        let i = this.input.offsetHeight,
            s = this.input.scrollHeight,
            o = this.input.selectionStart;
        if (this.input.value = this.input.value.replace(/ {2,}/g, " "), i < s && o) {
            let e = this.input.value.slice(0, o - 1),
                t = this.input.value.slice(o);
            return this.input.value = e.concat(t), !0
        }
        return !1
    }
    constructor(e) {
        (0, s._)(this, "input", void 0), (0, s._)(this, "filter", void 0), (0, s._)(this, "prevValue", void 0), this.input = e, this.filter = "", this.prevValue = "", this.input instanceof HTMLInputElement ? this.restrictInput() : (this.input, HTMLTextAreaElement), this.input.setAttribute("autocomplete", "off"), this.input.setAttribute("spellcheck", "false")
    }
}
