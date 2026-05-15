$.evalFile(File("./gui/landing.jsx"));


function main() {
    /*
    win = Gui.buildWindow()
    win.center()
    win.show()
    */
    ui = Gui.createUI(this)
    ui.center()
    ui.show()
}

main();