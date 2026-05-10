@Rental
Feature: Rental Agreement
  Scenario Outline: USER CREATES CREATE RENTAL AGREEMENT WITH VALID DETAILS

    Given navigate to "https://www.nobroker.in/"
    And scroll on home page from top to NoBroker services
    And click on Rental Agreement
    And click on Upload your Draft
    And upload document with pdf/docx format only "<filePath>"
    And click cancel for caution popup
    And click on I want to override few fields present in the uploaded document checkbox
    And enter rent amount "<rentAmount>"
    And enter Refundable Deposit Amount "<depositAmount>"
    And choose Select Stamp Paper Amount "<stampAmount>"
    And choose Agreement Duration "<agreementDuration>"
    And choose agreement start date "<startDate>"
    And choose I am option "<role>"
    And enter landlord name "<landlordName>"
    And enter landlord email "<landlordEmail>"
    And enter landlord phone "<landlordPhone>"
    And enter tenant name "<tenantName>"
    And enter tenant email "<tenantEmail>"
    And enter tenant phone "<tenantPhone>"
    And click on save and continue
    And click on Get Digital Copy on your device popup
    And click on I confirm the detail filled by me in the form is correct checkbox
    And click on Add Address to add new address
    And enter valid Full name "<fullName>"
    And enter valid email "<email>"
    And enter valid phone "<phone>"
    And enter valid delivery address "<deliveryAddress>"
    And enter valid pin code "<pincode>"
    And click on save for add delivery address
    And choose Delivery Type as Standard Day Delivery
    And click on Make payment
    And click on view all for net banking
    And enter bank name for net banking "<bankName>"
    And click on valid bank from options
    And click on continue
    And screenshot payment page
    When click on Make Payment
    Then redirected to payment page

    Examples:
      | city      | rentAmount | depositAmount | filePath | stampAmount | agreementDuration | startDate | role   | landlordName | landlordEmail      | landlordPhone | tenantName | tenantEmail        | tenantPhone | fullName | email                 | phone      | deliveryAddress | pincode | bankName |
      | Hyderabad | 45000      | 10000         | C:/Users/dipan/OneDrive/Desktop/playwright spring project/upload-files/wall1.pdf | 100         | 11 Months         | 15        | Tenant | Harman        | harman@gmail.com  | 7788445599    | Aman       | aman@gmail.com     | 7744835599 | Aryan | Aryan@gmail.com   | 9876543210 | Chandigarh University | 141018   | HDFC  |