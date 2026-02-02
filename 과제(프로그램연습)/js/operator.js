let add = document.querySelector("#add");
let sub = document.querySelector('#sub');
let multy = document.querySelector('#multy');
let divid = document.querySelector('#divid');
let su1 = document.querySelector('#num1');
let su2 = document.querySelector('#num2');
let result = document.querySelector('#result');
    
add.onclick = function(){
let a_result = Number(su1.value) + Number(su2.value);
result.value = a_result;
}

sub.onclick = function(){
let s_result = su1.value - su2.value;
result.value = s_result;
}

multy.onclick = function(){
let m_result = su1.value * su2.value;
result.value = m_result;
}