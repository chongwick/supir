    obj = Object.new
    class << obj
      undef_method :class
    end
    obj.inspect.should.is_a?(String)
