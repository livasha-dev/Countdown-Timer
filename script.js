let countdown;

function startTimer(){

    const userDate=document.getElementById("dateTime").value;

    if(userDate===""){

        alert("Please select date and time");
        return;

    }

    const targetDate=new Date(userDate).getTime();

    clearInterval(countdown);

    countdown=setInterval(function(){

        const now=new Date().getTime();

        const distance=targetDate-now;

        if(distance<=0){

            clearInterval(countdown);

            document.getElementById("days").innerHTML="00";
            document.getElementById("hours").innerHTML="00";
            document.getElementById("minutes").innerHTML="00";
            document.getElementById("seconds").innerHTML="00";

            document.getElementById("message").innerHTML="🎉 Time's Up!";

            return;

        }

        const days=Math.floor(distance/(1000*60*60*24));

        const hours=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

        const minutes=Math.floor((distance%(1000*60*60))/(1000*60));

        const seconds=Math.floor((distance%(1000*60))/1000);

        document.getElementById("days").innerHTML=String(days).padStart(2,'0');
        document.getElementById("hours").innerHTML=String(hours).padStart(2,'0');
        document.getElementById("minutes").innerHTML=String(minutes).padStart(2,'0');
        document.getElementById("seconds").innerHTML=String(seconds).padStart(2,'0');

    },1000);

}

function resetTimer(){

    clearInterval(countdown);

    document.getElementById("dateTime").value="";

    document.getElementById("days").innerHTML="00";
    document.getElementById("hours").innerHTML="00";
    document.getElementById("minutes").innerHTML="00";
    document.getElementById("seconds").innerHTML="00";

    document.getElementById("message").innerHTML="";

}