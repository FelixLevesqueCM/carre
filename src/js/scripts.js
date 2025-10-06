let c1flipped = false;
let c2flipped = false;
let c3flipped = false;
let c4flipped = false;
let c5flipped = false;

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("carte1").addEventListener("click", function() {
        console.log("click");
        if (c1flipped == false) {
            c1flipped = true;
            document.getElementById("back1").classList.remove("d-none");
            document.getElementById("front1").classList.add("d-none");
        } else if (c1flipped == true) {
            c1flipped = false;
            document.getElementById("back1").classList.add("d-none");
            document.getElementById("front1").classList.remove("d-none");
        }
        console.log(c1flipped)
        return c1flipped;
    });
});

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("carte2").addEventListener("click", function() {
        console.log("click");
        if (c1flipped == false) {
            c1flipped = true;
            document.getElementById("back2").classList.remove("d-none");
            document.getElementById("front2").classList.add("d-none");
        } else if (c1flipped == true) {
            c1flipped = false;
            document.getElementById("back2").classList.add("d-none");
            document.getElementById("front2").classList.remove("d-none");
        }
        console.log(c1flipped)
        return c1flipped;
    });
});

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("carte3").addEventListener("click", function() {
        console.log("click");
        if (c1flipped == false) {
            c1flipped = true;
            document.getElementById("back3").classList.remove("d-none");
            document.getElementById("front3").classList.add("d-none");
        } else if (c1flipped == true) {
            c1flipped = false;
            document.getElementById("back3").classList.add("d-none");
            document.getElementById("front3").classList.remove("d-none");
        }
        console.log(c1flipped)
        return c1flipped;
    });
});

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("carte4").addEventListener("click", function() {
        console.log("click");
        if (c1flipped == false) {
            c1flipped = true;
            document.getElementById("back4").classList.remove("d-none");
            document.getElementById("front4").classList.add("d-none");
        } else if (c1flipped == true) {
            c1flipped = false;
            document.getElementById("back4").classList.add("d-none");
            document.getElementById("front4").classList.remove("d-none");
        }
        console.log(c1flipped)
        return c1flipped;
    });
});

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("carte5").addEventListener("click", function() {
        console.log("click");
        if (c1flipped == false) {
            c1flipped = true;
            document.getElementById("back5").classList.remove("d-none");
            document.getElementById("front5").classList.add("d-none");
        } else if (c1flipped == true) {
            c1flipped = false;
            document.getElementById("back5").classList.add("d-none");
            document.getElementById("front5").classList.remove("d-none");
        }
        console.log(c1flipped)
        return c1flipped;
    });
});
