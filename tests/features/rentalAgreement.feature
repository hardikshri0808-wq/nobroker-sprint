@Rental
Feature: Rental Agreement Creation

    Background:
        Given user launches NoBroker application

    Scenario Outline: USER SHOULD BE ABLE TO CREATE RENTAL AGREEMENT SUCCESSFULLY

        Given user navigates to rental agreement service
        And user uploads rental agreement draft "<filePath>"
        And user enables manual agreement editing

        When user enters rental agreement details
        And user enters start date "<MonthName>" "<startDate>"
        Then rental agreement details should be saved successfully

        When user enters landlord details "<landlordName>" "<landlordEmail>" "<landlordPhone>"
        And user enters tenant details "<tenantName>" "<tenantEmail>" "<tenantPhone>"
        Then user should be able to continue rental agreement process

        When user selects agreement delivery preferences
        And user enters delivery address details "<fullName>" "<email>" "<phone>" "<deliveryAddress>" "<pincode>"
        Then payment section should be accessible

        When user selects net banking payment method using "<bankName>"
        Then user should be redirected to payment page

    Examples:
        | rentAmount | depositAmount | filePath | stampAmount | agreementDuration | MonthName | startDate | role | landlordName | landlordEmail | landlordPhone | tenantName | tenantEmail | tenantPhone | fullName | email | phone | deliveryAddress | pincode | bankName |
        | 45000 | 10000 | upload-files/wall1.pdf | 100 | 11 Months | January 2026 | 18 | Tenant | Harman | harman@gmail.com | 7788445599 | Aman | aman@gmail.com | 7744835599 | Aryan | Aryan@gmail.com | 9876543210 | Chandigarh University | 141018 | HDFC |