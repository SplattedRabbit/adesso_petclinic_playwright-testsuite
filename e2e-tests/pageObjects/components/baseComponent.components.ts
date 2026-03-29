export abstract class BaseComponent {
/*
    An abstract baseComponent was created to ensure that every new component implements at least the following two method:
    isComponentAvailable: Ensure that a component was loaded correctly and has every functionality we need before we actually use it
*/

    abstract isComponentAvailable(): void;
}
