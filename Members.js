const Submission = document.querySelector(".SubmitBtn")
const namebarr = document.querySelector(".namebar")
const rolebarr = document.querySelector(".rolebar")
const biobarr = document.querySelector(".biobar")
const urlbarr = document.querySelector(".urlbar")




let currentedit = null;



Submission.addEventListener('click', function (e) {
    e.preventDefault();
    if (namebarr.value === "" || biobarr.value === "" || rolebarr.value === "" || urlbarr.value === "") {
        alert("Please Fill All Feilds");
        return;
    }

    if (currentedit) {
        const Changes = currentedit;

        Changes.querySelector(".secondnameee").innerHTML = namebarr.value;
        Changes.querySelector(".secondroleee").innerHTML = rolebarr.value;
        Changes.querySelector(".secondbiooo").innerHTML = biobarr.value;
        Changes.querySelector(".secondpictureee").src = urlbarr.value;

        currentedit = null;
        Submission.innerHTML = "Submit"; // reset back
        refresh();
    } else {
        // Add new
        NewId();
        refresh();
    }
})



function update() {
    if (namebarr.value != "") {
        secondnamee.innerHTML = namebarr.value;
    }
    if (biobarr.value != "") {
        secondbiooo.innerHTML = biobarr.value;
    }
    if (rolebarr.value != "") {
        secondroleee.innerHTML = rolebarr.value;
    }
    if (urlbarr.value != "") {
        secondurl.src = urlbarr.value;
    }
}






function refresh() {
    namebarr.value = ""
    biobarr.value = ""
    rolebarr.value = ""
    urlbarr.value = ""
}




function NewId() {

    const divv = document.createElement("div");
    divv.id = "id2"

    const secondnamee = document.createElement("p");
    secondnamee.classList.add("secondnameee");
    secondnamee.innerHTML = namebarr.value;

    const secondbiooo = document.createElement("p");
    secondbiooo.classList.add("secondbiooo");
    secondbiooo.innerHTML = biobarr.value;

    const secondroleee = document.createElement("p");
    secondroleee.classList.add("secondroleee");
    secondroleee.innerHTML = rolebarr.value;

    const secondurl = document.createElement("img");
    secondurl.classList.add("secondpictureee");
    secondurl.src = urlbarr.value;
    secondurl.onerror = () => {
        secondurl.src = "Error Icon1.jpeg";
    };

    // buttons
    const divv2 = document.createElement("div");
    divv2.classList.add("btn-container");
    const DeleteBtn = document.createElement("button");
    DeleteBtn.innerHTML = "❌";
    DeleteBtn.id = "deleteid";
    const EditBtn = document.createElement("button");
    EditBtn.innerHTML = "📝"; EditBtn.id = "editid";
    EditBtn.classList.add("btnedits");
    DeleteBtn.classList.add("btnedits");

    

    divv.appendChild(secondurl);
    divv.appendChild(secondnamee);
    divv.appendChild(secondroleee);
    divv.appendChild(secondbiooo);
    divv2.appendChild(DeleteBtn);
    divv2.appendChild(EditBtn);





    DeleteBtn.addEventListener("click", function () {

        divv.classList.add("fade-out");
        divv2.remove();
        setTimeout(() => {
            divv.remove();
        }, 500);
    })

    EditBtn.addEventListener("click", function () {

        refresh();
        namebarr.value = secondnamee.innerHTML;
        rolebarr.value = secondroleee.innerHTML;
        biobarr.value = secondbiooo.innerHTML;
        urlbarr.value = secondurl.src;

        Submission.innerHTML = "Save Changes";
        currentedit = divv;



    })


    document.querySelector(".container").appendChild(divv);
    document.querySelector(".container").appendChild(divv2);

}

