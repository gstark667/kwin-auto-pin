const Tiling = {
    LEFT: 0,
    RIGHT: 1,
    MAXIMIZE: 2
};

const windows = workspace.windowList();
const pinScreen = readConfig("pin-screen", "eDP-1");

function manageWindow(w) {
    if (w.output.name == pinScreen) {
        print("found it");
        w.onAllDesktops = true;
        print(JSON.stringify(w));
    }
}

windows.forEach((w, i) => {
    //print(w.windowStartUserMovedResized);
    manageWindow(w);
});

workspace.windowAdded.connect((window) => {
    window.outputChanged.connect(() => {
        manageWindow(window);
    });
    /*window.frameGeometryChanged.connect((geo) => {
        print("geo changed", window.move);
        print(workspace.cursorPos, geo);
        //print(workspace.cursorPos);
        //print(workspace.screens);
        workspace.screens.forEach((s, i) => {
            print(s.geometry);
        });
    });
    print("finished callbacks");*/
    manageWindow(window);
});

function doThing(mode) {
    const w = workspace.activeWindow;
    if (!w) return;

    w.maximized = false;
    w.setMaximize(false, false);
    w.fullScreen = false;

    const screen = w.output.geometry;

    var width = Math.floor(screen.width * 0.5);
    var height = Math.floor(screen.height);

    var x = screen.x;
    var y = screen.y;

    if (mode === Tiling.RIGHT) {
        x = x + screen.width * 0.5;
    } else if (mode === Tiling.MAXIMIZE) {
        width = screen.width;
    }

    if (mode != Tiling.MAXIMIZE) {
        w.frameGeometry = {
            x: x,
            y: y,
            width: width,
            height: w.frameGeometry.height
        };
    }

    w.setMaximize(true, mode === Tiling.MAXIMIZE);
};


registerShortcut(
    "AutoPinTileLeft",
    "Auto Pin: Quick Tile Left",
    "Meta+Left",
    function () {
        doThing(Tiling.LEFT);
    }
);

registerShortcut(
    "AutoPinTileRight",
    "Auto Pin: Quick Tile Right",
    "Meta+Right",
    function () {
        doThing(Tiling.RIGHT);
    }
);

registerShortcut(
    "AutoPinTileMaximize",
    "Auto Pin: Quick Tile Maximize",
    "Meta+Up",
    function () {
        doThing(Tiling.MAXIMIZE);
    }
);
