      m = Class.new do
        def bar(a, foo: nil)
          [a, foo]
        end

        # define_method and ruby2_keywords using send to avoid peephole optimizations
        def self.setup
          pr = make_proc
          send :define_method, :foo, &pr
          send :ruby2_keywords, :foo
        end

        # create proc in isolated method to force jit compilation on some implementations
        def self.make_proc
          proc { |a, *args| bar(a, *args) }
        end
      end

      m.setup

      m.new.foo(1, foo:2).should == [1, 2]
