    klass = Class.new do
      alias_method :new_method, :method
    end

    instance = klass.new
    parameters = nil

    TracePoint.new(:c_call) do |tp|
      parameters = tp.parameters
    end.enable { instance.new_method(:to_s) }

    assert_equal([[:req]], parameters)
