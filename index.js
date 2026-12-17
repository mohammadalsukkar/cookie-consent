const modalSection = document.querySelector(".modal-section")
const xBtn = document.querySelector(".x-btn")

setTimeout(function() {
    modalSection.style.display = 'inline'
}, 1500)


const acceptBtn = document.querySelector(".accept-btn")
const modalText = document.querySelector(".modal-text")

acceptBtn.addEventListener('click', function(e) {
    e.preventDefault()

    modalText.innerHTML = `
        <div class="modal-inner-loading">
            <img src="images/loading.svg" class="loading">
            <p id="upload-text">Uploading your data to the dark web...</p>
        </div>`

    setTimeout(function() {
        document.querySelector("#upload-text").textContent = `Making the sale...`
    }, 1500)

    const modalForm = document.querySelector(".modal-form")
    const modalFormData = new FormData(modalForm)
    const name = modalFormData.get('full-name')

    setTimeout(function() {
        document.querySelector(".modal-inner").innerHTML = `
        <h2>Thanks <span class="modal-display-name">${name}</span>, you sucker!</h2>
        <p>We just sold the rights to your eternal soul.</p>
        <div class="idiot-gif">
            <img src="images/pirate.gif">
        </div>`

        xBtn.disabled = false
    }, 3000)

})

const declineBtn = document.querySelector(".decline-btn")
const modalBtnContainer = document.querySelector(".modal-btn-container")

declineBtn.addEventListener('mouseenter', function() {
    modalBtnContainer.classList.toggle('reverse')
})


xBtn.addEventListener('click', function() {
    modalSection.style.display = 'none'
})
