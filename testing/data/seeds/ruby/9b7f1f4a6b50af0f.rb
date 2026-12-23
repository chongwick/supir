      object = Object.new
      def object.foo(&block)
        block.call
      end
      def object.bar(&)
        eval "foo(&)"
      end

      object.bar { :foobar }.should == :foobar
