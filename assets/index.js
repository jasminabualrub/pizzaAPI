const xhr= new XMLHttpRequest();
//console .log (xhr);
xhr.open("GET","https://forkify-api.herokuapp.com/api/search?q=pizza");
xhr.send();
xhr.onreadystatechange=function(){
    if(xhr.readyState == 4){
  const response=JSON.parse(xhr.responseText);
  const count=response.count;
  const data=response.recipes;
  console.log(data);
    const result=data.map((e)=>{
      return `
      <div class="col-md-4">
      <div class="recipe  justify-content-center align-items-end  h-75">
     
       <h3 class="fs-5 mb-2 text-center">${e.title}</h3>
       <img src="${e.image_url}" class="img-fluid w-100 h-50"/>
        </div>
      </div>
      `
    }).join(' ');
    document.querySelector( ".posts .row" ).innerHTML=result;
    
}
}
