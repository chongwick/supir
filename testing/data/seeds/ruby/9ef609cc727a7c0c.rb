    Dir.glob('**/**', base: "dir").should == ["filename_ordering"]

    expected = %w[
      nested
      nested/directory
      nested/directory/structure
      nested/directory/structure/bar
      nested/directory/structure/baz
      nested/directory/structure/file_one
      nested/directory/structure/file_one.ext
      nested/directory/structure/foo
      nondotfile
    ].sort

    Dir.glob('**/**', base: "deeply").sort.should == expected
