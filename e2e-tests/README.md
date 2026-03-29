This is the easy documentation for the given task by adesso, automating the following requirements:

1. Erstelle ausreichend Testfälle um die folgenden Funktionalitäten hinreichend
   zu testen:
   *  Suche nach einem Tierhalter (Owner)
   *  Anlegen eines Tierhalters (Owner)
   *  Anlegen eines neuen Tiers zu einem Tierhalter (Owner)
   *  Hinzufügen eines neuen Besuchs (Visit) für ein Tier (Pet)

As for the framework I decided to use playwright. I am (currently) most proficient with playwright and it gives me the oppotunity
to build a small testsuite to my standards an ideas. As a language I chose typescript which makes the most sense in my eyes since playwright is nativly built in typescript.

To the regular framwework I added the following functionality:

Fixtures:
* For returning flows I added fixtures in fixtures.ts which handles the calling of the webpage and some basic navigation
* getTestData-Method
  * I like to store my testdata coherently in .json files and for this I use a simple but effective json-fileloader
  * I prefer this over direct imporets because it give more clarity about there the data comes from

* I added types where necessary: Owners and fixtures
  * Owners are in the types.ts file, fixtures are directly set in the fixture class since they are only used there

Architectural decisions:
* Since we don't apply any API-Testing I decided to use the PageObject-Model (POM)
* For this project it was suitable to integrate the test-suite directly into the product repository this decision is only applicable to a project of this small size
  * I would not recommend to do this in a bigger project to keep it clean
* For the ownersearch I took the approach to implement unique aswell as multiple results
  * We should always be in control of our testdata. If the test fails because there are suddenly multiple users it is a result of bad testdata not bad design

Behaviour that might be unwanted by a potential client:

* Add Vet Visit:
  * It is possible to add a visit without a date. I a reallife scenario this would be devestating
* Add new Owner
  * It is possible to add the same Owner over and over again
  * 
