// Course registry for the boating pack. The engine imports this file (pack.json
// "courses") and reads COURSES, in teaching order. Add a course: write
// courses/<id>/index.js and add it to the list below.
import buoyage from './buoyage/index.js';
import safetyEquipment from './safety-equipment/index.js';

export const COURSES = [buoyage, safetyEquipment];

// Courses shown only with ?dev in the address (work in progress).
export const DEV_COURSES = [];
