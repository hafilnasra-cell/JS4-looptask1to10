for (let i = 1; i <= 10; i++) {
    let marks = Math.floor(Math.random() * 101);
    if (marks >= 75) {
        console.log("Students " + i + ": " + marks + "Distinction");
    } else if (marks >= 50) {
        console.log("Stuents " + i + ": +" + marks + "pass");
    } else {
        console.log("Students " + i + ": +" + marks + "Fail");
    }
}

