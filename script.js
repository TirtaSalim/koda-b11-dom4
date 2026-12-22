const form = document.createElement("form")

function addBr(count) {
    for (let i = 0; i < count; i++) {
        form.appendChild(document.createElement("br"))
    }
}

function addInput(labelText, type) {
    const lbl = document.createElement("label")
    lbl.textContent = labelText

    const input = document.createElement("input")
    input.type = type
    input.required = true

    form.appendChild(lbl)
    form.appendChild(document.createElement("br"))
    form.appendChild(input)
    addBr(2)

    return input
}

function addRadio(groupName, value, labelText, isRequired) {
    const radio = document.createElement("input")
    radio.type = "radio"
    radio.name = groupName
    radio.value = value

    if (isRequired) {
        radio.required = true
    }

    const lbl = document.createElement("label")
    lbl.textContent = labelText

    form.appendChild(radio)
    form.appendChild(lbl)

    return radio
}

function addCheckbox(value) {
    const cb = document.createElement("input")
    cb.type = "checkbox"
    cb.value = value

    const lbl = document.createElement("label")
    lbl.textContent = value

    form.appendChild(cb)
    form.appendChild(lbl)
    addBr(1)

    return cb
}


const nameInput = addInput("What is your name?", "text")

const ageInput = addInput("What is your age?", "text")
ageInput.setAttribute("inputmode", "numeric")

const pGender = document.createElement("p")
pGender.textContent = "What is your gender?"
form.appendChild(pGender)
const genderM = addRadio("gender", "Male", "Male", true)
const genderF = addRadio("gender", "Female", "Female", false)


const pSmoker = document.createElement("p")
pSmoker.textContent = "Are you a smoker?"
form.appendChild(pSmoker)
const smokerYes = addRadio("smoker", "Yes", "Yes", true)
const smokerNo = addRadio("smoker", "No", "No", false)


const pBrand = document.createElement("p")
pBrand.textContent = "If you smoke, which brands have you tried?"
form.appendChild(pBrand)
const cb1 = addCheckbox("Gudang Garam Filter")
const cb2 = addCheckbox("Lucky Strike")
const cb3 = addCheckbox("Marlboro")
const cb4 = addCheckbox("Esse")
addBr(1)

const btnSubmit = document.createElement("button")
btnSubmit.type = "submit"
btnSubmit.textContent = "Submit"

const btnReset = document.createElement("button")
btnReset.type = "reset"
btnReset.textContent = "Reset"

form.appendChild(btnSubmit)
form.appendChild(btnReset)


const result = document.createElement("p")

form.addEventListener("submit", function (e) {
    e.preventDefault()

    let gender = ""
    if (genderM.checked) gender = genderM.value
    if (genderF.checked) gender = genderF.value

    let smoker = ""
    if (smokerYes.checked) smoker = smokerYes.value
    if (smokerNo.checked) smoker = smokerNo.value

    let brands = ""
    if (cb1.checked) brands += cb1.value + ", "
    if (cb2.checked) brands += cb2.value + ", "
    if (cb3.checked) brands += cb3.value + ", "
    if (cb4.checked) brands += cb4.value + ", "

    result.textContent =
        "Name: " + nameInput.value +
        " | Age: " + ageInput.value +
        " | Gender: " + gender +
        " | Smoker: " + smoker +
        " | Brands: " + brands
})

form.addEventListener("reset", function () {
    result.textContent = ""
})

document.body.appendChild(form)
document.body.appendChild(result)
