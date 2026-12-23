// Drawings, so there is no photo of a real person in the repo. As a file, and not inside the code, so the code of an example stays short.
import mia from './mia.svg?no-inline';
import noor from './noor.svg?no-inline';
import robin from './robin.svg?no-inline';
import sam from './sam.svg?no-inline';

const photos = { 'Mia Chen': mia, 'Noor Visser': noor, 'Robin de Vries': robin, 'Sam Bakker': sam };

/** The photo of someone on the example pages. Others have none, so you see their initials. */
export const photoOf = (name) => photos[name] ?? '';
