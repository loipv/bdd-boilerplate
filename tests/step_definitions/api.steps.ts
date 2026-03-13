import { Given, When, Then } from '@cucumber/cucumber';
import assert from 'assert';
import axios from 'axios';
import { ICustomWorld } from '../support/world';
import { config } from '../support/config';

Given('I want to query the JSONPlaceholder API', function (this: ICustomWorld) {
  this.contextData.apiUrl = config.apiBaseUrl;
});

When('I send a GET request to {string}', async function (this: ICustomWorld, endpoint: string) {
  try {
    this.apiResponse = await axios.get(`${this.contextData.apiUrl}${endpoint}`);
  } catch (error: any) {
    this.apiError = error;
  }
});

Then('the response status should be {int}', function (this: ICustomWorld, statusCode: number) {
  const actualStatus = this.apiResponse ? this.apiResponse.status : this.apiError?.response?.status;
  assert.strictEqual(actualStatus, statusCode);
});

Then('the response should contain a user named {string}', function (this: ICustomWorld, expectedName: string) {
  assert.strictEqual(this.apiResponse?.data?.name, expectedName);
});
