# Learning Repo
This repo will be a place where we put homework and other assignments. 

## How to download.
We'll be using command line tools to download and update this repo. 
1) Let's make a new folder, open up powershell.
2) Run the command `mkdir projects` - This will make a new folder called 'projects' (When I say "run the command" I mean type that into powershell and then hit enter)
3) Run the command `ls` - This will list all files and folders in the current directory, you should see our newly made folder.
4) Run the command `cd ./projects` this will enter that fodler. If you want to be lazy you can type `cd proj` and then hit tab and it should autocomplete the word for you.
5) Near the top of this page is a green button that says 'code'. Click that, and in the ensuing dropwdown you should see a url that looks like: `https://github.com/jesterswilde/kl_learn.git` and a copy button. Click the copy button. 
6) Paste the command into powershell and hit enter.  This should take a second, you'll se it download this repo. 
7) Run the command `ls` you should see a new folder with it downloaded
8) Run the command `cd ./kl_learn`. Again, you can type `cd kl` and then tab and it should autcomplete this for you. 
9) We are now in the code folder, run the command `npm install` This will fetch the required external code for this repo.
10) Run the command `code . `   (include the dot) this will open vscode and open this folder. 

## How to run code
There are 2 main things we will want to do, 1) execute the javascript and 2) is run the tests. to run run the file, while having the file open in vscode hit `ctrl+shift+p` this will open the command pallette, then start typing `start without` and you should see the option `Debug: Start Without Debugging` This will run the code. The default hotkey for that is `ctrl+f5`
It may ask you to pick a way to run it, select `node.js` from the list.

The way to run tests: inside of powershell, while in the `kl_learn` folder run the command `npm test` 

(Side note: by default words just go on forever on a line and don't wrap without a linebreak. If you want words to wrap hit the hotkey `alt+z` or open the command pallete with `ctrl+shift+p` and start typing `word wrap` and you'll see the option)

## Command Line Overview
The command is a text interface for interacting with your commputer.  When you first open it up, the final line should look something like this:
`C:/Users/youUserName >`
This is the folder that you are in. Some commands will use this as context. The main commands we will be using are:
- `cd` - stands for Change Director, this will change our current location
- `mkdir` - short for Make Directory, this will make a folder
- `ls` - short list, if used without extra arguments this will list all of the files and folders in the current directory. 
- `git` - this is version control osftware and we'll go more into that later. This will be how download, upload and manage our code.
- `npm`  - This is the package manager and is how we will install outside code and run our tests.