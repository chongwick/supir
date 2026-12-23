    "dz".succ.should == "ea"
    "HZ".succ.should == "IA"
    "49".succ.should == "50"

    "izz".succ.should == "jaa"
    "IZZ".succ.should == "JAA"
    "699".succ.should == "700"

    "6Z99z99Z".succ.should == "7A00a00A"

    "1999zzz".succ.should == "2000aaa"
    "NZ/[]ZZZ9999".succ.should == "OA/[]AAA0000"
