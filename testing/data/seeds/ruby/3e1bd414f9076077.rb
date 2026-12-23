    result = nil
    Module.new do
      # avoid "class variable access from toplevel" runtime error with #module_eval
      result = module_eval(<<~RUBY)
          @@a = 0..10

          case 2
          in ^@@a
            true
          end
        RUBY
    end

    result.should == true
