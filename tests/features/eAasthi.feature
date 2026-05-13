@eAasthi
Feature: E-AASTHI BBMP

  Scenario Outline: Verify user can submit details to E-AASTHI form

    Given eAasthi user opens NoBroker website
    
    And user clicks on e-AASTHI BBMP
    And user enters easthi name "<Name>"
    And user enters easthi email "<Email>"
    And user enters easthi phone "<Phone>"
    Then user clicks on easthi submit button
    

    Examples:
      | Name | Email              | Phone      |
      | Zoro | zoro@gmail.com     | 9876543210 |

  Scenario Outline: Verify validation errors for Name and Email fields in E-AASTHI form

    Given eAasthi user opens NoBroker website
    
    And user clicks on e-AASTHI BBMP
    And user enters easthi name "<Name>"
    And user enters easthi email "<Email>"
    And user enters easthi phone "<Phone>"
    Then user clicks on easthi submit button
    Then user should see validation error for "<FieldName>"

    Examples:
      | Name   | Email            | Phone      | FieldName |
      | Z@r#$% | zoro@gmail.com   | 9876543210 | Name      |
      | Zoro   | z@r#$@gmail.com  | 9876543210 | Email     |