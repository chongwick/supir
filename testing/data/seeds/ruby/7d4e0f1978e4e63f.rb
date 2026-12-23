    modules = [
      Module.new { private :class },
      Module.new { prepend Module.new { private :class } },
    ]
    message = "undefined method 'class' for module '%s'"
    modules.each do |mod|
      assert_raise_with_message(NameError, message % mod) do
        mod.alias_method :xyz, :class
      end
    end
