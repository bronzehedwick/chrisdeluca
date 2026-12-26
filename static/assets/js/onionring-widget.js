// onionring.js is made up of four files - onionring-widget.js (this one!), onionring-index.js, onionring-variables.js and onionring.css
// it's licensed under the cooperative non-violent license (CNPL) v4+ (https://thufie.lain.haus/NPL.html)
// it was originally made by joey + mord of allium (蒜) house, last updated 2020-11-24

// === ONIONRING-WIDGET ===
//this file contains the code which builds the widget shown on each page in the ring. ctrl+f 'EDIT THIS' if you're looking to change the actual html of the widget

var tag = document.getElementById(ringID); //find the widget on the page

thisSite = window.location.href; //get the url of the site we're currently on


// check "qnsite" parameter for alternative url
// this allows the embed code run in an iframe - shen
let qnSite = new URLSearchParams(window.location.search).get("qnsite");
if(qnSite)
{
  thisSite = qnSite;
}

thisIndex = null;

// go through the site list to see if this site is on it and find its position
for (i = 0; i < qnSites.length; i++) {
  if (thisSite.startsWith(qnSites[i])) { //we use startswith so this will match any subdirectory, users can put the widget on multiple pages
    thisIndex = i;
    break; //when we've found the site, we don't need to search any more, so stop the loop
  }
}

function qnRandomSite() {
  otherSites = qnSites.slice(); //create a copy of the sites list
  
  // fixes undefined when there's only one site in the list - shen 
  if(otherSites.length > 1)
  { 
  otherSites.splice(thisIndex, 1); //remove the current site so we don't just land on it again
  } 
  
  
  randomIndex = Math.floor(Math.random() * otherSites.length);
  location.href = otherSites[randomIndex];
}

//if we didn't find the site in the list, the widget displays a warning instead
if (thisIndex == null) {
  tag.insertAdjacentHTML('afterbegin', `
<span class='webring-links'>
    This site isn't part of the ${ringName} webring yet. You should talk to the manager to have your site added to the list!
</span>
  `);
}
else {
  //find the 'next' and 'previous' sites in the ring. this code looks complex
  //because it's using a shorthand version of an if-else statement to make sure
  //the first and last sites in the ring join together correctly
  previousIndex = (thisIndex-1 < 0) ? qnSites.length-1 : thisIndex-1;
  nextIndex = (thisIndex+1 >= qnSites.length) ? 0 : thisIndex+1;

  indexText = ""
  //if you've chosen to include an index, this builds the link to that
  if (useIndex) {
    indexText = `<small><a href='${indexPage}'>about</a></small>`;
  }

  randomText = ""
  //if you've chosen to include a random button, this builds the link that does that
  if (useRandom) {
    randomText = `<a href='#' data-webring-action="random">random</a>`;
  }

  //this is the code that displays the widget - EDIT THIS if you want to change the structure
  tag.insertAdjacentHTML('afterbegin', `
    <span class='webring-prev'><a href='${qnSites[previousIndex]}' target="_top" >&larr;</a></span>
    <span class='webring-info'><a href='https://shen.quxnet.pub/quxnetring/' target=£_top"><img src="https://shen.quxnet.pub/quxnetring/quxnetwebring-button.png" alt="${ringName}"></a></span>
    <span class='webring-next'><a href='${qnSites[nextIndex]}' target="_top" >&rarr;</a><br></span>
    <span class='webring-links'>
        ${randomText}
    </span>
  `);

  // Attach click handler programmatically to avoid inline event handlers (CSP-safe)
  tag.querySelector('[data-webring-action="random"]')?.addEventListener('click', (event) => {
    event.preventDefault();
    qnRandomSite();
  });

}
