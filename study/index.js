fetch("andmed.json")
    .then (response => response.json())
    .then(andmed => {
        console.log(andmed);
        kuvuAndmed(andmed);
    })
    .catch(error => console.error("Viga", error));

const btn = document.getElementById('loadBtn');
const spinner = document.getElementById('spinner');
const users = document.getElementById('users');

let isVisible = false;

btn.addEventListener('click', function () {
    if (isVisible) {
        // Скрыть список
        users.innerHTML = '';
        btn.textContent = 'Lae kasutajad';
        isVisible = false;
        return;
    }

    spinner.style.display = 'inline-block';
    users.innerHTML = '';

    fetch('https://jsonplaceholder.typicode.com/users')
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Võrgu viga');
            }
            return response.json();
        })
        .then(function (data) {
            data.forEach(function (u) {
                const div = document.createElement('div');
                div.className = 'user';
                div.textContent = u.name + ', ' + u.email + ', ' + u.address.city;
                users.appendChild(div);
            });
            btn.textContent = 'Sulge kasutajad';
            isVisible = true;
        })
        .catch(function (error) {
            users.textContent = 'Tõrge andmete laadimisel';
            console.error(error);
        })
        .finally(function () {
            spinner.style.display = 'none';
        });
});


