    new_class = Class.new do
      define_method(:test, -> { :method_is_called }) do
        :block_is_called
      end
    end

    new_class.new.test.should == :method_is_called
