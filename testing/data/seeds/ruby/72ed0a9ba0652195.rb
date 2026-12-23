      t = Thread.new {}
      t.join
      t.native_thread_id.should == nil
