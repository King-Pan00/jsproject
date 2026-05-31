
let input_search = document.getElementById('input_search');
let icon_items = document.getElementsByClassName('icon-item');

input_search.onfocus = function() {

    for(let item of icon_items) {
        item.style.display = 'none';
    }

    this.style.width = '100%';
}

input_search.onblur = function() {

    for(let item of icon_items) {
        item.style.display = 'block';
    }

    this.style.width = '100%';
}

 let nav = document.getElementById('nav')



window.onscroll = function () {
    if(window.pageYOffset > 400) {
        nav.classList.add('bg')
    }
    else {
        nav.classList.remove('bg')
    }
}

let little_icon = document.getElementById('little-icon');
let navbar_menu = document.getElementById('navbar-menu');

little_icon.onclick = function() {
    navbar_menu.classList.toggle('active');

    if (navbar_menu.classList.contains('active')) {
        this.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        this.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
}

// Slider js

let next_btn = document.getElementById('next-btn');
let sliders = document.getElementsByClassName('sider')
let prev_btn = document.getElementById('prev-btn');
let slider_no = 1;

next_btn.onclick = 
function next() {
    document.getElementById('sider' + slider_no).classList.remove('active')

    slider_no ++ 
    if(slider_no > sliders.length) {
        slider_no = 1
    }

    document.getElementById('sider' + slider_no).classList.add('active')
    console.log(slider_no)
}

prev_btn.onclick = 
function prev() {
    document.getElementById('sider' + slider_no).classList.remove('active')

    slider_no -- 
    if(slider_no < 1) {
        slider_no = sliders.length
    }

    document.getElementById('sider' + slider_no).classList.add('active')
}


// product filter js

let all_btn = document.getElementById('all-btn');
let cloths_btn = document.getElementById('cloths-btn');
let shoes_btn = document.getElementById('shoes-btn');
let watch_btn = document.getElementById('watch-btn');




let cloths_card = document.getElementsByClassName('cloths');
let shose_card = document.getElementsByClassName('shose');
let watch_card = document.getElementsByClassName('watch');

all_btn.onclick = function () {

     for (let item of cloths_card) {
        item.style.display = 'block';
    }

    for (let item of shose_card) {
        item.style.display = 'block';
    }

    for (let item of watch_card) {
        item.style.display = 'block';
    }
     
    this.classList.add('active')
    cloths_btn.classList.remove('active')
    shoes_btn.classList.remove('active')
    watch_btn.classList.remove('active')
}

cloths_btn.onclick = function () {

     for (let item of cloths_card) {
        item.style.display = 'block';
    }

    for (let item of shose_card) {
        item.style.display = 'none';
    }

    for (let item of watch_card) {
        item.style.display = 'none';
    }

    this.classList.add('active')
    all_btn.classList.remove('active')
    shoes_btn.classList.remove('active')
    watch_btn.classList.remove('active')
}

shoes_btn.onclick = function () {
    for (let item2 of cloths_card) {
        item2.style.display = 'none'
    }
    for (let item2 of watch_card) {
        item2.style.display = 'none'
    }

    for (let item2 of shose_card) {
        item2.style.display = 'block'
    }

     this.classList.add('active')
    all_btn.classList.remove('active')
    cloths_btn.classList.remove('active')
    watch_btn.classList.remove('active')
}

watch_btn.onclick = function () {
    for (let item3 of cloths_card) {
        item3.style.display = 'none'

    }
    for (let item3 of shose_card) {
        item3.style.display = 'none'
    }

      for (let item3 of watch_card) {
        item3.style.display = 'block'
    }

     this.classList.add('active')
    all_btn.classList.remove('active')
    cloths_btn.classList.remove('active')
    all_btn.classList.remove('active')
}
