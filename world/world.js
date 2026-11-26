import {print} from "../lib/console/console.mjs";

export const PlacesEnum = Object.freeze({
    Castle: 'castle',
    Pub: 'pub',
    Forest: 'forest'
});

/**
 * Player's place inside the world map.
 * @type {string}
 */
export let CURRENT_PLACE = PlacesEnum.Forest;

/**
 * A map of the world described as code
 */
const WorldMap = Object.freeze({
    [PlacesEnum.Castle]: {
        description: "A lovely castle on the top of the hill",
        neighbours: [PlacesEnum.Forest],

        // Events or guards against entering the place
        canEnter: () => onBeforeEnterPlaceGuard(PlacesEnum.Castle),
        afterEnter: () => print("Stay right there! Criminal scum!")
    },
    [PlacesEnum.Forest]: {
        description: "A lovely castle on the top of the hill",
        neighbours: [PlacesEnum.Castle],
        canEnter: () => onBeforeEnterPlaceGuard(PlacesEnum.Forest)
    },
});


export function changePlace(from, to) {
    console.log(from, to);

    if (!WorldMap[to]) {
        print("This place does not exist");
        return;
    }

    // Check if the places are neighbours
    if (!WorldMap[from]) {
        return;
    }

    if (!WorldMap[from].neighbours.includes(to)) {
        print("Cannot travel to that place")
        return;
    }

    CURRENT_PLACE = to;

    if (WorldMap[to].afterEnter) {
        WorldMap[to].afterEnter();
    }
}


/**
 * Runs before a place is changed.
 * @param place
 * @returns {boolean}
 */
function onBeforeEnterPlaceGuard(place) {
    const DUMMY_LOGIC = true; // Vaše logika hry
    if (place === PlacesEnum.Castle && DUMMY_LOGIC) {
        return true;
    }
}