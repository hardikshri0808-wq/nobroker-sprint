
Feature: Rent Receipt

Scenario: Generate Rent Receipt Successfully

Given user opens nobroker website
When user clicks on menu button
And user navigates to rent receipt section
And user fills rent receipt form
And user clicks on generate receipt button
Then receipt should download successfully