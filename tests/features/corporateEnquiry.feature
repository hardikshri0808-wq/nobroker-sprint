@corporateEnquiry
Feature: Corporate Enquiry

  Scenario Outline: Verify user can interact with Corporate Enquiry feature
    Given user opens NoBroker website
    When user clicks on the menu
    And user clicks on corporate enquiry 
    And user clicks on know more 
    And user enters name "<Yourname>"
    And user enters company name "<Companyname>"
    And user enters email "<EmailID>"
    And user enters phone "<Phonenumber>"
    And user selects corporate city "<city>"
    And user enters employees "<Numberofemployees>"
    Then user clicks on connect 
    


    Examples:
        | Yourname | Companyname | EmailID             |Phonenumber |city     |Numberofemployees|
        | Zako     | ZakoMako    | zakomako@gmail.com  |9876543210  |Bengaluru|50               |
