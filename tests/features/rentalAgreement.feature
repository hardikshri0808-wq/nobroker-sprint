@Rental
Feature: Rental Agreement Creation

    Background:
        Given user launches NoBroker application

    @positive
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
        | 45000 | 10000 | upload-files/samplePDF.pdf | 100 | 11 Months | January 2026 | 18 | Tenant | Harman | harman@gmail.com | 7788445599 | Aman | aman@gmail.com | 7744835599 | Aryan | Aryan@gmail.com | 9876543210 | Chandigarh University | 141018 | HDFC |


    @negative1
    Scenario Outline: USER SHOULD SEE VALIDATION FOR INVALID FULL NAME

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

        And user enters invalid full name "<invalidFullName>"

        Then full name validation message should be visible

    Examples:
        | rentAmount | depositAmount | filePath | stampAmount | agreementDuration | MonthName | startDate | role | landlordName | landlordEmail | landlordPhone | tenantName | tenantEmail | tenantPhone | invalidFullName |
        | 45000 | 10000 | upload-files/samplePDF.pdf | 100 | 11 Months | January 2026 | 19 | Tenant | Harman | harman@gmail.com | 7788445599 | Aman | aman@gmail.com | 7744835599 | Aryan123 |


    @negative2
    Scenario Outline: USER SHOULD SEE VALIDATION FOR INVALID EMAIL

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

        When user enters invalid email "<invalidEmail>"

        Then invalid email validation message should be visible

    Examples:
        | rentAmount | depositAmount | filePath | stampAmount | agreementDuration | MonthName | startDate | role | landlordName | landlordEmail | landlordPhone | tenantName | tenantEmail | tenantPhone | invalidEmail |
        | 45000 | 10000 | upload-files/samplePDF.pdf | 100 | 11 Months | January 2026 | 20 | Tenant | Harman | harman@gmail.com | 7788445599 | Aman | aman@gmail.com | 7744835599 | aryangmail.com |


    @negative3
    Scenario Outline: USER SHOULD SEE VALIDATION FOR INVALID PHONE NUMBER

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

        When user enters invalid phone number "<invalidPhone>"

        Then invalid phone validation message should be visible

    Examples:
        | rentAmount | depositAmount | filePath | stampAmount | agreementDuration | MonthName | startDate | role | landlordName | landlordEmail | landlordPhone | tenantName | tenantEmail | tenantPhone | invalidPhone |
        | 45000 | 10000 | upload-files/samplePDF.pdf | 100 | 11 Months | January 2026 | 21 | Tenant | Harman | harman@gmail.com | 7788445599 | Aman | aman@gmail.com | 7744835599 | 123 |


    @negative4
    Scenario: USER SHOULD SEE REQUIRED FIELD VALIDATION FOR EMPTY DELIVERY ADDRESS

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

        When user leaves delivery address empty

        Then delivery address validation message should be visible

    Examples:
        | rentAmount | depositAmount | filePath | stampAmount | agreementDuration | MonthName | startDate | role | landlordName | landlordEmail | landlordPhone | tenantName | tenantEmail | tenantPhone |
        | 45000 | 10000 | upload-files/samplePDF.pdf | 100 | 11 Months | January 2026 | 22 | Tenant | Harman | harman@gmail.com | 7788445599 | Aman | aman@gmail.com | 7744835599 |


    @negative5
    Scenario: USER SHOULD SEE REQUIRED FIELD VALIDATION FOR EMPTY PIN CODE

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

        When user leaves pin code empty

        Then pin code validation message should be visible

    Examples:
        | rentAmount | depositAmount | filePath | stampAmount | agreementDuration | MonthName | startDate | role | landlordName | landlordEmail | landlordPhone | tenantName | tenantEmail | tenantPhone |
        | 45000 | 10000 | upload-files/samplePDF.pdf | 100 | 11 Months | January 2026 | 24 | Tenant | Harman | harman@gmail.com | 7788445599 | Aman | aman@gmail.com | 7744835599 |