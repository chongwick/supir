    assert_raise_with_message NameError, /uninitialized/ do
      begin
        eval('class ::TestClass::PrivateClass; end')
      rescue NameError
      end

      Object.const_get "NOT_AVAILABLE_CONST_NAME_#{__LINE__}"
    end
