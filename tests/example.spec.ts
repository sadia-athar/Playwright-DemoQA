import { test } from '@playwright/test';
import { NavigatetodetailsPage } from '../Pages/Navigatetodetailspage.js';
import { AddDetailsPage } from '../Pages/AddDetailsPage.js';

test.describe('DemoQA - Web Tables', () => {

  test('Add Details in Table', async ({ page }) => {

    const navigate = new NavigatetodetailsPage(page);
    const addDetails = new AddDetailsPage(page);


    await navigate.visitWebsite();


    await navigate.GotoElement();
    await navigate.GotoWebTables();


    await navigate.AddDetails();


    await addDetails.Filldetails();


    await addDetails.Submit();

  });

});