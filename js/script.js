
let title=document.getElementById('title')
let price=document.getElementById('price')
let taxes=document.getElementById('taxes')
let ads=document.getElementById('ads')
let discound=document.getElementById('discound')
let total=document.getElementById('total')
let count=document.getElementById('count')
let category=document.getElementById('category')
let submit=document.getElementById('submit')
console.log(title,price,taxes,ads,discound)
//get total
function gettotal(){
//   console.log('done')
    if(price.value !='')
    {
        let result=(+price.value + +taxes.value+ +ads.value)- 
        +discound.value;
        total.innerHTML = result;
        total.style.backgroundColor='green';
    }
    else{
        total.innerHTML=' ';
         total.style.backgroundColor='red';
    }
}
//creat product
let datapro;
if(localStorage.product!=null){
    datapro=JSON.parse(localStorage.product)
}
else{
    datapro=[];
}

submit.onclick=function(){
  let newpro ={
    title:title.value,
    price:price.value,
    taxes:taxes.value,
    ads:ads.value,
    discound:discound.value,
    total:total.innerHTML,
    count:count.value,
    category:category.value,
  }
  //save local storage
  datapro.push(newpro)
  localStorage.setItem('product',  JSON.stringify(datapro))
  cleardata()
  console.log(newpro)
}
//clear inputs
//لما بضغط علي create البيانات بتتمسح 
function cleardata(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discound.value='';
    total.innerHTML='';
    count.value='';
    category.value='';
}
//read
function showdata(){
    let table=''
    for(let i=0; i< datapro.length;i++ ){
        table +=`
                    <tr>
                        <td>${i}</td>
                        <td>${datapro[i].title}</td>
                        <td>${datapro[i].price}</td>
                        <td>${datapro[i].taxes}</td>
                        <td>${datapro[i].ads}</td>
                        <td>${datapro[i].discound}</td>
                        <td>${datapro[i].total}</td>
                        <td>${datapro[i].category}</td>
                       <td><button id="update">update</button></td>
                        <td><button  onclick="deletdata(${i})" id="delet">delet</button></td>
                    </tr>
        `
        // table=datapro[i]
        // console.log(table)
       

    }
    let btndelet=document.getElementById('deletall');
    if(datapro.length > 0){
        btndelet.innerHTML = `
        <button onclick="deleteall()"> Delet All</button>
        `   
    }
    else{
        btndelet.innerHTML =' ';
    }
   document.getElementById('tbody').innerHTML = table;
}
cleardata()
showdata()
  

//delet
function deletdata(i){
  datapro.splice(i,1)
  localStorage.product = JSON.stringify(datapro)
  showdata()
}
///delet all
   function deleteall(){
    localStorage.clear()
    datapro.splice(0)
    showdata()
   }
//count









//get total
//creat product
//save local storage
//clear inputs
//read
//delet
//count
//update
//search
//clean data