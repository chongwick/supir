    assert_raise_with_message(NameError, /\Aundefined method 'foo' for module '#<Module:.*>'$/) do
      Module.new do
        module_function :foo
      end
    end
