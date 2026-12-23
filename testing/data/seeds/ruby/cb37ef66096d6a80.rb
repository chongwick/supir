      data_sub = Class.new(Data)
      data_sub.define_singleton_method(:data_sub_class_method) { :ok }
      data_sub_defined = data_sub.define(:foo)
      data_sub_defined.data_sub_class_method.should == :ok
