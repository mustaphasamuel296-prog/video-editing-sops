/**
 * Auto-Organize Project Bins for Adobe Premiere Pro
 * -------------------------------------------------
 * Creates a clean, standardized folder structure in the root of the active project.
 */

(function () {
    if (!app.project) {
        alert("Please open a Premiere Pro project before running this script.");
        return;
    }

    var root = app.project.rootItem;

    // Define the standard bin structure
    var structure = {
        "01_FOOTAGE": ["CAM_A", "CAM_B", "DRONE_OR_MOBILE", "SCREEN_RECORDINGS"],
        "02_AUDIO": ["DIALOGUE", "MUSIC", "SFX"],
        "03_GRAPHICS": ["LOGOS", "LOWER_THIRDS", "OVERLAYS", "STILLS"],
        "04_SEQUENCES": ["SELECTS", "WIP", "FINAL"],
        "05_ADJUSTMENT_AND_LUTS": []
    };

    // Helper: Find an existing bin by name inside a parent item
    function findOrCreateBin(parent, name) {
        for (var i = 0; i < parent.children.numItems; i++) {
            var child = parent.children[i];
            if (child.type === ProjectItemType.BIN && child.name === name) {
                return child;
            }
        }
        return parent.createBin(name);
    }

    // Build bins
    for (var mainBinName in structure) {
        if (structure.hasOwnProperty(mainBinName)) {
            var mainBin = findOrCreateBin(root, mainBinName);
            var subBins = structure[mainBinName];
            for (var j = 0; j < subBins.length; j++) {
                findOrCreateBin(mainBin, subBins[j]);
            }
        }
    }

    alert("Project bins created successfully!");
})();
