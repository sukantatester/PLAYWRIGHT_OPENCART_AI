import { test, expect } from '@playwright/test';
import { Routes } from '../../api/endpoints/routes';
import { DataProvider } from '../../utils/DataReader';
import Ajv from 'ajv';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config();

const ajv = new Ajv();
const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

test.describe('API Collection Schema Validation', () => {
    test('All Product Responses Match Schema @master @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody)).toBeTruthy();
        expect(responseBody.length).toBeGreaterThan(0);

        const schemaPath = path.resolve(__dirname, '../../api/schemas/product_api_schema.json');
        const schema = DataProvider.readJson(schemaPath);
        const validate = ajv.compile({ type: 'array', items: schema });

        expect(validate(responseBody), JSON.stringify(validate.errors, null, 2)).toBeTruthy();
    });

    test('All User Responses Match Schema @master @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody)).toBeTruthy();
        expect(responseBody.length).toBeGreaterThan(0);

        const schemaPath = path.resolve(__dirname, '../../api/schemas/user_api_schema.json');
        const schema = DataProvider.readJson(schemaPath);
        const validate = ajv.compile({ type: 'array', items: schema });

        expect(validate(responseBody), JSON.stringify(validate.errors, null, 2)).toBeTruthy();
    });

    test('All Cart Responses Match Schema @master @regression @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);

        expect(response.status()).toBe(200);

        const responseBody = await response.json();

        expect(Array.isArray(responseBody)).toBeTruthy();
        expect(responseBody.length).toBeGreaterThan(0);

        const schemaPath = path.resolve(__dirname, '../../api/schemas/cart_api_schema.json');
        const schema = DataProvider.readJson(schemaPath);
        const validate = ajv.compile({ type: 'array', items: schema });

        expect(validate(responseBody), JSON.stringify(validate.errors, null, 2)).toBeTruthy();
    });
});
