    a = Class.new

    a_obj = a.new
    def a_obj.force_singleton_class
      42
    end

    a.subclasses.should_not.include?(a_obj.singleton_class)
