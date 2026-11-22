

// once popUp.js requests the emojis, this method responds witht the
// raw selected text that the user has highlighted 
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
     if (message.type === "GetSelectedEmojis") {

        const selection = window.getSelection(); // gets the text that the user has highlited. returns a Selection object 

        const fragment = selection.getRangeAt(0).cloneContents(); // returns a DocumentFragment object

        const imgList = fragment.querySelectorAll('img.emoji');
        const emojiNames = [];

        for (const img of imgList) {
          emojiNames.push(img.getAttribute('data-stringify-text'));
        }

        



       sendResponse(emojiNames);
     }

});