import {changePlace, CURRENT_PLACE} from "../world/world.js";
export function gotoCommand(arr) {
   changePlace(CURRENT_PLACE.toLowerCase(), arr[0].toLocaleString());
}