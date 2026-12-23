    t = Time.utc(1960, 1, 1, 0, 0, 0, 999_999)

    t.to_f.to_i.should == -315619199
    t.to_i.should == -315619200
