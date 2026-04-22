$(document).ready(function(){

    let current = 0;
    let steps = $(".step");
    let progress = $(".progress-bar");

    function showStep(index){
        steps.removeClass("active");
        steps.eq(index).addClass("active");
        let percent = ((index+1)/steps.length)*100;
        progress.css("width", percent + "%");
    }

    function validateField(field){
        let value = field.val().trim();
        let id = field.attr("id");

        if(id === "name"){
            let nameRegex = /^[A-Za-z ]+$/;
            if(!nameRegex.test(value)){ field.removeClass("success").addClass("error"); return false; }
        }
        if(id === "email"){
            let emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
            if(!emailRegex.test(value)){ field.removeClass("success").addClass("error"); return false; }
        }
        if(id === "phone"){
            let phoneRegex = /^[0-9]{10}$/;
            if(!phoneRegex.test(value)){ field.removeClass("success").addClass("error"); return false; }
        }
        if(id === "activity"){
            let activityRegex = /^[0-9 ]+$/;
            if(!activityRegex.test(value)){ field.removeClass("success").addClass("error"); return false; }
        }
        if(value === ""){ field.removeClass("success").addClass("error"); return false; }
        field.removeClass("error").addClass("success");
        return true;
    }

    $("#phone").on("input", function(){ this.value = this.value.replace(/[^0-9]/g,'').slice(0,10); });
    $("#activity").on("input", function(){ this.value = this.value.replace(/[^0-9]/g,''); });

    $("input").keyup(function(){ validateField($(this)); });
    $("input").blur(function(){ validateField($(this)); });
    $("textarea").keyup(function(){ validateField($(this)); });
    $("select").change(function(){ validateField($(this)); });

    $(".next").click(function(){
        let valid = true;
        let nameVal = $("#name").val().trim();
        let emailVal = $("#email").val().trim();
        steps.eq(current).find("input,textarea,select").each(function(){
            if(!validateField($(this))){ valid = false; }
        });
        if(current === 0){
            if(/\d/.test(nameVal)){ alert("Name should not contain numbers!"); valid = false; }
            if(!emailVal.endsWith("@gmail.com")){ alert("Email must end with @gmail.com"); valid = false; }
        }
        if(valid){ current++; showStep(current); }
        else { alert("Please correct the highlighted errors."); }
    });

    $(".prev").click(function(){ current--; showStep(current); });

    // SUBMIT — fixed (removed invalid req.body log, added proper error handling)
    $("#form").submit(function(e){
        e.preventDefault();

        let valid = true;
        $("#form input, #form textarea, #form select").each(function(){
            if(!validateField($(this))){ valid = false; }
        });
        if(!valid){ alert("Please correct all errors before submitting."); return; }

        let formData = {
            name:     $("#name").val(),
            email:    $("#email").val(),
            password: $("#password").val(),
            age:      $("#age").val(),
            phone:    $("#phone").val(),
            gender:   $("#gender").val(),
            goal:     $("#goal").val(),
            medical:  $("#medical").val(),
            dietType: $("#dietType").val(),
            height:   $("#height").val(),
            weight:   $("#weight").val(),
            activity: $("#activity").val(),
            allergy:  $("#allergy").val(),
            address:  $("#address").val()
        };

        console.log("SENDING DATA:", formData);
        $("#submitBtn").text("Submitting...").prop("disabled", true);

        $.ajax({
            url: "/submit",
            type: "POST",
            data: formData,
            success: function(response){
                let fields = [
                    { label: "Full Name",      value: formData.name },
                    { label: "Email",          value: formData.email },
                    { label: "Age",            value: formData.age + " years" },
                    { label: "Phone",          value: formData.phone },
                    { label: "Gender",         value: formData.gender },
                    { label: "Health Goal",    value: formData.goal },
                    { label: "Diet Type",      value: formData.dietType },
                    { label: "Height",         value: formData.height + " cm" },
                    { label: "Weight",         value: formData.weight + " kg" },
                    { label: "Activity Level", value: formData.activity + " steps/day" },
                    { label: "Food Allergies", value: formData.allergy },
                    { label: "Address",        value: formData.address },
                    { label: "Medical Notes",  value: formData.medical }
                ];
                let outputHTML = "";
                fields.forEach(function(f){
                    outputHTML += "<p><b>" + f.label + "</b>" + (f.value || "—") + "</p>";
                });
                $("#output").html(outputHTML);
                $("#formCard").slideUp(400, function(){ $("#result").slideDown(500); });
                console.log("Data saved in MongoDB");
            },
            error: function(xhr, status, err){
                console.error("Submit error:", status, err);
                alert("Error saving data! Please try again.");
                $("#submitBtn").text("🚀 Submit My Profile").prop("disabled", false);
            }
        });
    });

});
