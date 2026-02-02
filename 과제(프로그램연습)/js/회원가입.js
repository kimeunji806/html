//input 상자 접근
let uId = document.querySelector('#user-id');
let pw = document.querySelector('#user-pw1');
let pwc = document.querySelector('#user-pw2');

//입력상자에 값이 바뀌는 이벤트 발생하면 이벤트 핸들러 연결
uId.onchange = idCheck;
pw.onchange = pwCheck;
pwc.onchange = pwComp;

// id 길이 체크
function idCheck(){
  let idLen = uId.value.length;
  if(idLen < 3 || idLen > 10){
    alert('3글자 이상 10글자 이하를 입력해주세요');
    uId.select(); //블럭 잡히는 것
  }
}

//비밀번호 길이 체크
function pwCheck(){
  let pwLen = pw.value.length;
  if(pwLen < 4){
    alert('4글자 이상을 입력해주세요');
    pw.value = '';
    pw.focus();
  }
}

// 비밀번호가 맞는지 확인
function pwComp(){
  if(pw.value != pwc.value){
    alert('값이 일치하지 않습니다');
    pwc.value = '';
    pwc.focus();
  }
}