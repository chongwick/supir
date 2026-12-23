    expected = %w[
      .dotfile.ext
      directory/structure/file_one
      directory/structure/file_one.ext
    ]

    Dir.glob('**/*file*', File::FNM_DOTMATCH, base: "deeply/nested").sort.should == expected
