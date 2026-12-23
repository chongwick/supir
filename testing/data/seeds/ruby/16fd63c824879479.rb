    obj = proc { }
    def obj.tag; :tag; end

    clone = obj.clone
    clone.should.respond_to?(:tag)
    clone.tag.should == :tag
