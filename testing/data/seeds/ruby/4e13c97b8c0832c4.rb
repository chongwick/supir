    run = false
    t = Thread.start { run = true }
    t.should.is_a?(Thread)
    t.join

    run.should == true
