    obj = Object.new
    evil = Object.new
    evil.define_singleton_method(:inspect) do
      obj.instance_variables.each { |v| obj.remove_instance_variable(v) }
      "evil"
    end
    obj.instance_variable_set(:@evil, evil)
    10.times { |i| obj.instance_variable_set(:"@v#{i}", 0) }
    # Buffered iteration: inspect sees a snapshot of the original ivars
    result = obj.inspect
    assert_include result, "@evil=evil"
    10.times { |i| assert_include result, "@v#{i}=0" }
