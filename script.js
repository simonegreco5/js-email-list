console.log('email-list')

// sezione DOM - selezione nodi
const randomEmailJs = 'https://flynn.boolean.careers/exercises/api/random/mail'

// sezione API
for (let i = 0; i < 10; i++){

    fetch(randomEmailJs).then(response => response.json()).then(data => {
        console.log(data.response)
    })
    
}

