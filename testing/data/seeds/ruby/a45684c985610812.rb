    parent = Class.new do
      def bar; :bar; end
    end

    child = Class.new(parent) do
      def foo; :foo; end
      def bar; super; end
    end

    mod = Module.new do
      def foo; :fooo; end
    end

    child.new.foo
    child.new.bar

    child.prepend(mod)

    child.new.bar.should == :bar
