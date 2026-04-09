import { test } from '@playwright/test';
import { NavigatetodetailsPage } from '../Pages/Navigatetodetailspage.js';
import { AddDetailsPage } from '../Pages/AddDetailsPage.js';
import { EditRow } from '../Pages/EditRow.js';
import { BrokenImage } from '../Pages/BrokenImage.js';

test.describe('DemoQA - Web Tables', () => {

  test('Add Details in Table', async ({ page }) => {

    const navigate = new NavigatetodetailsPage(page);
    const addDetails = new AddDetailsPage(page);
    const editRow = new EditRow(page);
    const BI = new BrokenImage(page)


    await navigate.visitWebsite();


    await navigate.GotoElement();
    await navigate.GotoWebTables();


    await navigate.AddDetails();


    await addDetails.Filldetails();


    await addDetails.Submit();
    await editRow.editUser();

    /*await editRow.EditButton();

    await editRow.EditfirstName();

    await editRow.EditlastName();

    await editRow.SubmitButton();
    */

    await BI.brokenImageMethod();



  });

});