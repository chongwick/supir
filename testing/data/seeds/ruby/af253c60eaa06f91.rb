    obj = Object.new

    -> {
      obj.singleton_class.class_exec do
        ruby2_keywords Object.new
      end
    }.should.raise(TypeError, /is not a symbol nor a string/)
