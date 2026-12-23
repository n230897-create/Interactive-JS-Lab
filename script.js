console.log("Welcome to Interactive JavaScript Lab!");
alert("Welcome to Interactive JavaScript Lab!");
var studentName = "Renuka";
let subject = "JavaScript";
const college = "RGUKT Nuzvid";
console.log("Student Name:", studentName);
console.log("Subject:", subject);
console.log("College:", college);
function showMessage() {
    alert("Welcome! Let's learn JavaScript together!");
}
function showScope() {
    let globalMessage = college;
    let functionSubject = "JavaScript";
    let topic;
    {
        let blockTopic = "Variables and Scope";
        topic = blockTopic;
    }
    function innerFunction() {
        return "College: " + globalMessage +
               "<br>Subject: " + functionSubject;
    }
    document.getElementById("scopeOutput").innerHTML =
        "<p><b>Global Scope:</b> " + globalMessage + "</p>" +
        "<p><b>Function Scope:</b> " + functionSubject + "</p>" +
        "<p><b>Block Scope:</b> " + topic + "</p>" +
        "<p><b>Lexical Scope:</b><br>" + innerFunction() + "</p>";
}
function showFunctions(){
    function add(a,b){
        return a+b;
    }
let result = add(10,20);
document.getElementById("functionOutput").innerHTML= "<p>Function Declaration Output:</p>" +result;
}
function runVariables() {
    var name = "Renuka";
    name = "Student";

    let age = 20;
    age = 21;

    const college = "RGUKT Nuzvid";

    document.getElementById("variableOutput").innerHTML =
        "Name: " + name + "<br>" +
        "Age: " + age + "<br>" +
        "College: " + college;
}