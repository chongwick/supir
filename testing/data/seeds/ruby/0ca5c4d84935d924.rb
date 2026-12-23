    str = "glark"
    old_id = str.object_id
    str.setbyte(0,88)
    str.object_id.should == old_id
