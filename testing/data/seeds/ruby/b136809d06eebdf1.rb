    assert_raise_with_message(SyntaxError, /too big number for repeat range/) do
      eval(%[/|{1000000}/])
    end
