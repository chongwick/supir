      a = Class.new
      a.class_eval(<<-RUBY)
        def bar
          "baz"
        end

        def foo(val)
          {bar:, val:}
        end
      RUBY

      a.new.foo(1).should == {bar: "baz", val: 1}
