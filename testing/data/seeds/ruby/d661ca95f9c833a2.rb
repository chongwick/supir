    obj = proc { }
    def obj.tag; end

    obj.dup.should_not.respond_to?(:tag)
