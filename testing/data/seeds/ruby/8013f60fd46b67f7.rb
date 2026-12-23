    enum = [1, 2]
    enum_recursive = Enumerator::Product.new(enum)

    enum << enum_recursive
    enum_recursive.inspect.should == "#<Enumerator::Product: [[1, 2, #<Enumerator::Product: ...>]]>"
