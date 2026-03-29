import {test} from "../fixtures";
import {getTestData} from "../getTestData";
import {Owner} from "../types/owner.types";
import {Visit, Visits} from "../types/visit.types";

test.describe('Tests revolving around adding a new Vet visit to a pet', () => {
    test('Happy path testing for adding a new visit', async ({ownersPage}) => {
        const ownerGeorge = getTestData('owners.json')['George'];
        const visitData = getTestData('newVisits.json');
        const petName = ownerGeorge.pets['Leo'].name;

        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName);
        const addNewVisitPage = await ownerDetailsPage.openAddVisitPage(petName)

        await addNewVisitPage.isExpectedPage();
        await addNewVisitPage.validateStructure();
        const validVisitData = visitData[petName];

        await addNewVisitPage.validatePetData(ownerGeorge, petName);
        await addNewVisitPage.addNewVisitToPet(validVisitData);

        await ownerDetailsPage.isExpectedPage();
        await ownerDetailsPage.validateVisits(petName, validVisitData);
    })

    test('Adding a visit with a date in the past', async ({ownersPage}) => {
        const ownerJean: Owner = getTestData('owners.json')['Jean'];
        const visitData: Visits = getTestData('newVisits.json');
        const pastDateVisit: Visit = visitData['pastDate']
        const petName = ownerJean.pets['Samantha'].name;

        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerJean.lastName);
        const addNewVisitPage = await ownerDetailsPage.openAddVisitPage(petName)

        await addNewVisitPage.isExpectedPage();
        await addNewVisitPage.validateStructure();

        await addNewVisitPage.validatePetData(ownerJean, petName);
        await addNewVisitPage.addNewVisitToPet(pastDateVisit);

        await ownerDetailsPage.isExpectedPage();
        await ownerDetailsPage.validateVisits(petName, pastDateVisit);
    })

    test('Add multiple visits to a single pet', async ({ownersPage}) => {
        const ownerBetty: Owner = getTestData('owners.json')['Betty'];
        const fullName = ownerBetty.firstName + " " + ownerBetty.lastName;
        const visits: Visits = getTestData('newVisits.json');
        const firstVisit: Visit = visits["firstBasil"]
        const secondVisit: Visit = visits["secondBasil"]
        const petName: string = ownerBetty.pets['Basil'].name;

        const ownersOverviewPage = await ownersPage.searchForMultipleResults(ownerBetty.lastName);
        const ownerDetailsPage = await ownersOverviewPage.openOwnerDetailsPage(fullName)

        const addNewVisitPage = await ownerDetailsPage.openAddVisitPage(petName)

        await addNewVisitPage.isExpectedPage();
        await addNewVisitPage.validateStructure();

        await addNewVisitPage.addNewVisitToPet(firstVisit);
        await ownerDetailsPage.openAddVisitPage(petName)
        await addNewVisitPage.addNewVisitToPet(secondVisit);

        await ownerDetailsPage.validateVisits(petName, firstVisit);
        await ownerDetailsPage.validateVisits(petName, secondVisit);
    })

    test('Testing to add a new visit with invalid data', async ({ownersPage}) => {
        const ownerGeorge = getTestData('owners.json')['Jean'];
        const visitData = getTestData('newVisits.json')["invalidData"];
        const petName = ownerGeorge.pets['Max'].name;

        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName);
        const addNewVisitPage = await ownerDetailsPage.openAddVisitPage(petName)

        await addNewVisitPage.isExpectedPage();
        await addNewVisitPage.validateStructure();

        await addNewVisitPage.validatePetData(ownerGeorge, petName);

        await addNewVisitPage.clearVisitDate(visitData)
        await addNewVisitPage.addNoVisitDescription();

        await addNewVisitPage.validateEmptyFields(visitData)
    })
})
