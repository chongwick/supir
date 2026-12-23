    expected = %w[
      directory/structure/bar
      directory/structure/file_one
      directory/structure/file_one.ext
    ]

    Dir.glob('**/*{file,bar}*', File::FNM_EXTGLOB, base: "deeply/nested").sort.should == expected
