    "blablabla".byterindex("").should == 9
    "blablabla".byterindex("a").should == 8
    "blablabla".byterindex("la").should == 7
    "blablabla".byterindex("bla").should == 6
    "blablabla".byterindex("abla").should == 5
    "blablabla".byterindex("labla").should == 4
    "blablabla".byterindex("blabla").should == 3
    "blablabla".byterindex("ablabla").should == 2
    "blablabla".byterindex("lablabla").should == 1
    "blablabla".byterindex("blablabla").should == 0

    "blablabla".byterindex("l").should == 7
    "blablabla".byterindex("bl").should == 6
    "blablabla".byterindex("abl").should == 5
    "blablabla".byterindex("labl").should == 4
    "blablabla".byterindex("blabl").should == 3
    "blablabla".byterindex("ablabl").should == 2
    "blablabla".byterindex("lablabl").should == 1
    "blablabla".byterindex("blablabl").should == 0

    "blablabla".byterindex("b").should == 6
    "blablabla".byterindex("ab").should == 5
    "blablabla".byterindex("lab").should == 4
    "blablabla".byterindex("blab").should == 3
    "blablabla".byterindex("ablab").should == 2
    "blablabla".byterindex("lablab").should == 1
    "blablabla".byterindex("blablab").should == 0
