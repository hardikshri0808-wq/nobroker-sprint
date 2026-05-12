@packers @e2e @smoke
Feature: Packers and Movers flow

  @quote-generation @regression @positive
  Scenario Outline: Get quote for packers and movers with different locations and items
    Given user opens the NoBroker website
    When user navigates to Packers and Movers
    And user enters city as "<city>"
    And user enters shifting from "<fromLocation>" to "<toLocation>"
    And user adds furniture "<item>"
    And user selects a time slot
    Then user should get the quote

    Examples:
      | city      | fromLocation | toLocation | item         |
      | Bangalore | whitefield   | koramangala| double bed   |


      

  @validation
  Scenario: Verify validation when incomplete form is submitted
    Given user opens the NoBroker website
    When user navigates to Packers and Movers
    And user enters city as "Bangalore"
    Then the Packers and Movers form should be visible
     