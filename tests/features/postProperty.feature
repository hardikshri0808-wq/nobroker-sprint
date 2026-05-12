Feature: Post Property End To End Flow

    @postproperty
    Scenario Outline: Verify user can successfully post property

        Given user opens NoBroker post property application
        When user opens post property menu
        And user clicks Post Your Property button
        And user handles post property intro page
        And user selects post property city "<city>"
        And user toggles post property WhatsApp updates
        And user selects post property ad type
        And user clicks post property Start Posting button

        # PROPERTY DETAILS PAGE
        And user selects post property type "<propertyType>"
        And user selects post property BHK type "<bhkType>"
        And user selects post property ownership type "<ownershipType>"
        And user enters post property built up area "<builtUpArea>"
        And user selects post property age "<propertyAge>"
        And user selects post property facing "<facing>"
        And user selects post property number of floors "<floors>"
        And user clicks post property details Save And Continue

        # LOCALITY PAGE
         And user enters post property locality details
        | locality | <locality> |
        | landmark | <landmark> |
        And user clicks post property locality Save And Continue

        # RESALE DETAILS PAGE
        And user enters post property expected price "<price>"
        And user selects post property available from date
        And user selects post property furnishing type "<furnishing>"
        And user selects post property parking type "<parking>"
        And user enters post property description "<description>"
        And user clicks post property resale Save And Continue

        # AMENITIES PAGE
        And user selects "<bathrooms>" post property bathrooms
        And user selects "<balconies>" post property balconies
        And user selects post property water supply "<waterSupply>"
        And user selects post property power backup "<powerBackup>"
        And user selects post property gym availability "<gym>"
        And user selects post property gated security availability "<security>"
        And user selects post property shower type "<propertyShower>"
        And user clicks post property amenities Save And Continue

        # INFO PAGE
        And user uploads post property photos
        And user selects post property sale deed option "<saleDeed>"
        # And user selects post property khata option "<khata>"
        # And user selects post property completion certificate option "<completionCertificate>"
        And user selects post property tax option "<propertyTax>"
        And user selects post property occupancy certificate option "<occupancyCertificate>"
        And user clicks post property additional info Save And Continue
        And user selects post property availability type "<availability>"
        And user selects post property start time "<startTime>"
        And user selects post property end time "<endTime>"
        And user clicks post property Finish Posting button

        Then property should be posted successfully


    Examples:

        | city   | propertyType            | bhkType | ownershipType | builtUpArea | propertyAge | facing | floors | locality | landmark | price    | furnishing       | parking | description                    | bathrooms | balconies | waterSupply | powerBackup | gym | security | propertyShower | saleDeed | propertyTax | occupancyCertificate| completionCertificate | Khata | availability | startTime | endTime |
        | Mumbai | Independent House/Villa | 2 BHK   | Self Owned    | 1000        | 1 to 3 year | East   | 2      | Andheri  | Metro    | 10000000 | Semi-furnished   | Both    | Beautiful spacious property   | 2          | 1          | Both         | Full         | Yes | Yes      | I will show   | Yes       | Yes         | Yes                    | Yes | No              | Everyday    | 03:30 AM | 06:00 PM |

