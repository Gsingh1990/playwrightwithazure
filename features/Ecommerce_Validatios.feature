Feature: Ecommerce validation

  @validation
  Scenario Outline: Verify failed login with invalid credentials
    Given the user logs in with invalid "<username>" and "<password>"
    Then verify login failed
    Examples:
      | username                  | password  |
      | gourav16789@gmail.com     | Test@12   | 
      | invalid@gmail.com         | wrongpass | 
