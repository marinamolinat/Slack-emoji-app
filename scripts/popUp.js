

//prompts the  create modal 
document.getElementById("newStackButton").addEventListener("click", function() {

 document.getElementById("nameModal").showModal();

}); 


// fucntion to get the highlted / selected emojis using the content script
async function getSelectedEmojis() {

    // calls the Chrome API to get current active Slack tab
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true, url: "*://*.slack.com/*"  });
    if (!tabs.length) return null;

    try {
        // sends message to content script to request the selected emojis
        return await chrome.tabs.sendMessage(tabs[0].id, { type: "GetSelectedEmojis" });
    } catch (e) {
        console.log(e.message);
        return null;
    }
}


//create new stacks
document.getElementById("createButton").addEventListener("click", async function() {

    const name = document.getElementById("dialogNameInput").value.trim();

    // first check that the name value exists
    if (!name) {
        alert("Please enter a name for your stack.");
        return;
    }

    const data = await chrome.storage.local.get("stacks");
    const stacks = data.stacks || {}; // empty if there is no stack

    // check if the stack name already exists in storage
    if (stacks[name]) {
       alert("A stack with that name already exists !");
       return;
    }

    const emojis = await getSelectedEmojis();

    // check that its not empty
    if (emojis && Object.keys(emojis).length > 0) {

        stacks[name] = emojis;  // adds emojis to new stack

        await chrome.storage.local.set({ stacks: stacks });
        console.log("saved :)) ", stacks);
        displayStacks();

    } else {
        alert("No emojis were selected. Please select some emojis in Slack before creating a stack.");
    }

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


           // functioanlity when emoji is clicked
           div.addEventListener("click", async () => {

            const tabs = await chrome.tabs.query({ active: true, currentWindow: true, url: "*://*.slack.com/*" });
            if (!tabs.length) return;

            // sends message to content script so it can insert the emojis
            chrome.tabs.sendMessage(tabs[0].id, { type: "InsertEmoji", text: emojiName }); 
       

            
            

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


// delete a stack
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


// add emojis to a new stack
document.getElementById("addButton").addEventListener("click", async () => {
    const name = document.getElementById("title").textContent;
 
       const emojis = await getSelectedEmojis(); 

        if (!emojis || Object.keys(emojis).length === 0) {
           alert("No emojis selected in Slack!");
           return;
        }

        const data = await chrome.storage.local.get("stacks");
       const stacks = data.stacks || {};
 
       Object.assign(stacks[name], emojis);  // add emojis to stack
 
       await chrome.storage.local.set({ stacks });
       showStackDetail(name, stacks[name]);  // re renders when chrome.storage is done





});