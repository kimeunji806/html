// 입력상자와 버튼에 접근
let book = document.querySelector('#book');
let addBtn = document.querySelector('#add');
let bookList = document.querySelector('#bookList');


// 도서 목록 저장 배열 생성
let books = [];


// 추가 버튼에 클릭 이벤트 연결
addBtn.addEventListener('click',addbook);

//enter 입력시 실행
book.addEventListener('keypress',enterfunc);

function enterfunc(e){
  if(e.keyCode==13){ //대소문자 주의!!!!!
    e.preventDefault(); //미리 정해져있는 기능 사라지게 하는 것
    addbook();
  }
}


// 배열에 도서 목록 추가
function addbook(){
  let bookdata = book.value;
  if(bookdata == ''){
    alert('책제목을 입력하세요');
  }else{
    if(books.indexOf(bookdata) != -1){
      alert('이미 존재하는 책입니다');
    }else{
       books.push(bookdata);
      }
    }
    book.value = '';
    book.focus();
    // console.log(books);
    showFunc();
}

// 문서에 도서목록 출력(<ul><li>)
function showFunc(){
  let node_ul = document.createElement('ul');
  for(let idx in books){
    //<li> 생성
    let node_li = document.createElement('li');
    let node_book = document.createTextNode(books[idx]);
    node_li.appendChild(node_book);

    //<span> 생성
    let node_span = document.createElement('span');
    let text_node = document.createTextNode('삭제');
    node_span.setAttribute('class','del','id', idx);
    node_span.appendChild(text_node);

    //자식추가
    node_li.appendChild(node_span);
    node_ul.appendChild(node_li);
  }
  bookList.innerHTML = '';
  bookList.appendChild(node_ul);
  
  // console.log(list);
  

  //삭제 대상
  let delList = document.querySelectorAll('.del');
  // console.log(delList);
  for(let ele of delList){
    ele.addEventListener('click',delfunc);
  }
}

// 문서에 도서 목록 삭제
function delfunc(){
  let delNum = this.getAttribute('id');
  books.splice(delNum,1);
  showFunc();
}

