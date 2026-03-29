import {test} from "../fixtures";
import {getTestData} from "../getTestData";
import {EditPetPage} from "../pageObjects/pages/ownerPages/editPetPage.page";

test.describe('Test revolving around adding a new pet', () => {
    test('Add new Pet to existing Owner', async ({ownersPage}) => {
        const ownerGeorge = getTestData('owners.json')['George']
        const newPetJimmy = getTestData('newPets.json')['Jimmy'];
        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName)
        const newPetPage = await ownerDetailsPage.openAddNewPetPage()

        await newPetPage.isExpectedPage();
        await newPetPage.validateStructure();

        await newPetPage.addNewPetToOwner(newPetJimmy);
        await newPetPage.isPetCreatedSuccessfully();
    })

    test('Adding a new pet to an existing owner with a burthdate in the future', async ({ownersPage}) => {
        const ownerGeorge = getTestData('owners.json')['George']
        const NewPetNotBorn = getTestData('newPets.json')['notBorn'];
        const futureDate = new Date();
        futureDate.setFullYear(futureDate.getFullYear() + 1);
        NewPetNotBorn.birthdate = futureDate.toISOString().split('T')[0];

        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName)
        const newPetPage = await ownerDetailsPage.openAddNewPetPage()

        await newPetPage.isExpectedPage();
        await newPetPage.validateStructure();

        await newPetPage.addNewPetToOwner(NewPetNotBorn);
        await newPetPage.inputDateIsInvalid();
    })

    test('Adding an existing pet to an existing owner', async ({ownersPage}) => {
        const ownerGeorge = getTestData('owners.json')['George']

        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName);
        const newPetPage = await ownerDetailsPage.openAddNewPetPage()

        await newPetPage.isExpectedPage();
        await newPetPage.validateStructure();

        await newPetPage.addNewPetToOwner(ownerGeorge.pets["Leo"], false)
        await newPetPage.nameAlreadyExists();
    })

    // The petname is intenionally not in a testdata file since it is only this usecase
    test('trying to add a pet with an empty name field', async ({ownersPage}) => {
        const owners = getTestData('owners.json');
        const ownerGeorge = owners['George']
        const emptyPet = owners['WrongData']

        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName)
        const newPetPage = await ownerDetailsPage.openAddNewPetPage()

        await newPetPage.isExpectedPage();
        await newPetPage.validateStructure();

        await newPetPage.addNewPetToOwner(emptyPet.pets['EmptyPet'], false)
        await newPetPage.emptyPetNameIsInvalid();
    })

    test('adding an existing pet to a different owner', async ({ownersPage}) => {
        const ownerGeorge = getTestData('owners.json')['George']
        const ownerBetty = getTestData('owners.json')['Betty']
        const newPetName = ownerBetty.pets["Basil"].name;

        const ownerDetailsPage = await ownersPage.searchForUnqiueOwner(ownerGeorge.lastName)
        // This workaround would not be necessary in a persitent application but for this example it is needed the first time after the application starts
        if(await ownerDetailsPage.validateThatPetExists(newPetName)){
            const editPetPage: EditPetPage = await ownerDetailsPage.openEditPetPage(newPetName);
            await editPetPage.editPetName(newPetName);
        }

        const newPetPage = await ownerDetailsPage.openAddNewPetPage()

        await newPetPage.isExpectedPage();
        await newPetPage.validateStructure();

        await newPetPage.addNewPetToOwner(ownerBetty.pets["Basil"], false)
        await newPetPage.isPetCreatedSuccessfully();
    })
})

