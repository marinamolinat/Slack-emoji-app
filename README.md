# Slack-emoji-app

## Project Goal 
In the Slack, users can add and use custom emojis. Its fun to be able to use them, however, it can be hard to find an exact emoji: you either have to scroll through all the emojis or memorize the exact name for the emoji. 
This repo solves this problems through the use of a Chrome Extension, where users can make groups of emojis, locally save them in their browser, and access them conveniently. In that way, users can access slack emojis rapidly without having to memorize the names.

# How it works 
The extension retrieves information form slack (such as the emojis) using a content script. It then stores this information in the chrome storage API. The storage format used is the following:
stacks = { {nameOfStack1 = {nameOfEmoji1: url, nameOfEmoji2: url, nameOfEmoji3: url, ...} }, 
nameOfStack2 = {nameOfEmoji1: url, nameOfEmoji2: url, nameOfEmoji3: url, ...}, ...}
Users can create new stacks (groups of emojis), delete them, add new emojis to stacks, and delete emojis from stacks. By clicking on an emoji in the popup page, users are able to automatically insert emojis into wherever their cursor is currently at. 

![Slack emoji architecture](Diagrams/slack-emoji-architecture.png)




# Tech stack:
Languages used: HTML, CSS, JS
Other technologies: Chrome extension API and Bootstrap for design


# Set up instructions
Download the entire repo and store it in a folder. Then, using Chrome, head to chrome://extensions/ and then click on load unpacked, and select the folder. For more info on how to install a chrome extension, check this tutorial: https://www.youtube.com/watch?v=FpNi3fvPzmY


# Road map
- [x] User can create groups of emojis (stacks)
- [x] User can add emojis into the stacks
- [x] The emojis are stored in local storage
- [x] User can access emojis from the stacks
- [x] user can delete emojis from stacks
- [x] user can delete stacks
- [ ] popup automatically popups up with keyboard command
- [ ] user can export stacks
- [ ] user can import stacks


# Demo
https://www.youtube.com/watch?v=O51eObcTYCo



## MVP Scope
The minimal viable product will have the following features: 
- Users can create an emoji group
- Users can add specific emojis from a Slack organization into an emoji group 
- Users can access emojis groups and access their emojis

## Feature Plans
Feature versions will hopefully include the following features:
- User can remove emojis from emoji groups
- Users can delete emoji groups
- The extension is able to accurately detect and alert the user if its running out of storage for the emojis

