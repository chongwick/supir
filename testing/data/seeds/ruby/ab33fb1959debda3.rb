    klass = Class.new do
      attr_writer :bar
      alias_method :set_bar, :bar=
      remove_method :bar=
    end

    obj = klass.new
    method_id = nil
    parameters = nil

    TracePoint.new(:c_call) { |tp|
      method_id = tp.method_id
      parameters = tp.parameters
    }.enable {
      obj.set_bar(1)
    }

    assert_equal(:bar=, method_id)
    assert_equal([[:req]], parameters)
