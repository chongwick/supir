    str = "s".dup.force_encoding('UTF-8').unpack("B*")[0]
    str.encoding.name.should == 'US-ASCII'
