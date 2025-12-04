function grade_percentage(){


    let percentage = document.getElementById("percentage").value

    console.log(percentage)

    result = ""

    if(percentage > 100){
        result = "Invalid percentage"
    }

    else if(percentage < 0){
        result = "Invalid percentage"
    }

    else if(percentage >= 80 ){
        result = "A1 Grade"
    }

        else if(percentage >= 70 && percentage < 80){
        result = "A Grade"
    }

        else if(percentage >= 60 && percentage < 70){
        result = "B Grade"
    }

        else if(percentage >= 50 && percentage <60){
        result = "C Grade"
    }

        else if(percentage >= 40 && percentage < 50){
        result = "D Grade"
    }

        else if(percentage < 40){
        result = "Fail"
    }

    document.getElementById("paragraph").innerText = result
}

