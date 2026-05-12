Feature: Buy Property Search Functionality

    Background:

        Given user opens NoBroker application

        When user clicks Buy tab


    @buy
    Scenario Outline: Verify user can search property using Buy module

        When user selects city "<city>"

        And user enters location "<location>"

        And user selects "<bhk>" BHK filter

        And user clicks Search button

        Then property results page should open

        And property cards should be displayed

        When user applies sort option "<sortOption>"

        And user applies furnishing filter "<furnish>"

        And user applies parking filter "<parking>"

        And user opens property article "<articleNumber>"

        Then property details page should open

        When user clicks Schedule Visit button

        And user selects available visit date

        And user selects available time slot

        And user confirms visit booking

        Then booking confirmation should be displayed


    Examples:

        | city   | location     | bhk   | sortOption         | furnish | parking   | articleNumber |
        | Mumbai | Andheri East | 2 BHK | Price(High to Low) | Full    | 4 Wheeler | 1             |


    @negativeBuy
    Scenario Outline: Verify validation message for invalid locality selection

        When user selects city "<city>"

        And user enters location "<invalidLocation>"

        And user clicks Search button

        Then invalid locality validation message should appear


    Examples:

        | city    | invalidLocation |
        | Chennai | Andheri         |