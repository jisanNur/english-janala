const createElement = (arr) => {
    const htmlElements = arr.map(el => `<span class="bnt">${el}</span>`)
    console.log(htmlElements.join(" "))
}

const synonyms = ["hello", "hi", "bye"];
createElement(synonyms)