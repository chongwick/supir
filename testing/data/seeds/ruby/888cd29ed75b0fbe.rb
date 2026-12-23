      prc = nil
      t = Class.new do
        prc = -> {
          def nested_method_in_proc_for_define_method
            42
          end
        }
      end

      c = Class.new do
        define_method(:test, prc)
      end

      o = c.new
      o.test
      o.should_not.respond_to? :nested_method_in_proc_for_define_method

      t.new.nested_method_in_proc_for_define_method.should == 42
