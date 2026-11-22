let selectedText = "";

document.getElementById("createButton").addEventListener("click", function() {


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
        

        }
    );
    



   });



});