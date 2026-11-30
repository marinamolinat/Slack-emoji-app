

// once popUp.js requests the emojis, this method responds witht the
// raw selected text that the user has highlighted 
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
     if (message.type === "GetSelectedEmojis") {

        const selection = window.getSelection(); // gets the text that the user has highlited. returns a Selection object 

        const fragment = selection.getRangeAt(0).cloneContents(); // returns a DocumentFragment object

        const imgList = fragment.querySelectorAll('img.emoji');
        const emojis= {};

        for (const img of imgList) {
          const name = img.getAttribute('data-stringify-text');

          // okay so the format of the backgroundImage is url("https://..."), so I slice off the first 5 characters ( url(") ) and the last 2 characters (") to get just the URL
          // Regex could also be used, but this may work for now ... 
          const url = img.style.backgroundImage.slice(5, -2);

          emojis[name] = url;       
      
                           
      }


  

        



       sendResponse(emojis);
     }



       // to insert emoji in a text field
      if (message.type === "InsertEmoji") {
       const el = document.activeElement;  

       // if selected element is a text field, insert emoji
       if (el && (el.isContentEditable || el.tagName === "TEXTAREA" || el.tagName === "INPUT")) {
           document.execCommand("insertText", false, message.text);
       }
      }

});