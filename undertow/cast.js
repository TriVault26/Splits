// The 23 computer-played islanders. 22 are used in a two-player game, all 23 in solo.
// bold: how readily they accuse. sharp: how well they read evidence. herd: how much they follow the room. talk: how often they speak.
(function (g) {
  const c = (name, job, voice, bold, sharp, herd, talk, look) => ({ name, job, voice, bold, sharp, herd, talk, look });
  // look: [skin, hair colour, hair style, coat colour, coat style, extra, backdrop]
  g.CAST = [
    c('Ottoline', 'Retired judge', 'grand', .8, .95, .2, .8, [0, 5, 2, 4, 1, 1, 0]),
    c('Bram', 'Trawler skipper', 'blunt', .9, .6, .3, .8, [1, 2, 6, 2, 0, 3, 1]),
    c('Sunniva', 'Glaciologist', 'dry', .5, .95, .2, .5, [0, 4, 4, 0, 0, 0, 2]),
    c('Ferdy', 'Wedding DJ', 'warm', .5, .45, .8, .9, [2, 0, 1, 5, 2, 0, 3]),
    c('Ines', 'Crime reporter', 'sly', .85, .85, .2, .9, [2, 1, 3, 3, 1, 0, 0]),
    c('Cormac', 'Beekeeper', 'warm', .3, .65, .5, .5, [0, 3, 5, 1, 0, 2, 1]),
    c('Thandi', 'Trauma surgeon', 'blunt', .7, .9, .2, .7, [4, 0, 7, 0, 1, 0, 2]),
    c('Wilf', 'Allotment champion', 'nervous', .3, .5, .7, .5, [0, 5, 6, 1, 2, 4, 3]),
    c('Priya', 'Poker dealer', 'sly', .6, .9, .2, .6, [3, 0, 3, 5, 1, 0, 1]),
    c('Lachlan', 'Hill runner', 'blunt', .6, .55, .5, .6, [0, 3, 1, 2, 0, 0, 0]),
    c('Mabel', 'Pub landlady', 'warm', .7, .8, .4, .9, [1, 4, 4, 5, 2, 0, 3]),
    c('Dov', 'Chess coach', 'dry', .4, .95, .1, .5, [1, 1, 0, 4, 1, 1, 2]),
    c('Yuki', 'Puppet maker', 'nervous', .3, .75, .5, .4, [1, 0, 2, 3, 2, 0, 1]),
    c('Rafferty', 'Estate agent', 'grand', .7, .4, .6, .9, [0, 2, 1, 0, 1, 0, 3]),
    c('Noor', 'Airline pilot', 'dry', .6, .8, .3, .6, [3, 0, 8, 2, 1, 0, 0]),
    c('Gwen', 'Choir mistress', 'grand', .6, .65, .5, .7, [0, 5, 4, 3, 2, 1, 1]),
    c('Tobias', 'Trainee vicar', 'nervous', .25, .6, .6, .5, [4, 0, 1, 4, 1, 0, 2]),
    c('Esi', 'Fraud analyst', 'sly', .6, .95, .2, .6, [4, 0, 7, 1, 0, 1, 3]),
    c('Hamish', 'Ferry engineer', 'blunt', .7, .6, .4, .6, [1, 3, 5, 0, 0, 3, 0]),
    c('Colette', 'Perfumer', 'sly', .5, .75, .4, .6, [2, 2, 3, 5, 1, 0, 2]),
    c('Anselm', 'Antique dealer', 'grand', .5, .7, .4, .7, [3, 5, 0, 3, 1, 2, 1]),
    c('Zofia', 'Boxing trainer', 'blunt', .85, .7, .2, .7, [1, 4, 1, 2, 2, 0, 3]),
    c('Idris', 'Night porter', 'dry', .4, .85, .3, .4, [4, 1, 5, 4, 0, 4, 0]),
  ];
})(typeof window !== 'undefined' ? window : globalThis);
