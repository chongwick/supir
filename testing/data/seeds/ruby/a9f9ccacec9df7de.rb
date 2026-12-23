    expected = %w[
      .
      .dotfile.ext
      directory
      directory/structure
      directory/structure/.ext
      directory/structure/bar
      directory/structure/baz
      directory/structure/file_one
      directory/structure/file_one.ext
      directory/structure/foo
    ].sort

    Dir.glob('**/**', File::FNM_DOTMATCH, base: "deeply/nested").sort.should == expected
