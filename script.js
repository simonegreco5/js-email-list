console.log('email-list')

// sezione DOM - selezione nodi
const randomEmailJs = 'https://flynn.boolean.careers/exercises/api/random/mail'

// sezione API
fetch(randomEmailJs).then(response => response.json()).then(data => {
    console.log(data.response)
})

