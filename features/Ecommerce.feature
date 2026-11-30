Feature: Ecommerce

  Scenario: Verify the user can add a product to the cart
    Given the user logs in with "gourav16789@gmail.com" and "Test@123"
    When add "zara coat 3" to the cart
    Then verify "zara coat 3" is displayed in the cart
    When the user fills all the details and places the order
    Then verify the order is present in the order history page

 @validation
  Scenario Outline: Verify failed login with invalid credentials
    Given the user logs in with invalid "<username>" and "<password>"
    Then verify login failed
    Examples:
      | username                  | password  |
      | gourav16789@gmail.com     | Test@12   | 
      | invalid@gmail.com         | wrongpass | 