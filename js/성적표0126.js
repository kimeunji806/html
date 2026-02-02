//성적표 만들기
    //학생 hong, sung, lee 객체 만들기
    //학생의 속성, 이름, 국어점수, 영어점수, 수학점수
    //메소드 : 총점, 평균 구하는 메소드 작성

    //학생 객체 생성자 함수
    function Student(name,kor,eng,math,java){
      this.name = name,
      this.kor = kor,
      this.eng = eng,
      this.math = math,
      this.java = java
    }

    //생성자 함수의 공통 공간에 생성
    //->모든 인스턴스(객체)가 사용하도록 함(메모리 공간 효율적 사용가능)
    Student.prototype.getsum = function(){
        return this.kor+this.eng+this.math+this.java;
      },
    Student.prototype.getavg = function(){
        return parseInt(this.getsum()/4);
      }
      
      Student.prototype.sungjuk = function(){
        let grade = '';
        switch(parseInt(this.getavg()/10)){
        case 10 : 
        case 9 : grade = 'A'; break;
        case 8 : grade = 'B'; break;
        case 7 : grade = 'C'; break;
        case 6 : grade = 'D'; break;
        default : grade = 'F';
      }
      return grade;
    }

    //배열에 학생객체 저장
    let students = [
      new Student('홍길동', 100,60,80,90),
      new Student('성춘향',88,90,100,92),
      new Student('이몽룡',99,70,88,90),
      new Student('김호두', 100,98,95,100),
      new Student('이곰치',100,100,100,100)
    ];
    console.log(students);
    console.log(students[0] instanceof Student);
    
    let person = {
      name : '아무개'
    }
    console.log(person instanceof Student);


    //석차구하기(중첩 반복문 사용)
    for(let i=0; i<Student.length; i++){
      students[i].rank = 1; //각 배열을 1로 지정
    };

    let rank = 0; //랭크 선언
    for(let i=0; i<Student.length; i++){ //배열 길이보다 i가 작으면 i하나씩 증가(i=1, 1등으로 부여)
      for(let j=0; j<Student.length; j++){ //배열 길이보다 j가 작으면 j하나씩 증가
        if(students[i].getsum()<students[j].getsum()){ //i배열의 총점<j배열의 총점
          students[i].rank++ //i 배열에 1씩 증가(순위 차등 부여)
        }
      }
    }



      for(let i=0; i<students.length; i++){
        document.write(`<p>${students[i].name} : ${students[i].getsum()} : ${students[i].getavg()}</p>`)
      }
      //문서에 표로 작성
      //과목 추가 : java - 속성 추가
      //등급 추가 : A, B, C, D, F - 메소드 추가
      //학생 데이터 5명 - 객체 데이터 추가
      //css 작성 표 디자인
      //css, js 외부파일로 저장 -> 연결
      //총점을 이용해서 석차 구하기
        //석차 구해서 rank(key) 에 추가

      //문서에 표 출력
      let layout = `
        <table>
         <caption>성적표</caption>
         <tr>
          <th>이름</th>
          <th>총점</th>
          <th>평균</th>
          <th>등급</th>
          <th>석차</th>
         </tr>
         `;
      for(let i=0; i<students.length; i++){
        layout += `<tr>`
        layout += `
        <td>${students[i].name}</td>
        <td>${students[i].getsum()}</td>
        <td>${students[i].getavg()}</td>
        <td>${students[i].sungjuk()}</td>
        <td>${students[i].rank}</td>
        `
        layout += '</tr>';
      }
      layout +='</table>';
      document.write(layout);