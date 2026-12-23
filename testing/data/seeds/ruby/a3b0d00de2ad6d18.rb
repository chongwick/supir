    expected = %w[
      nested/.
      nested/.dotsubir
      nested/.dotsubir/.dotfile
      nested/.dotsubir/nondotfile
    ]

    Dir.glob('nested/**/*', File::FNM_DOTMATCH).sort.should == expected.sort
