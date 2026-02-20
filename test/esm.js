import * as Code from '@hapi/code';
import * as Lab from '@hapi/lab';


const lab = Lab.script();
const { before, describe, it } = lab;
export { lab };
const expect = Code.expect;


describe('import()', () => {

    let Heavy;

    before(async () => {

        Heavy = await import('../lib/index.js');
    });

    it('exposes all methods and classes as named imports', () => {

        expect(Object.keys(Heavy)).to.equal([
            'Heavy'
        ]);
    });
});
