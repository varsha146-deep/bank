let register =localStorage.getItem('Register')
 
head1.innerHTML=`Bank ${registerid}`;
 

// // function login


// function registerid(){

//     window.location="./dom1appli.html"
//     username=unamed.value
//     Accountno=uname.value 
//     password=pswd.value
//     localStorage.setItem("",username)

// }
//  if(localStorage.getItem("Register")){
//      alert("succesfully registerd")
//  }else{
//      localStorage.getItem("Registerd")
//      alert("unvalid ")


//  }

function registeronclick() {
    // get values from inputs
    let username = document.getElementById("unamed").value;
    let accountNo = document.getElementById("uname").value;
    let password = document.getElementById("pswd").value;

    if(username === "" || accountNo === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    // save data in localStorage
    localStorage.setItem("RegisterUsername", username);
    localStorage.setItem("RegisterAccount", accountNo);
    localStorage.setItem("RegisterPassword", password);

    alert("Successfully registered!");  // show notification
    window.location = "./dom1app.html"; // redirect after registration
}

// Optional: show bank name if already registered
let registerid = localStorage.getItem("RegisterUsername");
if(registerid) {
    // make sure you have an element with id="head1" in dom1appli.html
    console.log(`Bank ${registerid}`);
}
