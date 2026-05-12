@housecleaning @e2e @smoke
Feature: House Cleaning Service 
    As a user
    I want to be able to access the house cleaning service page
    So that I can explore the services offered and make informed decisions about my cleaning needs.
    
    @service-booking @regression @positive
    Scenario: Complete house cleaning service booking flow
        Given I am on the NoBroker homepage
        When I navigate to the Painting & Cleaning section
        And I click on the House Cleaning option and select the services I am interested in
        And I select a time slot and schedule the service
        Then I should see booking confirmation
        And the booking details should be displayed

    @validation @negative @boundary
    Scenario: Verify validation when accessing house cleaning without selection
        Given I am on the NoBroker homepage
        When I navigate to the Painting & Cleaning section
        Then the Painting & Cleaning section should be visible