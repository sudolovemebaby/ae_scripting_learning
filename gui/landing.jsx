
var Gui = {}

Gui.buildWindow = function() {
    var win = new Window("palette", "cat_farming")
    win.orientation = "column";

    win.add("button", undefined, "Click Me");

    win.layout.layout(true);

    return win;
}


Gui.createUI = function(thisObj) {
    var myPanel = (thisObj instanceof Panel) ? 
    thisObj : new Window("palette", "My Tools",
    [100, 100, 300, 300]);
    myPanel.add("button", [10, 10, 100, 30], "Tool #1");
    return myPanel;
}

