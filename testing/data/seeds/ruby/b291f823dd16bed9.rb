    ary = []
    ret = Dir.glob(["file_o*", "file_t*"]) { |t| ary << t }
    ret.should == nil
    ary.should == %w!file_one.ext file_two.ext!
