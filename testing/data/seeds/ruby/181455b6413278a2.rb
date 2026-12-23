    parent = Class.new do
      def parent_method
      end
    end
    child = Class.new(parent) do
      alias parent_method_alias parent_method
    end

    child.instance_method(:parent_method_alias).owner.should == child
    child.instance_methods(false).should.include?(:parent_method_alias)
