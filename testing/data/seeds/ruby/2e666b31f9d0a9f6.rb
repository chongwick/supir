    obj = Object.new

    -> {
      obj.singleton_class.class_exec do
        ruby2_keywords :not_existing
      end
    }.should.raise(NameError, /undefined method [`']not_existing'/)
