Feature: Blog

Scenario Outline: User Should Be Able To Subscribe To The Blog


Given user opens the nobroker website
When user clicks on the menu button
And user clicks on blog link
And user clicks on subscribe to our blogs
And user enters email id "<email>"
And user selects Real Estate category
And user selects Home Services category
And user selects NRI category
And user clicks on subscribe now button
# Then user should be able to subscribe to the blog

Examples:

| email |
| test@example.com |
| john.doe@gmail.com |
| alice123@yahoo.com |
| michael_smith@outlook.com |
| qa.testing01@mailinator.com |
| automation.user@testmail.com |
| tauhid.alam@gmail.com |
| demo_user2025@protonmail.com |
| sample.email@icloud.com |
| playwrite.testing@rediffmail.com |
| cucumberframework@test.com |