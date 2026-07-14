async function register() {

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const response = await fetch("https://YOUR_RENDER_BACKEND_URL.onrender.com/register", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            email
        })

    });

    const data = await response.json();

    document.getElementById("result").innerHTML = data.message;

}