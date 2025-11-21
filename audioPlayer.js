var len = document.querySelectorAll(".myButton").length;
for (var i = 0; i < len; i++) {
    var myvar = document.querySelectorAll(".myButton")[i];
    myvar.addEventListener("click", function () {
        var text = this.innerHTML;
        console.log(text);

        switch (text) {
            case "1":
                var audio = new Audio("song/1.mp3");
                audio.play();
                break;
            case "2":
                var audio = new Audio("song/2.mp3");
                audio.play();
                break;
            case "3":
                var audio = new Audio("song/3.mp3");
                audio.play();
                break;


            default:
                document.write("Invalid Button !!!");
        }
    });
}
