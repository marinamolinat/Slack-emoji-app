

//prompts the  create modal 
document.getElementById("newStackButton").addEventListener("click", function() {

 document.getElementById("nameModal").showModal();

}); 

//create new stacks
document.getElementById("createButton").addEventListener("click", function() {

    let emojis = {};

   

    const name = document.getElementById("dialogNameInput").value.trim();



    // first check that the name value exists
    if (!name) {
        alert("Please enter a name for your stack.");
        return;
    } 



    // check if the stack name already exists in storage


    chrome.storage.local.get("stacks", function (data) {
        const stacks = data.stacks || {}; // empty if there is no stack 
 
        if (stacks[name]) {
           alert("A stack with that name already exists !");
           return; // returns the if stack already exists 
        }


        // calls the Chrome API to get current active Slack tab, and passes a callback function 
        chrome.tabs.query({ active: true, currentWindow: true, url: "*://*.slack.com/*"  }, function (tabs) {

        //Sends message to content script to request the text the user is slecting 
        chrome.tabs.sendMessage(tabs[0].id,
        { type: "GetSelectedEmojis" },
        (response) => {

        if (chrome.runtime.lastError) {
            // in case of an error. 
            console.log(chrome.runtime.lastError.message);
            return;
        }

        console.log(response);
        emojis = response;



        //check that its not empty 
        if (emojis && Object.keys(emojis).length > 0) {

            chrome.storage.local.get("stacks", function (data) {
            
                const stacks = data.stacks || {};
            
                stacks[name] = response;  // adds emojis to new stack 
            
                chrome.storage.local.set({ stacks: stacks }, function () {
                    console.log("saved :)) ", stacks);
                    displayStacks();
                });
            
            });

            
        } else {
            alert("No emojis were selected. Please select some emojis in Slack before creating a stack.");
        }
        

        }
        );

        


    

   });





    });


    




});


// display stacks in the popup
displayStacks();
function displayStacks() {
       chrome.storage.local.get("stacks", function (data) {
           const stacks = data.stacks || {};
           const list = document.getElementById("stacksContainer");
 
           list.innerHTML = ""; // clears whats there 
 
           for (const name in stacks) {
               const div = document.createElement("div");
               div.className = "stackItem";

               div.textContent = name;
               const imgUrl = stacks[name][Object.keys(stacks[name])[0]]; // sets the background image to the first emoji in the stack
               div.style.backgroundImage =  `linear-gradient(to top, #4A154B, transparent 55%), url(${imgUrl})`;
               list.appendChild(div);
               div.addEventListener("click", () => showStackDetail(name, stacks[name])); // functionality for clicking
           }
       });
   }
 

// add fucntionality after clicking a stack
 function showStackDetail(name, emojis) {

       document.getElementById("stacksContainer").style.display = "none"; 
       document.getElementById("stackDetail").style.display = "";
       document.getElementById("title").textContent = name;
       document.getElementById("newStackButton").style.display = "none"; 


        // back button functionality
     document.getElementById("backButton").addEventListener("click", () => location.reload());
 
       const container = document.getElementById("emojiContainer");
       container.innerHTML = "";



       //display each emoji in the stack
       for (const emojiName in emojis) {
           const div = document.createElement("div");
           div.className = "emojiItem";
           div.style.backgroundImage = `url(${emojis[emojiName]})`;
           div.title = emojiName; // hovering shows the name of emoji
           div.addEventListener("click", () => {
             navigator.clipboard.writeText(emojiName); // copies emoji when clicked 

           });

            //Funcionality to delete emoji from stack
             div.addEventListener("contextmenu", async (e) => {
                e.preventDefault(); // prevents the normal apperance of the context menu 
                const data = await chrome.storage.local.get("stacks");
                const stacks = data.stacks || {};
                delete stacks[name][emojiName];             
                await chrome.storage.local.set({ stacks });
                showStackDetail(name, stacks[name]);          // re renders the stack
            });
           container.appendChild(div);
       }


   
 
}

document.getElementById("deleteButton").addEventListener("click", function()  {

    const dialog = document.getElementById("confirmDialog");
    const name = document.getElementById("title").textContent; // get name of stack

    dialog.showModal();
   


    dialog.addEventListener("close", async () => {
        if (dialog.returnValue === "yes") {


            const data = await chrome.storage.local.get("stacks");
            const stacks = data.stacks || {};
            delete stacks[name];
            await chrome.storage.local.set({ stacks });
              location.reload();

            
        } 

    }, { once: true });

      

});