      anonymous_class = Class.new(Exception)
      obj = anonymous_class.new

      -> { Marshal.dump(obj) }.should.raise(TypeError, /can't dump anonymous class/)
