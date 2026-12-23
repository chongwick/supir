    expected = %w[
      /
      directory/
      directory/structure/
    ]
    Dir.glob('**/', base: "deeply/nested").sort.should == expected
