    assert_raise_with_message(ArgumentError, "incomplete format specifier; use %% (double %) instead") do
      sprintf("%")
    end

    assert_raise_with_message(ArgumentError, "incomplete format specifier; use %% (double %) instead") do
      sprintf("abc%")
    end
