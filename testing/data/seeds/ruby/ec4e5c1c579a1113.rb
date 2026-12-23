    (..nil).inspect.should ==  "nil..nil"
    eval("(nil...)").inspect.should ==  "nil...nil"
