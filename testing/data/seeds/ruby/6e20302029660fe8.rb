      ObjectSpace._id2ref(1.object_id).should == 1
      ObjectSpace._id2ref((-42).object_id).should == -42
