      m = Module.new do
        def foo
          :foo
        end
      end

      obj = Object.new
      obj.singleton_class.include(m)

      obj.singleton_method(:foo).should.instance_of?(Method)
      obj.singleton_method(:foo).call.should == :foo
