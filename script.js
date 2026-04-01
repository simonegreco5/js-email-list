console.log('email-list')

// sezione DOM - selezione nodi
const randomEmailJs = 'https://flynn.boolean.careers/exercises/api/random/mail'
const listJs = document.getElementById('list') 
const buttonJs = document.getElementById('bottone')


// sezione API
buttonJs.addEventListener('click', function(){


    listJs.innerHTML = '' // questo ci servirà per svuotare la lista ed aggiornarla con nuove mail

    for (let i = 0; i < 10; i++){

        fetch(randomEmailJs).then(response => response.json()).then(data => {
            // console.log(data.response)
            let mail = data.response
            listJs.innerHTML += `<li class="list-group-item">${mail}</li>`
        })
        
        
    }
    
})

