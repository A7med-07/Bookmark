var siteNameInput = document.getElementById('BookmarkName');
var urlInput = document.getElementById('BookmarkUrl');
var alertBox = document.getElementById('alertBox');
var closeBtn = document.getElementById('closeBtn');
var allBooks = [];



if (localStorage.getItem('bookContainer') === null) {
    allBooks = [];
}
else {
    allBooks = JSON.parse(localStorage.getItem('bookContainer'));
    displayBooks();
}

closeBtn.addEventListener('click', function() {
  alertBox.classList.add('d-none');
});

function addUrl() {

if(validateName()==true && validateUrl() ==true){
   var website = {
        name: siteNameInput.value,
        url: urlInput.value
    };
    allBooks.push(website);
    localStorage.setItem('bookContainer', JSON.stringify(allBooks));

    clearInputs();
    displayBooks();

}

else{
     alertBox.classList.remove('d-none');
      return;
}


}

function clearInputs() {
    siteNameInput.value = "";
    urlInput.value = "";
}

function displayBooks() {
    var cartona = '';
    for (var i = 0; i < allBooks.length; i++) {
        cartona += ` <tr>
        <td>${i + 1}</td>
        <td>${allBooks[i].name}</td>
        <td>
           <a href="${allBooks[i].url}" target="_blank">
           <button
             onclick="visitWeb(${i})"
             class="btn visit">
                <i class="fa-solid fa-eye"></i>
                Visit
            </button></a>
        </td>
        <td>
            <button
            onclick="deleteBook(${i})"
             class="btn Delete">
                <i class="fa-solid fa-trash"></i>
                Delete
            </button>
        </td>
    </tr>`
    }
    document.getElementById('tabelContent').innerHTML = cartona;
}

function deleteBook(index) {
    allBooks.splice(index, 1);
    localStorage.setItem('bookContainer', JSON.stringify(allBooks));
    displayBooks();
}

function validateName() {
    var regexName = /^[A-Z][a-z]{3,20}$/
    var siteName = siteNameInput.value;
    var alertName = document.getElementById('alertName')

    if (regexName.test(siteName) === true) {
        siteNameInput.classList.add('is-valid');
        siteNameInput.classList.remove('is-invalid');
         alertName.classList.replace('d-block' , 'd-none')
         return true
    }
    else {
        siteNameInput.classList.add('is-invalid');
        siteNameInput.classList.remove('is-valid');
        alertName.classList.replace('d-none' , 'd-block')

         return false
    }


}

function validateUrl() {
    var regexUrl = /^https:\/\/www\.[A-Za-z0-9\-]{4,}(\.com)?$/;
    var siteUrl = urlInput.value;
    var alertUrl = document.getElementById('alertUrl')

    if (regexUrl.test(siteUrl) === true) {
        urlInput.classList.add('is-valid');
        urlInput.classList.remove('is-invalid');
        alertUrl.classList.replace('d-block' , 'd-none')


         return true
    }
    else {
        urlInput.classList.add('is-invalid');
        urlInput.classList.remove('is-valid');
        alertUrl.classList.replace('d-none' , 'd-block')


         return false
    }

}









