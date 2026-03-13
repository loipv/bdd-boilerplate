import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'assert';
import nock from 'nock';
import axios from 'axios';
import { ICustomWorld } from '../support/world';
import { config } from '../support/config';

Given('the external payment service is down and returns a {int} error', function (this: ICustomWorld, statusCode: number) {
  this.contextData.paymentUrl = config.mockPaymentUrl;

  // Setup NOCK to intercept request and force an error
  nock(this.contextData.paymentUrl)
    .post('/charge')
    .reply(statusCode, { error: 'Internal Server Error' });
});

When('I attempt to process a payment for ${int}', async function (this: ICustomWorld, amount: number) {
  try {
    await axios.post(`${this.contextData.paymentUrl}/charge`, { amount });
    this.contextData.paymentResult = 'Success';
  } catch (err: any) {
    if (err.response && err.response.status === 500) {
      this.contextData.paymentResult = 'Payment Gateway Unavailable';
    } else {
      this.contextData.paymentResult = 'Unknown Error';
    }
  }
});

Then('the system should gracefully catch the error', function (this: ICustomWorld) {
  assert.notStrictEqual(this.contextData.paymentResult, 'Success', 'Expected payment to fail');
});

Then('return a {string} message to the user', function (this: ICustomWorld, expectedMessage: string) {
  assert.strictEqual(this.contextData.paymentResult, expectedMessage);
});
