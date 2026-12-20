// The record wall, newest first. To add a record:
//   1. Put the cover image in images/covers/ (square JPG, ~640x640).
//   2. Add an entry below. The order here is the order on the page.
//
// Fields:
//   title  - record title
//   artist - artist name
//   role   - what you did on it (shown on hover)
//   cover  - path to the cover image ("" shows a placeholder)
//   link   - streaming link ("" for none)

const RECORDS = [
  {
    title: "Dumb Luck",
    artist: "Harlow",
    role: "Mixed",
    cover: "images/covers/harlow-dumb-luck.jpg",
    link: "https://music.apple.com/us/album/dumb-luck/6805961983",
  },
  {
    title: "Turnd Out",
    artist: "Dot Operator",
    role: "Songwriter · recorded & mixed · vocals, guitar, keys",
    cover: "images/covers/dot-operator-turnd-out.jpg",
    link: "https://music.apple.com/us/album/turnd-out-single/1888838326",
  },
  {
    title: "Barnburner",
    artist: "full catholic",
    role: "Recorded & mixed",
    cover: "images/covers/full-catholic-barnburner.jpg",
    link: "https://music.apple.com/us/album/barnburner-single/1873588900",
  },
  {
    title: "Nothing New",
    artist: "Hyooman",
    role: "Recorded & mixed · drums, guitar",
    cover: "images/covers/hyooman-nothing-new.jpg",
    link: "https://music.apple.com/us/album/nothing-new/1846442419",
  },
  {
    title: "Things go quiet",
    artist: "full catholic",
    role: "Recorded & mixed",
    cover: "images/covers/full-catholic-things-go-quiet.jpg",
    link: "https://music.apple.com/us/album/things-go-quiet/1836954172",
  },
  {
    title: "Good Dog",
    artist: "Is This Thing On",
    role: "Recorded & mixed · guitar",
    cover: "images/covers/is-this-thing-on-good-dog.jpg",
    link: "https://music.apple.com/us/album/good-dog-single/1823831820",
  },
  {
    title: "Cows Come Home",
    artist: "Harlow",
    role: "Recorded & mixed",
    cover: "images/covers/harlow-cows-come-home.jpg",
    link: "https://music.apple.com/us/album/cows-come-home/1794632072",
  },
  {
    title: "Channel Changer",
    artist: "Dot Operator",
    role: "Songwriter · recorded & mixed · vocals, guitar, keys",
    cover: "images/covers/dot-operator-channel-changer.jpg",
    link: "https://music.apple.com/us/album/channel-changer/1777740100",
  },
  {
    title: "Mahtomedi Bound",
    artist: "Steady Range",
    role: "Recorded & mixed",
    cover: "images/covers/steady-range-mahtomedi-bound.jpg",
    link: "https://music.apple.com/us/album/mahtomedi-bound/1757615644",
  },
  {
    title: "Is This Thing On?",
    artist: "Is This Thing On",
    role: "Recorded & mixed · guitar",
    cover: "images/covers/is-this-thing-on-is-this-thing-on.jpg",
    link: "https://music.apple.com/us/album/is-this-thing-on/1726806483",
  },
  {
    title: "Dot Operator EP",
    artist: "Dot Operator",
    role: "Songwriter · recorded & mixed · vocals, guitar, keys",
    cover: "images/covers/dot-operator-dot-operator.jpg",
    link: "https://music.apple.com/us/album/dot-operator-single/1690501474",
  },
  {
    title: "Anchored in Line",
    artist: "Harlow",
    role: "Recorded & mixed",
    cover: "images/covers/harlow-anchored-in-line.jpg",
    link: "https://music.apple.com/us/album/anchored-in-line-single/1690675557",
  },
  {
    title: "Yesteryear EP",
    artist: "Neopolitan",
    role: "Recorded & mixed",
    cover: "images/covers/neopolitan-yesteryear.jpg",
    link: "https://music.apple.com/us/album/yesteryear-ep/1662749867",
  },
  {
    title: "Pilot",
    artist: "Hyooman",
    role: "Recorded & mixed · drums, guitar",
    cover: "images/covers/hyooman-pilot.jpg",
    link: "https://music.apple.com/us/album/pilot/1620286435",
  },
  {
    title: "Half Brain",
    artist: "Hyooman",
    role: "Recorded & mixed · drums",
    cover: "images/covers/hyooman-half-brain.jpg",
    link: "https://music.apple.com/us/album/half-brain-single/1562052873",
  },
  {
    title: "Lavender EP",
    artist: "Fragile Canyons",
    role: "Recorded & mixed",
    cover: "images/covers/fragile-canyons-lavender.jpg",
    link: "https://music.apple.com/us/album/lavender-ep/1528994142",
  },
  {
    title: "Here It Is EP",
    artist: "Fragile Canyons",
    role: "Recorded & mixed",
    cover: "images/covers/fragile-canyons-here-it-is.jpg",
    link: "https://music.apple.com/us/album/here-it-is-ep/1487743126",
  },
];
