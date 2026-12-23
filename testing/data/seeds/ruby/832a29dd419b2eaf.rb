    c = Class.new
    50.times do |i|
      o = c.new
      o.instance_variable_set(:"@unique_#{i}", 0)
    end

    obj = c.new
    evil = Object.new
    evil.define_singleton_method(:inspect) do
      obj.instance_variables.each { |v| obj.remove_instance_variable(v) }
      ""
    end
    obj.instance_variable_set(:@evil, evil)
    10.times { |i| obj.instance_variable_set(:"@v#{i}", 0) }
    # complex objects use st_foreach which handles mutation gracefully
    obj.inspect
