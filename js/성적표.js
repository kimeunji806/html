//함수 : 특정한 기능을 하는 명령어 집합
    //함수 정의 : 함수의 내용을 만들어 놓는 것
    //함수 호출 : 함수 실행
    // *스코프(유효범위) : 변수의 사용 범위
    var a = 20;
    let script = 30;
    let result = 999;
    //함수 정의
    function sum(n){
      let result = 0;
      for(let i=1; i<=n; i++){
      result += i;
      }
      return result;
    }
    //함수 실행(호출)
    console.log(sum(5));
    console.log(result);

    //min에서 max까지 합을 구하는 함수 정의
    // let min = 5;
    // let max = 10;
    // result = 0;
    //함수 호출 => 결과 출력
    result2 = sum2(1,2);
    result2 = sum2(10,20);
    console.log(result2);
    
    //함수 정의
    function sum2(start=0,end=0){
      let result = 0;
      for(let i=start; i <= end; i++){
      result += i;
      }
      return result;
    }

    //익명 함수 : 이름이 없는 함수 => 변수에 저장
    const plus = function(a,b){
      return `${a} + ${b} = ${a+b}`;
    }
    console.log(plus(100,200));

    //즉시 실행 함수
    result = (function(a,b){
      return `${a} - ${b} = ${a-b}`;
      })(300,100)
    console.log(result);

    //결과로 함수가 전달
      result = (function(){
        return function(a,b){
          return `${a} - ${b} = ${a-b}`;
        }
     })()
    console.log(result(500,400));
    
     //콜백함수 : 함수의 매개변수의 값으로 전달되는 함수
     //실행순서가 있는 경우 사용
     //커피 주문 => 커피 완성
     //커피완성 함수
     //선언함수
     //function done(coffee){
     //   console.log(`${coffee} 준비 완료`);
     // }
     //익명함수
    //  const done = function(coffee){
    //   console.log(`${coffee} 준비 완료`);
    //  }

     //화살표 함수 (function : =>) 간략하게 표현
     //익명함수만 화살표로 변경
      const done = (coffee) => {
      console.log(`${coffee} 준비 완료`);
     }

     //커피 주문 함수
     function order(coffe, callback){
      console.log(`${coffe} 주문 접수`);
      setTimeout(function(){
        callback(coffe);
      }, 2000)
     }

     order('아메리카노', done);
     order('라떼', done);
     order('에스프레소', done);


     //펼침연산자(...변수명)
     //배열의 합
    //  let nums = [10,20,30,40,50,60,70];
    //  let num = 0;
    //  function sum3(...a){ //a = [10,20,30,40,50,60,70]
    //   //합을 구하기
    //   for(let i=0; i < a.length; i++){
    //     num += a[i];
    //   }
    //   //결과 리턴
    //   return num;
    //  }
    //  console.log(`배열의 합 ${sum3(...nums)}`) //sum3(10,20,30,40,50,60,70)

     let nums = [10,20,30,40,50,60,70];
     function sum3(x,y,...a){ //x=10, y=20, a = [10,20,30,40,50,60,70]
      //합을 구하기
      let num = x+y;
      for(let i=0; i < a.length; i++){
        num += a[i];
      }
      //결과 리턴
      return num;
     }
     console.log(`배열의 합 ${sum3(...nums)}`) //sum3(10,20,30,40,50,60,70)


     //성적처리 함수
     //이름, 국어, 영어, 수학 입력
     //총점, 평균, 등급 계산
     //이름 총점 평균 등급 출력
     function sungjuk(name,kor,eng,mat){
       let tot = kor+eng+mat;
       let avg = parseInt(tot / 3);
       let grade = '';

       switch(parseInt(avg / 10)){
        case 10 : 
        case  9 : grade = 'A'; break;
        case  8 : grade = 'B'; break;
        case  7 : grade = 'C'; break;
        case  6 : grade = 'D'; break;
        case  5 : grade = 'E'; break;
        default : grade = 'F'; 
       }

       return`
       <tr>
        <td>${name}</td>
        <td>${tot}</td>
        <td>${avg}</td>
        <td>${grade}</td>
        </tr>
       `
      }

       //함수호출
       let scoreTable = `
       <caption>성적표</caption>
       <table>`;
        scoreTable += `
        <tr>
          <td>이름</td>
          <td>총점</td>
          <td>평균</td>
          <td>등급</td>
        </tr>`

       scoreTable+=sungjuk('호두', 80, 75, 90);
       scoreTable+=sungjuk('곰치', 90, 88, 99);
       scoreTable+=sungjuk('네모', 100, 85, 94);
       scoreTable += `</table>`;

        document.write(scoreTable);

       //   if(avg >= 90) {return 'A'}
       //   else if(avg >= 80) {return 'B'}
       //   else{ return 'C'}
       //  }
