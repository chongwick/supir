    m = Module.new do
      def foo
      end
      alias :f :foo
    end

    method = m.instance_method(:f)
    super_method = method.super_method
    assert_nil(super_method)
