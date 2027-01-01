// Course registry for the boating pack. The engine imports this file (pack.json
// "courses") and reads COURSES, in teaching order. Add a course: write
// courses/<id>/index.js and add it to the list below.
import buoyage from './buoyage/index.js';
import safetyEquipment from './safety-equipment/index.js';
import navrules from './navrules/index.js';
import radioVhf from './radio-vhf/index.js';
import knots from './knots/index.js';
import trailering from './trailering/index.js';
import pwcRules from './pwc-rules/index.js';
import coldWaterSafety from './cold-water-safety/index.js';
import fuelingSafety from './fueling-safety/index.js';
import weatherTides from './weather-tides/index.js';

export const COURSES = [buoyage, navrules, safetyEquipment, radioVhf, knots, trailering, pwcRules, coldWaterSafety, fuelingSafety, weatherTides];

// Courses shown only with ?dev in the address (work in progress).
export const DEV_COURSES = [];
