import {Field} from '@loki-checkout/checkout-objects';
import {setupCheckout} from '@loki/setup-checkout';
import {expect, test} from '@loki/test';
import deConfig, {THEMES, withTheme} from './config/config';
import {skipIfThemeIsMissing, switchCountry} from './helpers/germany';

for (const theme of THEMES) {
    test.describe(`postcode-mask (${theme})`, function () {
        test('should allow only 5 digits in the German postcode', async function ({page, context}) {
            await skipIfThemeIsMissing(page, test, theme);
            await setupCheckout(page, context, withTheme(deConfig, theme));
            await switchCountry(page, 'shipping', 'DE');

            const postcodeField = new Field(page, 'shipping.postcode');
            await postcodeField.getLocator().clear();
            await postcodeField.getLocator().pressSequentially('12345AB678');
            await expect(postcodeField.getLocator()).toHaveValue('12345');
        });
    });
}
