
//create new stacks
document.getElementById("createButton").addEventListener("click", function() {

    let emojis = {};

    // first check that the name value exists
    if (!document.getElementById("stackNameInput").value.trim()) {
        alert("Please enter a name for your stack.");
        return;
    } 



    // check if the stack name already exists in storage
  
    const name = document.getElementById("stackNameInput").value.trim();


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
 
           list.innerHTML = ""; // clear whats there 
 
           for (const name in stacks) {
               const div = document.createElement("div");
               div.className = "stackItem";

               div.textContent = name;
               div.style.backgroundImage = `url(${stacks[name][Object.keys(stacks[name])[0]]})`; // sets the background image to the first emoji in the stack
               list.appendChild(div);
               div.addEventListener("click", () => showStackDetail(name, stacks[name])); // functionality for clicking
           }
       });
   }
 

// add fucntionality for clicking a stack
 function showStackDetail(name, emojis) {

       document.getElementById("stacksContainer").style.display = "none";
       document.getElementById("stackDetail").style.display = "";
       document.getElementById("stackDetailName").textContent = name;
 
       const container = document.getElementById("emojiContainer");
       container.innerHTML = "";
 
       for (const emojiName in emojis) {
           const div = document.createElement("div");
           div.className = "emojiItem";
           div.style.backgroundImage = `url(${emojis[emojiName]})`;
           div.title = emojiName; // hovering shows the name of the emoji
           div.addEventListener("click", () => {
             navigator.clipboard.writeText(emojiName);

           });
           container.appendChild(div);
       }
   }

