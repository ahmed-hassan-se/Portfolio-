
        let secret = Math.floor(Math.random() * 100) + 1;

        
        function check() {
            
            let numStr = document.getElementById("box").value;
            
            
            let guess = Number(numStr);

            
            if (guess === secret) {
                document.getElementById("msg").innerText = "Correct! You win!";
            } 
            else if (guess > secret) {
                document.getElementById("msg").innerText = "Too high!";
            } 
            else {
                document.getElementById("msg").innerText = "Too low!";
            }
        }