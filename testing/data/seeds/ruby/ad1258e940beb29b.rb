      s = "I am a string"
      r = ObjectSpace._id2ref(s.object_id)
      r.should == s
