Feature: Buy Property Search Functionality

    Scenario Outline: Verify user can search property using Buy module

        Given user opens NoBroker application
        When user clicks Buy tab
        And user selects city "<city>"
        And user enters location "<location>"
        And user selects "<bhk>" BHK filter
        And user clicks Search button
        Then property results page should open

    Examples:
        | city   | location      | bhk   |
        | Mumbai | Andheri East  | 2 BHK |