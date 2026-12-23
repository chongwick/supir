    -> {
      Object::DoesntExist
    }.should.raise(NameError) {|e| e.name.should == :DoesntExist }
