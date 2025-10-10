var siteName = document.getElementById("inputName")
var siteURL = document.getElementById("inputURL")
var tableBody = document.getElementById("tableBody")
var siteNameError = document.getElementById('siteNameError')
var siteURLError = document.getElementById('siteURLError')
var tableBody = document.getElementById("tableBody")
var bookmarkInputs = {
    regexName:/^[a-zA-Z0-9]{3,}$/,
    regexURL:/^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/
}
//-----save to local storage-----
var bookmarkList = JSON.parse(localStorage.getItem('bookmarks')) || []
displayBookmark()

//--------add bookmark button----
function addBookmark(){
    var isNameValid = validationInfo(bookmarkInputs.regexName, siteName);
    var isUrlValid = validationInfo(bookmarkInputs.regexURL, siteURL);

    siteNameError.style.display = isNameValid ? 'none' : 'block';
    siteURLError.style.display = isUrlValid ? 'none' : 'block';

    if(isNameValid && isUrlValid){
        var bookmark = 
    {
        bookmarkName: siteName.value,
        bookmarkURL: siteURL.value
    }
    bookmarkList.push(bookmark)
    localStorage.setItem('bookmarks', JSON.stringify(bookmarkList))
    console.log(bookmarkList)
    displayBookmark()
    resetBookmark()
    }
    
}
//--------display bookmark------
function displayBookmark(){
    var display = ``
    for(var i=0; i<bookmarkList.length; i++){
        var bookmark = bookmarkList[i]
        display += ` <tr>
                    <td>0${i+1}</td>
                    <td>${bookmark.bookmarkName}</td>
                    <td>
                        <a href="${bookmark.bookmarkURL}"role="button" class="btn btn-success" target=""_blank >
                            <i class="fa-solid fa-eye"></i>
                            Visit
                        </button>
                    </td>
                    <td>
                        <button class="btn btn-danger" onclick="deleteBookmark(${i})">
                            <i class="fa-solid fa-trash-can"></i>
                            Delete
                        </button>
                    </td>
                </tr>`
    }   
    tableBody.innerHTML = display
}

//--------reset function--------
function resetBookmark(){
    siteName.value = ""
    siteURL.value = ""
}
//------delete bookmark--------
function deleteBookmark(index){
    bookmarkList.splice(index, 1)
    localStorage.setItem('bookmarks', JSON.stringify(bookmarkList));
    displayBookmark()
}


//--------validation---------
function validationInfo(regex, inputElement){
if(regex.test(inputElement.value)){
        inputElement.classList.add("is-valid")
        inputElement.classList.remove("is-invalid")
        return true
    }
    else{
        inputElement.classList.add("is-invalid")
        inputElement.classList.remove("is-valid")
        return false
    }
}

