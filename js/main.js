

var siteName;
var siteUrl;

function saveBookMark() {
  var siteNameInput = document.getElementById('siteName');
  var siteUrlInput = document.getElementById('siteUrl');

  var siteName = siteNameInput.value;
  var siteUrl = siteUrlInput.value;

  if (validate(siteNameInput) && validate(siteUrlInput)) {
    var bookMark = {
      name: siteName,
      url: siteUrl
    };

    var bookmarks = [];

    if (localStorage.getItem('bookmarks') !== null) {
      bookmarks = JSON.parse(localStorage.getItem('bookmarks'));
    }

    bookmarks.push(bookMark);
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));

    siteNameInput.value = '';
    siteUrlInput.value = '';
    siteNameInput.classList.remove("is-valid", "is-invalid");
    siteUrlInput.classList.remove("is-valid", "is-invalid");

    displayBookmark();
  }
}

function displayBookmark(){

var bookmarks=JSON.parse(localStorage.getItem('bookmarks'));
var tableBody= document.getElementById('displayBookmark');
var htmlBody='';
for (let i = 0; i < bookmarks.length; i++) {
    
    htmlBody+=`
    <tr class="pb-3">
<td class="pb-3">${i+1}</td>
<td class="pb-3">${bookmarks[i].name}</td>
<td class="pb-3"><a  class="btn btn-primary" href="${bookmarks[i].url}"> <i class="fa-solid fa-eye pe-2"::before></i>Visit</a></td>
<td class="pb-3"><button class="btn btn-danger  "  onclick="deleteBookmark(${i})"> <i class="fa-solid fa-trash-can"></i> Delete</button></td>

</tr>
    
    
    `
    
}
tableBody.innerHTML=htmlBody;

}
window.onload = function () {
    displayBookmark();
  }
  


  function deleteBookmark(i){
    
        var bookmarks=JSON.parse(localStorage.getItem('bookmarks'));
        
                bookmarks.splice(i,1);
                
            
        
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
            displayBookmark();
        
          }

                // another way by sending url
                // function deleteBookmark(url){
                //     var bookmarks=JSON.parse(localStorage.getItem('bookmarks'));
                //     for (let i = 0; i < bookmarks.length; i++) {
                //         if (bookmarks[i].url=== url) {
                    
                //             bookmarks.splice(i,1);
                            
                //         }
                        
                //     }
                //     localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
                //         displayBookmark();
                    
                //       }
   function validate(element){
    // var siteName = document.getElementById("siteName");
var regex={
  siteName:/^[a-zA-Z]{4,10}$/,
  siteUrl: /^(https?:\/\/)?([\w\-]+\.)+[a-zA-Z]{2,}(\/\S*)?$/
}

if (regex[element.id].test(element.value)) {
  element.classList.remove("is-invalid");
    element.classList.add("is-valid");
    element.nextElementSibling.classList.add('d-none')
    return true;
}else{
  element.classList.remove("is-valid");
  element.classList.add('is-invalid')
  element.nextElementSibling.classList.remove('d-none')
return false;

}


   }
