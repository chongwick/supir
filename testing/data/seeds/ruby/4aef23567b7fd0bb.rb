    m = Module.new do
      module_function :require
    end
    m.respond_to?(:require).should == true
