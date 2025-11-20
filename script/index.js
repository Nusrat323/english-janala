//FAQbutton

document.getElementById('faqButton').addEventListener('click', function(){
    document.getElementById('faq').scrollIntoView({behavior : 'smooth'});
});

//vocabulary
document.getElementById('wordButton').addEventListener('click', function(){
    document.getElementById('vocabulary').scrollIntoView({behavior : 'smooth'});
});


//all data 
const loadcatagory = async()=>{
    const response = await fetch('https://openapi.programming-hero.com/api/levels/all');
    const data = await response.json();
    showCategory(data.data)
}

const showCategory=(data) =>{
    data.forEach((element) =>{
       
        const categoryContainer= document.getElementById('category-container')
        const div = document.createElement('div');
        div.innerHTML=`
        <button onclick="loadWords('${element.level}')" class="btn border-1 bg-white border-blue-500 text-blue-600"><i class="fa-solid fa-book-open"></i>Lesson-${element.level_no
        }</button>`

        categoryContainer.appendChild(div)
    });

};

loadcatagory()


