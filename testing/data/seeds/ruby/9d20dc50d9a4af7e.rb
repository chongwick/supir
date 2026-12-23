      object = Object.new
      def object.foo(a, b:, &block)
        [a, b, block.call]
      end
      def object.bar(...)
        eval "foo(...)"
      end

      object.bar(1, b: 2) { 3 }.should == [1, 2, 3]
