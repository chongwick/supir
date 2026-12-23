    expected = %w[
      .dotfile.ext
      directory/structure/.ext
    ].sort

    Dir.glob('**/.*', base: "deeply/nested").sort.should == expected
