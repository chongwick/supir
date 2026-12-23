    expected = %w[
      .
      .dotfile.ext
      directory/structure/.ext
    ].sort

    Dir.glob('**/.*', File::FNM_DOTMATCH, base: "deeply/nested").sort.should == expected
