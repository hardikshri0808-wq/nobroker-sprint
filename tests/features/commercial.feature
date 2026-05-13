# @commercial @e2e
# Feature: Verify User Can Access and Search Commercial Properties on NoBroker

#   As a logged-in user on NoBroker.in
#   I want to search and book commercial properties
#   So that I can connect with property owners and confirm bookings

#   Background:
#     Given the user is already logged in using stored session state
#     And the user is on the NoBroker homepage

  
#   @smoke @regression
#   Scenario Outline: E2E - Search and book commercial property in <city> - <locality>

#     When the user navigates to the Commercial Properties tab
#     Then the commercial properties section should be displayed

#     When the user enters "<city>" in the city field
#     And the user enters "<locality>" in the locality field
#     Then the location fields should be populated with entered values

#     When the user applies filter "Property Type" with value "<propertyType>"
#     Then the selected filters should be visible on the filter panel

#     When the user clicks the Search button
#     When the user applies sorting by "<sortBy>"
#     Then the listings should be reordered accordingly

#     When the user selects the first available commercial property
#     Then the property details page should be displayed

#     When the user clicks on "Get Owner Details"
#     Then the owner contact details should be revealed

#     When the user clicks on "Confirm Booking"
#     Then the booking confirmation dialog should appear
#     And the user confirms the booking details
#     Then a booking confirmation message should be displayed
#     And a booking reference number should be generated

#     When the user navigates to "My Bookings"
#     Then the confirmed booking should be visible in the bookings list
#     And the booking status should be "Confirmed"

#     Examples:
#       | city      | locality     | propertyType | budget          | carpetArea        | furnishing      | sortBy      |
#       | Bangalore | Koramangala  | Office Space | 20000 - 50000   | 500 - 1000 sq ft  | Semi-Furnished  | Relevance   |
      



# # # Feature: Verify User Can Access and Search Commercial Properties on NoBroker
  
# # #   Scenario: E2E Search commercial property

# # #   Given User opens the application
# # #   When user navigates the commercial tab
# # #   And User select the city as 'Bangalore'
# # #   And User enter the locality as 'whitefield' and click on Search
