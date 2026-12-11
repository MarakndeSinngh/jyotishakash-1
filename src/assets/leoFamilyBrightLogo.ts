import part01 from './brightLogoChunks/part01';
import part02 from './brightLogoChunks/part02';
import part03 from './brightLogoChunks/part03';
import part04 from './brightLogoChunks/part04';
import part05 from './brightLogoChunks/part05';
import part06 from './brightLogoChunks/part06';
import part07 from './brightLogoChunks/part07';
import part08 from './brightLogoChunks/part08';
import part09 from './brightLogoChunks/part09';
import part10 from './brightLogoChunks/part10';

const logoBase64 = [
  part01, part02, part03, part04, part05,
  part06, part07, part08, part09, part10
].join('');

const leoFamilyBrightLogo = `data:image/webp;base64,${logoBase64}`;

export default leoFamilyBrightLogo;
