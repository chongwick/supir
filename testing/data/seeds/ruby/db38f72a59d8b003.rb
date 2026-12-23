    assert_warn(/calling module_function without arguments inside a method may not have the intended effect/, '[ruby-core:79751]') do
      Module.new do
        def self.foo
          module_function
        end
        foo
      end
    end
