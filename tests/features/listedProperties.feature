Feature: Properties Navigation
    Scenario Outline: USER SHOULD BE ABLE TO CHECK LISTED PROPERTIES AND ACCESS PROJECT DETAILS SUCCESSFULLY
    
        Given navigate to web "https://www.nobroker.in/"
        And click on New Builder Project
        And select Dream City 
        And select location "<location>" 
        And select possession "<possession>"
        And click on Seach
        And click on first property of new launches
        And click on show interest
        And click on Download Brochure
        And click on Contant Builder
        And click on first floor map
        And click on cancel navigation
        And click on view all amenities
        And click on view all about builder company
        And click on view detailed comparison
        And click on one property to like 
        And click on add property to compare
        And click on send detailed comparison report
        And take Screenshot of the end page
        Then comparison report should be visible

    Examples:
        | location                          | possession        |
        | Eco Nirvana Devanahalli, Bengaluru, Karnataka 562110 | Ready to Move    |
