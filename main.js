  function showresults() {

            let telugu = document.querySelector("#telugu").value;
            let english = document.querySelector("#english").value;
            let maths = document.querySelector("#maths").value;
            let science = document.querySelector("#science").value;
            let social = document.querySelector("#social").value;


            let to = parseFloat(telugu) + parseFloat(english) + parseFloat(maths) + parseFloat(science) + parseFloat(social);
            let per = (to * 100) / 500;

            if (per >= 95) {
                document.querySelector(".gra").innerHTML = "A+";
            } else if (per >= 85) {
                document.querySelector(".gra").innerHTML = "A";
            } else if (per >= 75) {
                document.querySelector(".gra").innerHTML = "B";
            } else if (per >= 65) {
                document.querySelector(".gra").innerHTML = "B+";
            } else if (per >= 55) {
                document.querySelector(".gra").innerHTML = "C";
            } else if (per >= 45) {
                document.querySelector(".gra").innerHTML = "C+";
            } else {
                document.querySelector(".gra").innerHTML = "you are fail";
            }
            document.querySelector(".per").innerHTML = per;
            document.querySelector(".to").innerHTML = to;

            if (per > 50) {
                document.querySelector(".showresults h2").innerHTML="you are pass";
                } else {
                    document.querySelector(".showresults h2").innerHTML="you are fail";

            }
        }  