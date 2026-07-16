import { test, chromium, Browser, BrowserContext, Page } from '@playwright/test';

test('Tata Capital loan flow', async () => {
  const browser: Browser = await chromium.launch({
    channel: 'chrome',
    headless: false,
    args: ['--start-maximized', '--window-size=1080, 700'],
  });

  const context: BrowserContext = await browser.newContext();

  const page: Page = await context.newPage();

  await page.setViewportSize({ width: 1080, height: 700 });

  page.setDefaultTimeout(60000);

  await page.goto('https://lppuattchfl.tatacapital.com/login/', {
    waitUntil: 'domcontentloaded',
  });

  await page.locator('//*[@id="username"]').click();
  await page.locator('//*[@id="username"]').fill("91008296");

  await page.locator('//*[@id="password"]').click();
  await page.locator('//*[@id="password"]').fill("Btg#1234");

  await page.locator('//*[@id="but_login"]').click();

  console.log('Enter OTP manually after OTP field appears.');
  await page.pause();
await page.locator('//*[@id="otplogin"]').click();
  await page.locator('//lpp-creditpipelinemetrics//button').click();

  await page.locator('#new_lead_search_1_IsitaDirectSourcedcase_inpValue_Yes').check();
  await page.locator('#new_lead_search_8_SourcingBranch').selectOption({ index: 1 });
  await page.locator('//app-lead-search//button').click();

  await page.locator('#NBT_req_details_2_SourcingVertical').selectOption({ index: 4 });
  await page.locator('#NBT_req_details_9_IncomeProgram').selectOption({ index: 12 });
  await page.locator('#NBT_req_details_10_ConstructionStatus').selectOption({ index: 2 });
  await page.locator('#NBT_req_details_11_ProposedPropertyOccupancy').selectOption({ index: 3 });
  await page.locator('#NBT_req_details_13_LoanPurpose').selectOption({ index: 7 });

  await page.locator('#NBT_req_details_14_Propertycity').fill('Thane');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  await page.locator('#NBT_req_details_15_ExpectedPropertyValue').fill('8000000');
  await page.locator('#NBT_req_details_17_RequiredLoanAmount').fill('4000000');
  await page.locator('#NBT_req_details_18_TenureMonths').fill('180');
  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-nonbt-request-details/div/div[1]/div[3]/div[6]/div[2]/button').click();

  await page.pause();

  await page.locator('#NLbasicdetails_6_SubProfileDistinctOccupation').selectOption({ index: 2 });
  await page.locator('#NLbasicdetails_15_PAN').fill('KTCPK1268T');

  await page.pause();

  await page.locator('#NLbasicdetails_25_RPTFlag_inpValue_No').check();
  await page.locator('#NLbasicdetails_31_City').fill('Thane');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  await page.locator('#NLbasicdetails_33_PropertyOwner_inpValue_Yes').check();
  await page.locator('#NLbasicdetails_36_Designation').fill('Software Engineer');
  await page.locator('#NLbasicdetails_41_IsOfficialEmailIDAvailable_inpValue_No').check();
  await page.locator('#NLbasicdetails_45_Customeris').selectOption({ index: 2 });
  await page.locator('#NLbasicdetails_46_WhetherManualScavenger_inpValue_No').check();
  await page.locator('#NLbasicdetails_50_PersonwithDisability_inpValue_No').check();
  await page.locator('#NLbasicdetails_47_WhetherExServiceMan_inpValue_No').check();

  await page.pause();
//await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-otp-verification/div/div/div[8]/div/button/span[1]').click();

await page.locator('//*[@id="payment_options_3_SelectPaymentMode_inpValue_Cheque payment"]').check();
//await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-offer/app-final-eligibility/div/div/div[5]/app-payment/app-online-payment/div[1]/div[4]/div/button').click();
await page.pause();
  await page.locator('//*[@id="chqdtls0_1_ReceivedFrom"]').selectOption({ index: 1 });
  await page.locator('//*[@id="chqdtls0_2_ChequeNumber"]').fill('6565345');
  await page.locator('//*[@id="chqdtls0_4_InstrumentDate"]/div/div/input').fill('09/06/2026');

  await page.locator('//*[@id="chqdtls0_5_BankName"]').fill('SBI');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');

  await page.locator('//*[@id="chqdtls0_6_BankBranch"]').fill('Thane');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.pause();

  await page.locator('//*[@id="TCL_KYC_Done_Through_1_KYCofthisapplicanttobeinitiatedthrough_inpValue_Physical KYC"]').check();
  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-kyc-details/div[1]/div/div[5]/div/div[2]/button').click();
 await page.pause();

  await page.locator('//*[@id="iist_TCL_KYC_Information_1_DocumentType_Proof of Address"]').check();
  await page.locator('//*[@id="iist_TCL_KYC_Information_1_DocumentType_Proof of Identity"]').check();
  await page.locator('//*[@id="TCL_KYC_Information_2_IdentificationType"]').selectOption({ index: 1 });
  await page.locator('//*[@id="TCL_KYC_Information_4_Identificationnumber"]').fill('821619713983');
  await page.locator('//*[@id="TCL_KYC_Information_10_KYCOSVIPVdoneby"]').selectOption({ index: 1 });
  await page.locator('//*[@id="TCL_KYC_Information_11_KYCDate"]/div/div[1]/input').fill('09/06/2026');

  await page.locator('//*[@id="TCL_KYC_Information_13_EmployeeName"]').fill('Saidas Pati');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await page.pause();

  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-kyc-details/div[1]/div/div[5]/div/div[3]/div/div[2]/div/button[2]').click();

  await page.locator('//*[@id="TCL_KYC_Details_1_KYCofthisapplicantwillbedonethrough_inpValue_KYC through Image Upload"]').check();
  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-kyc-details/div[1]/div/div[9]/div/div/button').click();
await page.pause();


 await page.locator('//*[@id="TCL_Current_Address_1_CurrentAddresssameas_inpValue_New Address"]').check();
  await page.locator('//*[@id="TCL_New_Address_1_NewAddress_2_Pincode"]').fill('400601');
  await page.pause();
  await page.locator('//*[@id="TCL_New_Address_1_NewAddress_9_StreetandBuildingNameNo"]').fill('Near rajindra ashram');
  await page.locator('//*[@id="TCL_New_Address_1_NewAddress_10_FlatHousePlotNoandFloor"]').fill('flat no 4201');
  await page.locator('//*[@id="TCL_Permanent_Address_1_PermanentAddresssameas_inpValue_Current address"]').check();

  //await page.waitForTimeout(20_000);

  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-bureau/app-bureau-check/div[1]/div/div[3]/div[4]/div/div/button').click();
  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-bureau/app-bureau-check/div[1]/div/div[4]/div/div[1]/form/div/div/label[2]/input').check();
  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-bureau/app-bureau-check/div[1]/div/div[4]/div/div[2]/div/button').click();

  //await page.waitForTimeout(20_000);

await page.pause();
  await page.locator('//*[@id="Income_Details_1_EmployerType"]').selectOption({ index: 8 });
  await page.locator('//*[@id="Income_Details_2_EmployerName"]').fill('Qualitykiosk Technologies');
  await page.locator('//*[@id="Income_Details_5_TotalWorkExperience_1_Years"]').fill('4');
  await page.locator('//*[@id="Income_Details_5_TotalWorkExperience_2_Months"]').fill('4');
  await page.locator('//*[@id="Income_Details_6_RetirementAge"]').fill('70');
  await page.locator('//*[@id="Income_Details_7_MonthlyGrossSalary"]').fill('100000');
  await page.locator('//*[@id="Income_Details_8_MonthlyNetSalary"]').fill('100000');
await page.pause();
  //await page.locator('//*[@id="undefined_formId"]/div[2]/div[3]/div').click();
  await page.locator('//*[@id="Income_details_new_2_HouseholdAnnualIncomeperannum"]').fill('1200000');
  //await page.locator('//*[@id="undefined_formId"]/div[2]/div[3]/div').click();
await page.pause();

await page.locator('//*[@id="Applicant_Form_Personal_Details_Dummy_2_MotherName"]').fill('Sanjana');
  await page.locator('//*[@id="Applicant_Form_Personal_Details_Dummy_3_FatherName"]').fill('Sanju');
  await page.locator('//*[@id="Applicant_Form_Address_Since_1_Durationatcurrentaddress_1_Years"]').fill('5');
  await page.locator('//*[@id="Applicant_Form_Address_Since_1_Durationatcurrentaddress_2_Months"]').fill('5');
  await page.locator('//*[@id="Permanent_Address_1_IsPermanentAddresssameasCommunicationAddress_inpValue_Yes"]').check();

  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-digital-application-form/app-applicat-form/div[1]/div[1]/div[8]/div[4]/form/div/div/i').click();
  await page.locator('//*[@id="Applicant_Form_Edit_Address_1_Addaddress_2_Pincode"]').fill('400601');
  await page.pause();
  await page.locator('//*[@id="Applicant_Form_Edit_Address_1_Addaddress_9_StreetandBuildingNameNo"]').fill('Near rajindra ashram');
  await page.locator('//*[@id="Applicant_Form_Edit_Address_1_Addaddress_10_FlatHousePlotNoandFloor"]').fill('flat no 4201');
  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-digital-application-form/app-edit-address/div/div/div[4]/div/button').click();
await page.pause();
  //await page.waitForTimeout(2_000);

  await page.locator('//*[@id="Preferred_Mailing_Address_1_AllCommunicationtobesenthere_inpValue_Current / Communication Address"]').check();
  await page.locator('//*[@id="Preferred_email_id_for_communication_1_Selectanyone_inpValue_Personal Email Id"]').check();
  //await page.locator('/html/body/app-root/app-landing/div[2]/div[2]/div[3]/app-dos/div[1]/app-digital-application-form/app-applicat-form/div[1]/div[2]/div/button').click();

  await page.waitForTimeout(5_000);
await page.pause();
  //await page.locator('//*[@id="mat-expansion-panel-header-2"]/span/mat-panel-description/mat-icon').click();
  await page.locator('//*[@id="Reference_New_0_1_FullName"]').fill('SAI');
  await page.locator('//*[@id="Reference_New_0_2_Relationship"]').selectOption({ index: 3 });
  await page.locator('//*[@id="Reference_New_0_3_MobileNo_2_phone_number"]').fill('8989237611');
  await page.locator('//*[@id="Referance_Address_0_1_Address_1_Pincode"]').fill('400601');
  await page.pause();
  await page.locator('//*[@id="Referance_Address_0_1_Address_8_StreetandBuildingNameNo"]').fill('Rajindra ashram');
  await page.locator('//*[@id="Referance_Address_0_1_Address_9_FlatHousePlotNoandFloor"]').fill('flat no 4201');
  await page.locator('//*[@id="cdk-accordion-child-2"]/div/button[2]').click();
await page.pause();
  //await page.locator('//*[@id="mat-expansion-panel-header-3"]/span/mat-panel-description/mat-icon').click();
  await page.locator('//*[@id="Reference_New_1_1_FullName"]').fill('SAI');
  await page.locator('//*[@id="Reference_New_1_2_Relationship"]').selectOption({ index: 3 });
  await page.locator('//*[@id="Reference_New_1_3_MobileNo_2_phone_number"]').fill('8989237722');
  await page.locator('//*[@id="Referance_Address_1_1_Address_1_Pincode"]').fill('400601');
  await page.pause();
  await page.locator('//*[@id="Referance_Address_1_1_Address_8_StreetandBuildingNameNo"]').fill('Rajindra ashram');
  await page.locator('//*[@id="Referance_Address_1_1_Address_9_FlatHousePlotNoandFloor"]').fill('flat no 4201');
  await page.locator('//*[@id="cdk-accordion-child-3"]/div/button[2]').click();

  await browser.close();
});