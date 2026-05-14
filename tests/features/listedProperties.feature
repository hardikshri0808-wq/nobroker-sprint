@builderProject
Feature: Builder Project Exploration

    Background:
        Given builder project user launches NoBroker application

    Scenario Outline: USER SHOULD BE ABLE TO EXPLORE BUILDER PROJECT DETAILS SUCCESSFULLY

        Given user navigates to builder projects section
        And user searches builder projects using "<location>" and "<possession>"

        When user opens a builder project
        Then user should be able to view builder project details

        When user expresses interest in the project
        Then user should be able to access project brochure

        When user requests builder contact information
        Then builder contact details should be accessible

        When user explores project floor plans
        Then floor plan details should be visible

        When user explores project amenities and builder information
        Then project amenities and builder details should be visible

        When user compares builder projects
        Then comparison report should be generated successfully

    Examples:
        | location | possession |
        | Eco Nirvana Devanahalli, Bengaluru, Karnataka 562110 | Ready to Move |