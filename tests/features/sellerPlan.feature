@sellerPlans
Feature: Seller Plans

  Scenario Outline: Verify user can subscribe to seller plan and see it in payment history

    Given seller plan user opens NoBroker website
    
    And seller plan user clicks on the menu
    And user clicks on seller plans
    And user clicks on subscribe
    And user clicks on view qr
    And user clicks on show qr
    And user navigates back
    And user clicks yes on confirmation popup
    And user opens profile section
    And user clicks on dashboard
    And user clicks on timeline
    Then user clicks on your payments
    

   