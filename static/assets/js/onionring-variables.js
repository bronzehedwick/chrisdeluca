// onionring.js is made up of four files - onionring-widget.js, onionring-index.js, onionring-variables.js (this one!), and onionring.css
// it's licensed under the cooperative non-violent license (CNPL) v4+ (https://thufie.lain.haus/NPL.html)
// it was originally made by joey + mord of allium (蒜) house, last updated 2020-11-24

// === ONIONRING-VARIABLES ===
//this file contains the stuff you edit to set up your specific webring

//the full URLs of all the sites in the ring
var qnSites = [
'https://shen.quxnet.pub/quxnetring/',
'https://beefox.xyz/',
'https://candyether.space/',
'https://0xf0xx0.eth.limo/',
'https://shens.world/',
'https://kitmichaelis.neocities.org/',
'https://e0nbreak.com/',
'https://lakes.glamour.ovh/',
'https://raccffy.com/webrings',
'https://divergentrays.com/',
'https://enbyss.com/',
'https://limette.neocities.org/',
'https://home.stuffydoll.xyz/',
'https://mvndy.cl/',
'https://cudpud.fun/',
'https://torcleaver.nekoweb.org/',
'https://hippiejesus.net/',
'https://thisiscuz.com/',
'https://www.chrisdeluca.me/',
'https://bobbys-garden.neocities.org/',
'https://v0idspace.neocities.org/'


/*,
'https://example.com/',
'https://example.com/',
'https://example.com/'
*/
];

//the name of the ring
var ringName = 'quxnet webring';

/* the unique ID of the widget. two things to note:
 1) make sure there are no spaces in it - use dashes or underscores if you must
 2) remember to change 'webringid' in the widget code you give out and all instances of '#webringid' in the css file to match this value!*/
var ringID = 'quxnet-webring';

//should the widget include a link to an index page?
var useIndex = true;
//the full URL of the index page. if you're not using one, you don't have to specify anything here
var indexPage = 'https://shen.quxnet.pub/quxnetring/';

//should the widget include a random button?
var useRandom = true;
