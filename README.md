# Auto Pin

A kwin script to automatically pin windows on a specific monitor to all desktops.


## Installation

```
kpackagetool6 --type=KWin/Script -u $(pwd)
```


## Setup

To avoid issues with a recent KDE per desktop tile manager change, I've also written my own basic quick tile behavior into this script. These should show up when searching for `Auto Pin` in the system shortcuts menu. You don't have to use these, but they will keep your pinned windows positioned correctly when switching desktops. I also recomend disabling `Tile: windows dragged to left of right edge` since it also goes through the tile manager (I may be able to recreate this with window/mouse position events, but I presently don't have it working).
