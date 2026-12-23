    a = [1,2,3]
    a.drop_while{false}.should_not.equal?(a)
