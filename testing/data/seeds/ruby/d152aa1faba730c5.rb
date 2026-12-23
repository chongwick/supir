    m_module = Module.new do
      def foo
        'm'
      end
    end

    a_class = Class.new do
      include m_module

      def foo
        'a'
      end
    end

    a = a_class.new
    foo = -> { a.foo }
    foo.call.should == 'a'
    a_class.remove_method(:foo)
    foo.call.should == 'm'
